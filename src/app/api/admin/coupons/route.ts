import { NextResponse } from 'next/server';
import { getAdminSessionFromRequest, verifyAdminRequest } from '@/lib/security/adminAuth';
import { sanitizeInput } from '@/lib/security/sanitizer';
import { getSupabaseAdminClient } from '@/lib/supabaseServer';
import { getRequestIp, recordAuditLog } from '@/lib/security/auditLog';

export const dynamic = 'force-dynamic';

function mapCouponRow(row: any) {
  return {
    id: row.id,
    code: row.code,
    discountType: row.discount_type,
    discountValue: Number(row.discount_value) || 0,
    minBookingValue: Number(row.min_booking_value) || 0,
    productScope: row.product_scope || 'All Products',
    validUntil: row.valid_until || '2027-12-31',
    status: row.status || 'ACTIVE',
    usageCount: Number(row.usage_count) || 0,
  };
}

export async function GET(req: Request) {
  if (!verifyAdminRequest(req)) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }
  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return NextResponse.json({ success: false, error: 'Database unavailable' }, { status: 500 });
  }

  const { data, error } = await supabase
    .from('coupons')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }

  return NextResponse.json(
    { success: true, coupons: (data || []).map(mapCouponRow) },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}

export async function POST(req: Request) {
  if (!verifyAdminRequest(req)) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }
  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return NextResponse.json({ success: false, error: 'Database unavailable' }, { status: 500 });
  }

  const body = await req.json().catch(() => ({}));
  const code = sanitizeInput(String(body.code || '')).toUpperCase().replace(/[^A-Z0-9_-]/g, '').slice(0, 30);
  if (!code) {
    return NextResponse.json({ success: false, error: 'Coupon code is required' }, { status: 400 });
  }

  const id = sanitizeInput(String(body.id || `COP-${Date.now().toString().slice(-5)}`)).slice(0, 40);
  const discountType = body.discountType === 'PERCENTAGE' ? 'PERCENTAGE' : 'FLAT';
  const discountValue = Math.max(1, Number(body.discountValue) || 500);
  const minBookingValue = Math.max(0, Number(body.minBookingValue) || 0);
  const productScope = sanitizeInput(String(body.productScope || 'All Products')).slice(0, 80);
  const validUntil = sanitizeInput(String(body.validUntil || '2027-12-31')).slice(0, 20);

  const { data, error } = await supabase
    .from('coupons')
    .upsert(
      {
        id,
        code,
        discount_type: discountType,
        discount_value: discountValue,
        min_booking_value: minBookingValue,
        product_scope: productScope,
        valid_until: validUntil,
        status: 'ACTIVE',
      },
      { onConflict: 'code' }
    )
    .select()
    .single();

  if (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }

  const admin = getAdminSessionFromRequest(req);
  await recordAuditLog({
    actorEmail: admin?.email || 'admin',
    action: `Created coupon ${code}`,
    entity: 'coupons',
    entityId: id,
    ipAddress: getRequestIp(req),
  });

  return NextResponse.json({ success: true, coupon: mapCouponRow(data) });
}

export async function PATCH(req: Request) {
  if (!verifyAdminRequest(req)) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }
  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return NextResponse.json({ success: false, error: 'Database unavailable' }, { status: 500 });
  }

  const body = await req.json().catch(() => ({}));
  const id = sanitizeInput(String(body.id || ''));
  const status = body.status;
  if (!id || !['ACTIVE', 'EXPIRED', 'DISABLED'].includes(status)) {
    return NextResponse.json({ success: false, error: 'Valid id and status are required' }, { status: 400 });
  }

  const { data, error } = await supabase
    .from('coupons')
    .update({ status })
    .eq('id', id)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }

  const admin = getAdminSessionFromRequest(req);
  await recordAuditLog({
    actorEmail: admin?.email || 'admin',
    action: `Changed coupon ${data?.code || id} status to ${status}`,
    entity: 'coupons',
    entityId: id,
    ipAddress: getRequestIp(req),
  });

  return NextResponse.json({ success: true, coupon: mapCouponRow(data) });
}

export async function DELETE(req: Request) {
  if (!verifyAdminRequest(req)) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }
  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return NextResponse.json({ success: false, error: 'Database unavailable' }, { status: 500 });
  }

  const { searchParams } = new URL(req.url);
  const id = sanitizeInput(searchParams.get('id') || '');
  if (!id) {
    return NextResponse.json({ success: false, error: 'Coupon id is required' }, { status: 400 });
  }

  const { error } = await supabase.from('coupons').delete().eq('id', id);
  if (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }

  const admin = getAdminSessionFromRequest(req);
  await recordAuditLog({
    actorEmail: admin?.email || 'admin',
    action: `Deleted coupon ${id}`,
    entity: 'coupons',
    entityId: id,
    ipAddress: getRequestIp(req),
  });

  return NextResponse.json({ success: true });
}
