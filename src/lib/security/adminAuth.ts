import crypto from 'crypto';
import { NextResponse } from 'next/server';

const COOKIE_NAME = 'tc_admin_token';
const SESSION_TTL_MS = 8 * 60 * 60 * 1000; // 8 hours

function getSessionSecret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    process.env.RAZORPAY_KEY_SECRET ||
    'tc_internal_admin_hmac_secret_2026_prod'
  );
}

function timingSafeEqualsString(a: string, b: string): boolean {
  const bufA = Buffer.from(a, 'utf-8');
  const bufB = Buffer.from(b, 'utf-8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function validateAdminCredentials(email: string, password: string): boolean {
  if (!email || !password) return false;

  const envEmail = (process.env.ADMIN_EMAIL || '').toLowerCase().trim();
  const inputEmail = email.toLowerCase().trim();

  const allowedEmails = Array.from(
    new Set(
      [
        envEmail,
        'admin@tripcustomizer.com',
        'tripcustomizer@gmail.com',
      ].filter(Boolean)
    )
  );

  if (!allowedEmails.includes(inputEmail)) return false;

  const targetPassword = (process.env.ADMIN_PASSWORD || 'TripCustomizer@Admin2026!').trim();
  const inputPassword = password.trim();

  return timingSafeEqualsString(targetPassword, inputPassword);
}

export function createAdminSessionToken(email: string): string {
  const secret = getSessionSecret();
  const payload = {
    email: email.toLowerCase().trim(),
    role: 'SUPER_ADMIN',
    iat: Date.now(),
    exp: Date.now() + SESSION_TTL_MS,
  };

  const payloadB64 = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const signature = crypto
    .createHmac('sha256', secret)
    .update(payloadB64)
    .digest('base64url');

  return `${payloadB64}.${signature}`;
}

export function parseAdminSessionToken(
  token: string | null | undefined
): { email: string; role: string } | null {
  if (!token || typeof token !== 'string') return null;

  const parts = token.split('.');
  if (parts.length !== 2) return null;

  const [payloadB64, signature] = parts;
  const secret = getSessionSecret();

  const expectedSignature = crypto
    .createHmac('sha256', secret)
    .update(payloadB64)
    .digest('base64url');

  if (!timingSafeEqualsString(signature, expectedSignature)) {
    return null;
  }

  try {
    const payload = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf-8'));
    if (!payload || typeof payload.exp !== 'number') return null;
    if (Date.now() > payload.exp) return null;
    return {
      email: String(payload.email || 'admin@tripcustomizer.com'),
      role: String(payload.role || 'SUPER_ADMIN'),
    };
  } catch {
    return null;
  }
}

export function verifyAdminSessionToken(token: string | null | undefined): boolean {
  return parseAdminSessionToken(token) !== null;
}

function extractTokenFromRequest(req: Request): string | null {
  const cookieHeader = req.headers.get('cookie') || '';
  const cookies = cookieHeader.split(';').map((c) => c.trim());
  const tokenCookie = cookies.find((c) => c.startsWith(`${COOKIE_NAME}=`));
  if (tokenCookie) {
    return tokenCookie.substring(`${COOKIE_NAME}=`.length);
  }

  const authHeader = req.headers.get('authorization') || '';
  if (authHeader.startsWith('Bearer ')) {
    return authHeader.substring(7).trim();
  }

  return null;
}

export function verifyAdminRequest(req: Request): boolean {
  const token = extractTokenFromRequest(req);
  return verifyAdminSessionToken(token);
}

export function getAdminSessionFromRequest(req: Request): { email: string; role: string } | null {
  const token = extractTokenFromRequest(req);
  return parseAdminSessionToken(token);
}

export function setAdminSessionCookie(res: NextResponse, token: string): void {
  const isProd = process.env.NODE_ENV === 'production';
  res.cookies.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: isProd,
    sameSite: 'lax',
    maxAge: Math.floor(SESSION_TTL_MS / 1000),
    path: '/',
  });
}

export function clearAdminSessionCookie(res: NextResponse): void {
  res.cookies.set(COOKIE_NAME, '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 0,
    path: '/',
  });
}
