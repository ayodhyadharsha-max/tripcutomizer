import { NextResponse } from 'next/server';
import { getAdminSessionFromRequest, verifyAdminRequest } from '@/lib/security/adminAuth';
import { checkRateLimit, sanitizeInput } from '@/lib/security/sanitizer';
import { getSupabaseAdminClient, withTimeout } from '@/lib/supabaseServer';
import { getRequestIp, recordAuditLog } from '@/lib/security/auditLog';

export const dynamic = 'force-dynamic';

export interface ServerBooking {
  id: string;
  referenceNo: string;
  userId?: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  packageName: string;
  destination: string;
  travelDates: string;
  travelersCount: number;
  hotelCategory?: string;
  basePrice?: number;
  gstAmount?: number;
  discountAmount?: number;
  couponApplied?: string;
  paymentMethod?: string;
  transactionId?: string;
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  specialRequests?: string;
  totalAmount: number;
  status: 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
  paymentStatus: 'Paid' | 'Partial' | 'Pending';
  createdAt: string;
  notes?: string;
  passengersList?: Array<{ name: string; age?: number | string; gender?: string; type?: string }>;
}

function mapBookingRow(row: any): ServerBooking {
  return {
    id: row.id,
    referenceNo: row.reference_no,
    userId: row.user_id || '',
    customerName: row.customer_name || 'Valued Traveler',
    customerPhone: row.customer_phone || '',
    customerEmail: row.customer_email || '',
    packageName: row.package_name || 'Custom Holiday Package',
    destination: row.destination || 'India',
    travelDates: row.travel_dates || 'Upcoming Dates',
    travelersCount: Number(row.travelers_count) || 1,
    hotelCategory: row.hotel_category || '4-Star Deluxe',
    basePrice: Number(row.base_price) || 0,
    gstAmount: Number(row.gst_amount) || 0,
    discountAmount: Number(row.discount_amount) || 0,
    couponApplied: row.coupon_applied || '',
    paymentMethod: row.payment_method || 'Online PG',
    transactionId: row.transaction_id || '',
    razorpayOrderId: row.razorpay_order_id || '',
    razorpayPaymentId: row.razorpay_payment_id || '',
    specialRequests: row.special_requests || '',
    totalAmount: Number(row.total_amount) || 0,
    status: row.status || 'Pending',
    paymentStatus: row.payment_status || 'Pending',
    createdAt: row.created_at || new Date().toISOString(),
    notes: row.notes || '',
    passengersList: Array.isArray(row.passengers_list) ? row.passengers_list : [],
  };
}

/**
 * GET /api/bookings
 * Secured: Requires valid Admin authentication session.
 */
export async function GET(req: Request) {
  const isAdmin = verifyAdminRequest(req);
  if (!isAdmin) {
    return NextResponse.json(
      { success: false, error: 'Unauthorized: Admin authentication required to access bookings data' },
      { status: 401 }
    );
  }

  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return NextResponse.json(
      { success: false, error: 'Database configuration missing (SUPABASE_SERVICE_ROLE_KEY).' },
      { status: 500 }
    );
  }

  const { data, error } = await withTimeout(
    supabase
      .from('bookings')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(500),
    10000
  );

  if (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }

  return NextResponse.json(
    { success: true, bookings: (data || []).map(mapBookingRow) },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}

/**
 * POST /api/bookings
 * Creates a new booking with rate limiting and input sanitization.
 */
export async function POST(req: Request) {
  try {
    const clientIp = getRequestIp(req);
    const rateCheck = checkRateLimit(`booking_post_${clientIp}`, 10, 60000);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        { success: false, error: 'Too many booking requests. Please wait a moment.' },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => ({}));
    const rawTotal = Number(body.totalAmount) || 0;
    if (rawTotal < 0 || rawTotal > 50000000) {
      return NextResponse.json({ success: false, error: 'Invalid booking amount' }, { status: 400 });
    }

    const computedBase = Number(body.basePrice) || Math.round(rawTotal / 1.05);
    const computedGst = Number(body.gstAmount) || Math.round(rawTotal - computedBase);
    const refNum = body.referenceNo
      ? sanitizeInput(String(body.referenceNo)).slice(0, 30)
      : `TC-BK-${Math.floor(10000 + Math.random() * 90000)}`;

    const safeCustomerName = sanitizeInput(String(body.customerName || 'Valued Traveler')).slice(0, 100);
    const safeCustomerPhone = sanitizeInput(String(body.customerPhone || '')).replace(/[^0-9+\s-]/g, '').slice(0, 20);
    const safeCustomerEmail = sanitizeInput(String(body.customerEmail || '')).slice(0, 100);
    const safePackageName = sanitizeInput(String(body.packageName || 'Custom Holiday Package')).slice(0, 150);
    const safeDestination = sanitizeInput(String(body.destination || 'India / International')).slice(0, 100);
    const safeTravelDates = sanitizeInput(String(body.travelDates || 'Upcoming Dates')).slice(0, 80);
    const safeHotelCategory = sanitizeInput(String(body.hotelCategory || '4-Star Premium Deluxe Hotel & Resort')).slice(0, 80);
    const safePaymentMethod = sanitizeInput(String(body.paymentMethod || 'Online PG')).slice(0, 60);
    const safeTransactionId = sanitizeInput(String(body.transactionId || '')).slice(0, 100);
    const safeOrderId = sanitizeInput(String(body.razorpayOrderId || '')).slice(0, 100);
    const safePaymentId = sanitizeInput(String(body.razorpayPaymentId || '')).slice(0, 100);
    const safeSpecialRequests = sanitizeInput(String(body.specialRequests || '')).slice(0, 500);
    const safeNotes = sanitizeInput(String(body.notes || '')).slice(0, 500);
    const safeCoupon = sanitizeInput(String(body.couponApplied || '')).slice(0, 30);

    const sanitizedPassengers = Array.isArray(body.passengersList)
      ? body.passengersList.slice(0, 30).map((p: any) => ({
          name: sanitizeInput(String(p?.name || '')).slice(0, 80),
          age:
            typeof p?.age === 'number'
              ? Math.min(Math.max(p.age, 0), 120)
              : sanitizeInput(String(p?.age || '')).slice(0, 10),
          gender: sanitizeInput(String(p?.gender || '')).slice(0, 20),
          type: sanitizeInput(String(p?.type || '')).slice(0, 30),
        }))
      : [];

    const isVerifiedPaid = Boolean(body.paymentStatus === 'Paid' && (safeTransactionId || safePaymentId));
    const paymentStatus: ServerBooking['paymentStatus'] = isVerifiedPaid ? 'Paid' : 'Pending';
    const status: ServerBooking['status'] = isVerifiedPaid
      ? 'Confirmed'
      : body.status === 'Cancelled'
      ? 'Cancelled'
      : 'Pending';

    const bookingId = body.id
      ? sanitizeInput(String(body.id)).slice(0, 50)
      : `bk-${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;

    const cleanPhoneDigits = safeCustomerPhone.replace(/\D/g, '').slice(-10);
    const derivedUserId =
      (body.userId ? sanitizeInput(String(body.userId)).slice(0, 64) : '') ||
      (cleanPhoneDigits ? `cus_${cleanPhoneDigits}` : safeCustomerEmail ? `cus_${safeCustomerEmail.toLowerCase()}` : null);

    const supabase = getSupabaseAdminClient();
    if (!supabase) {
      return NextResponse.json(
        { success: false, error: 'Database service unavailable on server.' },
        { status: 503 }
      );
    }

    if (derivedUserId) {
      await supabase
        .from('customers')
        .upsert(
          {
            id: derivedUserId,
            name: safeCustomerName,
            phone: safeCustomerPhone || null,
            email: safeCustomerEmail || null,
            saved_travelers: sanitizedPassengers,
          },
          { onConflict: 'id' }
        );
    }

    const rowToSave = {
      id: bookingId,
      reference_no: refNum,
      user_id: derivedUserId,
      customer_name: safeCustomerName,
      customer_phone: safeCustomerPhone || 'Not Provided',
      customer_email: safeCustomerEmail || null,
      package_name: safePackageName,
      destination: safeDestination,
      travel_dates: safeTravelDates,
      travelers_count: Math.min(Math.max(Number(body.travelersCount) || 1, 1), 50),
      hotel_category: safeHotelCategory,
      base_price: computedBase,
      gst_amount: computedGst,
      discount_amount: Number(body.discountAmount) || 0,
      coupon_applied: safeCoupon || null,
      payment_method: safePaymentMethod,
      transaction_id: safeTransactionId || null,
      razorpay_order_id: safeOrderId || null,
      razorpay_payment_id: safePaymentId || null,
      special_requests: safeSpecialRequests || null,
      total_amount: rawTotal,
      status,
      payment_status: paymentStatus,
      passengers_list: sanitizedPassengers,
      notes: safeNotes || null,
    };

    const { data: savedRow, error: saveError } = await withTimeout(
      supabase.from('bookings').upsert(rowToSave, { onConflict: 'id' }).select().single(),
      10000
    );

    if (saveError) {
      return NextResponse.json({ success: false, error: saveError.message }, { status: 500 });
    }

    const savedBooking = mapBookingRow(savedRow);

    // Email notification via Web3Forms if configured
    try {
      const apiKey =
        process.env.WEB3FORMS_ACCESS_KEY ||
        process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ||
        '';
      if (apiKey) {
        await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: apiKey,
            subject: `🚨 INSTANT BOOKING ALERT: ${savedBooking.referenceNo} - ${savedBooking.customerName}`,
            from_name: 'Trip Customizer Platform Alert',
            to_email: 'tripcustomizer@gmail.com',
            reference_number: savedBooking.referenceNo,
            customer_name: savedBooking.customerName,
            phone_number: savedBooking.customerPhone,
            email_address: savedBooking.customerEmail || 'Not Provided',
            package_name: savedBooking.packageName,
            destination: savedBooking.destination,
            travel_dates: savedBooking.travelDates,
            total_amount: `₹${savedBooking.totalAmount.toLocaleString('en-IN')}`,
            passengers_count: savedBooking.travelersCount,
            hotel_category: savedBooking.hotelCategory,
            payment_status: savedBooking.paymentStatus,
            transaction_id: savedBooking.transactionId,
            submitted_at: savedBooking.createdAt,
          }),
        });
      }
    } catch {}

    return NextResponse.json({
      success: true,
      booking: savedBooking,
      referenceNo: savedBooking.referenceNo,
    });
  } catch (e: any) {
    return NextResponse.json({ success: false, error: e.message }, { status: 500 });
  }
}

/**
 * PATCH /api/bookings
 * Secured: Requires Admin authentication to update booking status.
 */
export async function PATCH(req: Request) {
  const isAdmin = verifyAdminRequest(req);
  if (!isAdmin) {
    return NextResponse.json(
      { success: false, error: 'Unauthorized: Admin authentication required to update booking' },
      { status: 401 }
    );
  }

  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return NextResponse.json(
      { success: false, error: 'Database service unavailable on server.' },
      { status: 500 }
    );
  }

  try {
    const body = await req.json();
    const { id, status, paymentStatus, notes } = body;
    if (!id || !status) {
      return NextResponse.json({ success: false, error: 'id and status are required' }, { status: 400 });
    }

    const validStatuses = ['Pending', 'Confirmed', 'Completed', 'Cancelled'];
    if (!validStatuses.includes(status)) {
      return NextResponse.json({ success: false, error: 'Invalid status' }, { status: 400 });
    }

    const patchData: Record<string, unknown> = { status };
    if (paymentStatus && ['Paid', 'Partial', 'Pending'].includes(paymentStatus)) {
      patchData.payment_status = paymentStatus;
    }
    if (typeof notes === 'string') {
      patchData.notes = sanitizeInput(notes).slice(0, 500);
    }

    const { data: updatedRow, error } = await withTimeout(
      supabase.from('bookings').update(patchData).eq('id', id).select().single(),
      10000
    );

    if (error) {
      return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }

    const admin = getAdminSessionFromRequest(req);
    await recordAuditLog({
      actorEmail: admin?.email || 'admin',
      action: `Updated booking ${updatedRow?.reference_no || id} to ${status}`,
      entity: 'bookings',
      entityId: id,
      ipAddress: getRequestIp(req),
    });

    return NextResponse.json(
      { success: true, booking: mapBookingRow(updatedRow) },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (e: any) {
    return NextResponse.json({ success: false, error: e.message }, { status: 500 });
  }
}
