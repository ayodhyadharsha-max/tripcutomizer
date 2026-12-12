import { NextResponse } from 'next/server';
import { getAdminSessionFromRequest, verifyAdminRequest } from '@/lib/security/adminAuth';
import { getSupabaseAdminClient } from '@/lib/supabaseServer';

export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  if (!verifyAdminRequest(req)) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  const session = getAdminSessionFromRequest(req);
  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return NextResponse.json({ success: false, error: 'Database unavailable' }, { status: 500 });
  }

  const { data, error } = await supabase
    .from('audit_logs')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(100);

  if (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }

  return NextResponse.json(
    {
      success: true,
      currentAdmin: session,
      logs: (data || []).map((row: any) => ({
        id: row.id,
        timestamp: row.created_at,
        user: row.actor_email,
        action: row.action,
        entity: row.entity,
        entityId: row.entity_id || '',
        ipAddress: row.ip_address || '-',
        status: row.status || 'SUCCESS',
      })),
    },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}
