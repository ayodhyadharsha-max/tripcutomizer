import { sanitizeInput } from '@/lib/security/sanitizer';
import { getSupabaseAdminClient } from '@/lib/supabaseServer';

export interface VerifiedPaymentBookingInput {
  razorpayOrderId: string;
  razorpayPaymentId: string;
  pnrVoucher: string;
  bookingData?: Record<string, any>;
}

export async function persistVerifiedPaymentBooking(
  input: VerifiedPaymentBookingInput
): Promise<{ bookingId?: string; referenceNo: string }> {
  const { razorpayOrderId, razorpayPaymentId, pnrVoucher, bookingData } = input;
  const safeCustomerName = sanitizeInput(String(bookingData?.customerName || 'Valued Traveler')).slice(0, 100);
  const safeCustomerEmail = sanitizeInput(String(bookingData?.customerEmail || '')).slice(0, 100);
  const safeCustomerPhone = sanitizeInput(String(bookingData?.customerPhone || '')).replace(/[^0-9+\s-]/g, '').slice(0, 20);
  const safePackageName = sanitizeInput(String(bookingData?.packageName || 'Custom Holiday Package')).slice(0, 150);
  const safeDestination = sanitizeInput(String(bookingData?.destination || 'India / International')).slice(0, 100);
  const safeTravelDates = sanitizeInput(String(bookingData?.travelDates || 'Upcoming Dates')).slice(0, 80);
  const safeHotelCategory = sanitizeInput(String(bookingData?.hotelCategory || '4-Star Deluxe Hotel & Resort')).slice(0, 80);
  const safeCoupon = sanitizeInput(String(bookingData?.couponApplied || '')).slice(0, 30);
  const safeTotalAmount = Math.max(0, Number(bookingData?.totalAmount) || 0);
  const computedBase = Number(bookingData?.basePrice) || Math.round(safeTotalAmount / 1.05);
  const computedGst = Number(bookingData?.gstAmount) || Math.round(safeTotalAmount - computedBase);
  const travelersCount = Math.min(Math.max(Number(bookingData?.travelersCount) || 1, 1), 50);

  const passengers = Array.isArray(bookingData?.passengersList)
    ? bookingData.passengersList.slice(0, 30).map((p: any) => ({
        name: sanitizeInput(String(p?.name || '')).slice(0, 80),
        age: typeof p?.age === 'number' ? p.age : sanitizeInput(String(p?.age || '')).slice(0, 10),
        gender: sanitizeInput(String(p?.gender || '')).slice(0, 20),
        type: sanitizeInput(String(p?.type || '')).slice(0, 30),
      }))
    : [];

  const referenceNo = sanitizeInput(String(bookingData?.referenceNo || pnrVoucher)).slice(0, 30);
  const bookingId = `bk-${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;

  try {
    const supabase = getSupabaseAdminClient();
    if (supabase) {
      const cleanDigits = safeCustomerPhone.replace(/\D/g, '').slice(-10);
      const userId = cleanDigits
        ? `cus_${cleanDigits}`
        : safeCustomerEmail
        ? `cus_${safeCustomerEmail.toLowerCase()}`
        : null;

      if (userId) {
        await supabase.from('customers').upsert(
          {
            id: userId,
            name: safeCustomerName,
            phone: safeCustomerPhone || null,
            email: safeCustomerEmail || null,
            saved_travelers: passengers,
          },
          { onConflict: 'id' }
        );
      }

      // Check if a booking already exists for this razorpay_order_id
      const { data: existing } = await supabase
        .from('bookings')
        .select('id, reference_no')
        .eq('razorpay_order_id', razorpayOrderId)
        .maybeSingle();

      if (existing) {
        await supabase
          .from('bookings')
          .update({
            status: 'Confirmed',
            payment_status: 'Paid',
            transaction_id: razorpayPaymentId,
            razorpay_payment_id: razorpayPaymentId,
          })
          .eq('id', existing.id);
        return { bookingId: existing.id, referenceNo: existing.reference_no };
      }

      await supabase.from('bookings').insert({
        id: bookingId,
        reference_no: referenceNo,
        user_id: userId,
        customer_name: safeCustomerName,
        customer_phone: safeCustomerPhone || 'Not Provided',
        customer_email: safeCustomerEmail || null,
        package_name: safePackageName,
        destination: safeDestination,
        travel_dates: safeTravelDates,
        travelers_count: travelersCount,
        hotel_category: safeHotelCategory,
        base_price: computedBase,
        gst_amount: computedGst,
        discount_amount: Number(bookingData?.discountAmount) || 0,
        coupon_applied: safeCoupon || null,
        payment_method: 'Razorpay Standard Checkout',
        transaction_id: razorpayPaymentId,
        razorpay_order_id: razorpayOrderId,
        razorpay_payment_id: razorpayPaymentId,
        total_amount: safeTotalAmount,
        status: 'Confirmed',
        payment_status: 'Paid',
        passengers_list: passengers,
      });

      if (safeCoupon) {
        const { data: couponRow } = await supabase
          .from('coupons')
          .select('id, usage_count')
          .eq('code', safeCoupon.toUpperCase())
          .maybeSingle();
        if (couponRow) {
          await supabase
            .from('coupons')
            .update({ usage_count: (Number(couponRow.usage_count) || 0) + 1 })
            .eq('id', couponRow.id);
        }
      }
    }
  } catch (err) {
    console.warn('[persistVerifiedPaymentBooking] Supabase warning:', err);
  }

  // Send booking confirmation notification via Web3Forms if configured
  try {
    const apiKey = process.env.WEB3FORMS_ACCESS_KEY || process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    if (apiKey) {
      await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: apiKey,
          subject: `🚨 CONFIRMED RAZORPAY PAYMENT & BOOKING (PNR: ${referenceNo}): ${razorpayOrderId} - ${safeCustomerName}`,
          from_name: 'Trip Customizer Razorpay PG',
          to_email: 'tripcustomizer@gmail.com',
          pnr_voucher: referenceNo,
          order_id: razorpayOrderId,
          payment_id: razorpayPaymentId,
          customer_name: safeCustomerName,
          customer_phone: safeCustomerPhone,
          customer_email: safeCustomerEmail,
          package_name: safePackageName,
          destination: safeDestination,
          total_amount: `₹${safeTotalAmount.toLocaleString('en-IN')}`,
          payment_method: 'Razorpay Standard Checkout',
          status: 'PAID & VERIFIED',
          timestamp: new Date().toISOString(),
        }),
      });
    }
  } catch {}

  return { bookingId, referenceNo };
}
