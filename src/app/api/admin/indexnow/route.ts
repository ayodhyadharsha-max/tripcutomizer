import { NextResponse } from 'next/server';
import { verifyAdminRequest } from '@/lib/security/adminAuth';

const DEFAULT_INDEXNOW_KEY = 'tcindexnow2026tripcustomizer';
const CANONICAL_HOST = 'www.tripcustomizer.com';
const CANONICAL_ORIGIN = `https://${CANONICAL_HOST}`;

const CORE_SUBMIT_URLS = [
  `${CANONICAL_ORIGIN}/`,
  `${CANONICAL_ORIGIN}/holidays`,
  `${CANONICAL_ORIGIN}/holidays/international`,
  `${CANONICAL_ORIGIN}/holidays/india`,
  `${CANONICAL_ORIGIN}/honeymoon`,
  `${CANONICAL_ORIGIN}/char-dham`,
  `${CANONICAL_ORIGIN}/packages`,
  `${CANONICAL_ORIGIN}/offers`,
  `${CANONICAL_ORIGIN}/hotels`,
  `${CANONICAL_ORIGIN}/flights`,
  `${CANONICAL_ORIGIN}/visa`,
  `${CANONICAL_ORIGIN}/customize-trip`,
  `${CANONICAL_ORIGIN}/blog`,
  `${CANONICAL_ORIGIN}/destinations/dubai`,
  `${CANONICAL_ORIGIN}/destinations/kashmir`,
  `${CANONICAL_ORIGIN}/destinations/bali`,
  `${CANONICAL_ORIGIN}/destinations/switzerland`,
  `${CANONICAL_ORIGIN}/destinations/ayodhya`,
];

export async function POST(req: Request) {
  if (!verifyAdminRequest(req)) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  let submittedUrls = CORE_SUBMIT_URLS;
  try {
    const body = await req.json().catch(() => null);
    if (body && Array.isArray(body.urls) && body.urls.length > 0) {
      const validCustom = body.urls
        .filter((u: unknown): u is string => typeof u === 'string')
        .filter((u: string) => u.startsWith(`${CANONICAL_ORIGIN}/`))
        .slice(0, 100);
      if (validCustom.length > 0) {
        submittedUrls = validCustom;
      }
    }
  } catch {
    // Fallback to CORE_SUBMIT_URLS
  }

  const key = (process.env.INDEXNOW_KEY || DEFAULT_INDEXNOW_KEY).trim();
  const payload = {
    host: CANONICAL_HOST,
    key,
    keyLocation: `${CANONICAL_ORIGIN}/${key}.txt`,
    urlList: submittedUrls,
  };

  try {
    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify(payload),
    });

    return NextResponse.json({
      success: res.ok,
      status: res.status,
      submittedCount: submittedUrls.length,
      keyLocation: payload.keyLocation,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'IndexNow submission failed';
    return NextResponse.json({ success: false, error: message }, { status: 502 });
  }
}
