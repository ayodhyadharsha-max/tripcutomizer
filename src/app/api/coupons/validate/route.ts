import { NextResponse } from 'next/server';
import { checkRateLimit, sanitizeInput } from '@/lib/security/sanitizer';
import { getSupabaseAdminClient } from '@/lib/supabaseServer';
import { getRequestIp } from '@/lib/security/auditLog';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  const ip = getRequestIp(req);
  const rate = checkRateLimit(`coupon_validate_${ip}`, 25, 60000);
  if (!rate.allowed) {
    return NextResponse.json({ success: false, error: 'Too many coupon attempts.' }, { status: 429 });
  }

  const body = await req.json().catch(() => ({}));
  const code = sanitizeInput(String(body.code || '')).toUpperCase().trim();
  const amount = Math.max(0, Number(body.amount) || 0);

  if (!code) {
    return NextResponse.json({ success: false, error: 'Coupon code is required.' }, { status: 400 });
  }

  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return NextResponse.json({ success: false, error: 'Coupon validation unavailable.' }, { status: 503 });
  }

  const { data: coupon, error } = await supabase
    .from('coupons')
    .select('*')
    .eq('code', code)
    .maybeSingle();

  if (error || !coupon) {
    return NextResponse.json(
      { success: false, error: 'Invalid coupon code. Try FESTIVE15, EUROPE15K, or EARLYBIRD.' },
      { status: 404 }
    );
  }

  if (coupon.status !== 'ACTIVE') {
    return NextResponse.json({ success: false, error: 'This coupon is no longer active.' }, { status: 400 });
  }

  if (coupon.valid_until && new Date(coupon.valid_until).getTime() < Date.now() - 86400000) {
    return NextResponse.json({ success: false, error: 'This coupon has expired.' }, { status: 400 });
  }

  const minBooking = Number(coupon.min_booking_value) || 0;
  if (amount > 0 && amount < minBooking) {
    return NextResponse.json(
      {
        success: false,
        error: `Minimum booking value ₹${minBooking.toLocaleString('en-IN')} required for ${code}.`,
      },
      { status: 400 }
    );
  }

  const rawValue = Number(coupon.discount_value) || 0;
  const discountAmount =
    coupon.discount_type === 'PERCENTAGE'
      ? Math.round((amount * rawValue) / 100)
      : Math.min(rawValue, amount > 0 ? Math.round(amount * 0.5) : rawValue);

  return NextResponse.json({
    success: true,
    code: coupon.code,
    discountType: coupon.discount_type,
    discountValue: rawValue,
    discountAmount,
  });
}
