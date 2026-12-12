import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { checkRateLimit } from '@/lib/security/sanitizer';
import { persistVerifiedPaymentBooking } from '@/lib/payments/paymentPersistence';

export async function POST(req: Request) {
  try {
    const forwardedFor = req.headers.get('x-forwarded-for') || '127.0.0.1';
    const clientIp = forwardedFor.split(',')[0].trim();
    const rateCheck = checkRateLimit(`payment_verify_${clientIp}`, 15, 60000);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        { success: false, error: 'Too many verification attempts. Please wait.' },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => ({}));
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      bookingData,
    } = body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return NextResponse.json(
        { success: false, error: 'Missing required payment verification fields' },
        { status: 400 }
      );
    }

    if (
      typeof razorpay_order_id !== 'string' ||
      typeof razorpay_payment_id !== 'string' ||
      typeof razorpay_signature !== 'string'
    ) {
      return NextResponse.json(
        { success: false, error: 'Invalid payment parameters format' },
        { status: 400 }
      );
    }

    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keySecret) {
      console.error('[API verify-payment] RAZORPAY_KEY_SECRET missing from environment');
      return NextResponse.json(
        { success: false, error: 'Payment gateway configuration is missing on server' },
        { status: 500 }
      );
    }

    const generatedSignature = crypto
      .createHmac('sha256', keySecret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');

    const expectedBuf = Buffer.from(generatedSignature, 'utf-8');
    const actualBuf = Buffer.from(razorpay_signature, 'utf-8');

    const isValidSignature =
      expectedBuf.length === actualBuf.length &&
      crypto.timingSafeEqual(expectedBuf, actualBuf);

    if (!isValidSignature) {
      console.warn(`[API verify-payment] Signature verification failed for order ${razorpay_order_id}`);
      return NextResponse.json(
        { success: false, error: 'Invalid payment signature. Verification failed.' },
        { status: 400 }
      );
    }

    const pnrVoucher = `TC-BK-${Math.floor(10000 + Math.random() * 90000)}`;
    const persisted = await persistVerifiedPaymentBooking({
      razorpayOrderId: razorpay_order_id,
      razorpayPaymentId: razorpay_payment_id,
      pnrVoucher,
      bookingData,
    });

    return NextResponse.json({
      success: true,
      message: 'Payment verified successfully',
      bookingId: persisted.bookingId,
      referenceNo: persisted.referenceNo,
      pnrVoucher: persisted.referenceNo,
      pnr_voucher: persisted.referenceNo,
      razorpay_order_id,
      razorpay_payment_id,
      order_id: razorpay_order_id,
      payment_id: razorpay_payment_id,
      status: 'PAID',
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
