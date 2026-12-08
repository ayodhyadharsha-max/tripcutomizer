import { NextResponse } from 'next/server';
import { verifyAdminRequest } from '@/lib/security/adminAuth';
import { getAllProgrammaticSlugs } from '@/data/programmaticPackages';

const DEFAULT_INDEXNOW_KEY = 'tcindexnow2026tripcustomizer';
const CANONICAL_HOST = 'www.tripcustomizer.com';
const CANONICAL_ORIGIN = `https://${CANONICAL_HOST}`;

const CORE_PATHS = [
  '/',
  '/holidays',
  '/holidays/international',
  '/holidays/india',
  '/honeymoon',
  '/honeymoon/international',
  '/honeymoon/india',
  '/char-dham',
  '/packages',
  '/offers',
  '/hotels',
  '/flights',
  '/visa',
  '/customize-trip',
  '/cruises',
  '/eurail',
  '/blog',
  '/sitemap',
  '/about',
  '/contact',
  '/store-locator',
  '/holidays/dubai',
  '/holidays/uae',
  '/holidays/bali',
  '/holidays/thailand',
  '/holidays/singapore',
  '/holidays/maldives',
  '/holidays/switzerland',
  '/holidays/europe',
  '/holidays/vietnam',
  '/holidays/australia',
  '/holidays/new-zealand',
  '/holidays/japan',
  '/holidays/kashmir',
  '/holidays/kerala',
  '/holidays/goa',
  '/holidays/rajasthan',
  '/holidays/ayodhya',
  '/holidays/kedarnath',
  '/holidays/varanasi',
  '/holidays/andaman',
  '/destinations/dubai',
  '/destinations/kashmir',
  '/destinations/bali',
  '/destinations/switzerland',
  '/destinations/ayodhya',
  '/destinations/australia',
  '/destinations/new-zealand',
  '/destinations/thailand',
  '/destinations/singapore',
  '/destinations/maldives',
  '/destinations/kerala',
  '/destinations/rajasthan',
  '/destinations/kedarnath',
  '/blog/top-10-new-year-2027-travel-packages-india-abroad-guide',
  '/blog/christmas-vacation-packages-india-best-places-to-visit-2026-guide',
  '/blog/thailand-visa-free-for-indians-tour-packages-itinerary-2026-guide',
  '/blog/dubai-shopping-festival-2026-dates-flight-packages-guide',
];

function getDefaultIndexNowUrls(): string[] {
  const programmatic = getAllProgrammaticSlugs().map((slug) => `/packages/${slug}`);
  return Array.from(new Set([...CORE_PATHS, ...programmatic])).map(
    (path) => `${CANONICAL_ORIGIN}${path}`
  );
}

export async function POST(req: Request) {
  if (!verifyAdminRequest(req)) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  let submittedUrls = getDefaultIndexNowUrls();
  try {
    const body = await req.json().catch(() => null);
    if (body && Array.isArray(body.urls) && body.urls.length > 0) {
      const validCustom = body.urls
        .filter((u: unknown): u is string => typeof u === 'string')
        .filter((u: string) => u.startsWith(`${CANONICAL_ORIGIN}/`))
        .slice(0, 500);
      if (validCustom.length > 0) {
        submittedUrls = validCustom;
      }
    }
  } catch {
    // Fallback to default core + programmatic URLs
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
