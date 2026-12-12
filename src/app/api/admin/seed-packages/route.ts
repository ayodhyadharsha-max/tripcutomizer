import { NextResponse } from 'next/server';
import { verifyAdminRequest } from '@/lib/security/adminAuth';
import { getSupabaseAdminClient } from '@/lib/supabaseServer';
import { getStaticMasterPackages, mapPackageToSupabaseRow } from '@/lib/serverPackageStore';
import { getRequestIp, recordAuditLog } from '@/lib/security/auditLog';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  if (!verifyAdminRequest(req)) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return NextResponse.json(
      {
        success: false,
        error: 'SUPABASE_SERVICE_ROLE_KEY is not configured in server environment.',
      },
      { status: 500 }
    );
  }

  try {
    const body = await req.json().catch(() => ({}));
    const allStatic = getStaticMasterPackages();
    const total = allStatic.length;

    const offset = Math.max(0, Number(body.offset) || 0);
    const limit = Math.min(200, Math.max(1, Number(body.limit) || 150));
    const slice = allStatic.slice(offset, offset + limit);

    if (slice.length === 0) {
      return NextResponse.json({
        success: true,
        seeded: 0,
        offset,
        total,
        done: true,
      });
    }

    // Preserve any rows already marked user_edited or is_deleted in Supabase
    const sliceIds = slice.map((p) => p.id);
    const { data: existingRows } = await supabase
      .from('packages')
      .select('id, user_edited, is_deleted')
      .in('id', sliceIds);

    const protectedIds = new Set(
      (existingRows || [])
        .filter((r: any) => r.user_edited || r.is_deleted)
        .map((r: any) => String(r.id).toLowerCase())
    );

    const rowsToUpsert = slice
      .filter((p) => !protectedIds.has(p.id.toLowerCase()))
      .map((p) => mapPackageToSupabaseRow(p, { isDeleted: false, userEdited: false }));

    if (rowsToUpsert.length > 0) {
      const { error } = await supabase
        .from('packages')
        .upsert(rowsToUpsert, { onConflict: 'id' });
      if (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
      }
    }

    const nextOffset = offset + slice.length;
    const done = nextOffset >= total;

    if (done) {
      await recordAuditLog({
        actorEmail: 'admin',
        action: `Synced ${total} master catalog packages to Supabase`,
        entity: 'packages',
        ipAddress: getRequestIp(req),
      });
    }

    return NextResponse.json({
      success: true,
      seeded: rowsToUpsert.length,
      skippedProtected: slice.length - rowsToUpsert.length,
      offset,
      nextOffset,
      total,
      done,
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Failed to seed packages' },
      { status: 500 }
    );
  }
}
