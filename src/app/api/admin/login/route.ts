import { NextResponse } from 'next/server';
import {
  validateAdminCredentials,
  createAdminSessionToken,
  setAdminSessionCookie,
} from '@/lib/security/adminAuth';
import { checkRateLimit, sanitizeInput } from '@/lib/security/sanitizer';
import { getRequestIp, recordAuditLog } from '@/lib/security/auditLog';

export async function POST(req: Request) {
  try {
    const clientIp = getRequestIp(req);

    const rateLimit = checkRateLimit(`admin_login_${clientIp}`, 30, 60000);
    if (!rateLimit.allowed) {
      return NextResponse.json(
        { success: false, error: 'Too many login attempts. Please wait 30 seconds.' },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => ({}));
    const email = sanitizeInput(String(body.email || '')).slice(0, 120);
    const password = String(body.password || '');

    if (!email || !password) {
      return NextResponse.json(
        { success: false, error: 'Admin Email and Password are required.' },
        { status: 400 }
      );
    }

    const isValid = validateAdminCredentials(email, password);
    if (!isValid) {
      await recordAuditLog({
        actorEmail: email,
        action: 'Failed admin login attempt',
        entity: 'admin_auth',
        ipAddress: clientIp,
        status: 'FLAGGED',
      });
      await new Promise((r) => setTimeout(r, 600));
      return NextResponse.json(
        { success: false, error: 'Invalid admin credentials.' },
        { status: 401 }
      );
    }

    const token = createAdminSessionToken(email);
    await recordAuditLog({
      actorEmail: email.toLowerCase().trim(),
      action: 'Admin login succeeded',
      entity: 'admin_auth',
      ipAddress: clientIp,
      status: 'SUCCESS',
    });

    const response = NextResponse.json({
      success: true,
      user: email.toLowerCase().trim(),
      role: 'Super Admin',
    });

    setAdminSessionCookie(response, token);
    return response;
  } catch {
    return NextResponse.json(
      { success: false, error: 'Internal server error during authentication.' },
      { status: 500 }
    );
  }
}
