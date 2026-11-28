import { HolidayPackage } from '@/data/packagesData';

const FIREBASE_PROJECT_ID = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || 'tripcustomizer-e4d5c';
const FIRESTORE_REST_BASE = `https://firestore.googleapis.com/v1/projects/${FIREBASE_PROJECT_ID}/databases/(default)/documents`;

function parseFirestoreValue(val: any): any {
  if (!val || typeof val !== 'object') return val;
  if ('stringValue' in val) return val.stringValue;
  if ('integerValue' in val) return Number(val.integerValue);
  if ('doubleValue' in val) return Number(val.doubleValue);
  if ('booleanValue' in val) return Boolean(val.booleanValue);
  if ('arrayValue' in val) {
    return Array.isArray(val.arrayValue.values)
      ? val.arrayValue.values.map(parseFirestoreValue)
      : [];
  }
  if ('mapValue' in val) {
    const res: Record<string, any> = {};
    const fields = val.mapValue.fields || {};
    for (const k of Object.keys(fields)) {
      res[k] = parseFirestoreValue(fields[k]);
    }
    return res;
  }
  return null;
}

export function parseFirestoreDocToPackage(doc: any): HolidayPackage | null {
  if (!doc || !doc.fields) return null;
  const fields = doc.fields;
  const parsed: any = {};
  for (const k of Object.keys(fields)) {
    parsed[k] = parseFirestoreValue(fields[k]);
  }

  const destinationSlug = parsed.destinationSlug || parsed.destination_slug || 'india';
  return {
    id: parsed.id || doc.name?.split('/').pop() || '',
    name: parsed.name || 'Custom Package',
    slug: parsed.slug || '',
    destination: parsed.destination || 'India',
    destinationSlug: destinationSlug,
    state: parsed.state || parsed.destination || 'India',
    stateSlug: parsed.stateSlug || destinationSlug,
    country: parsed.country || (parsed.isInternational ? 'International' : 'India'),
    region: parsed.region || (parsed.isInternational ? 'International' : 'India'),
    isInternational: Boolean(parsed.isInternational || parsed.is_international),
    durationDays: Number(parsed.durationDays ?? parsed.duration_days ?? 3),
    durationNights: Number(parsed.durationNights ?? parsed.duration_nights ?? 2),
    startingPrice: Number(parsed.startingPrice ?? parsed.starting_price ?? 9999),
    discountPrice: parsed.discountPrice ? Number(parsed.discountPrice) : undefined,
    rating: Number(parsed.rating || 4.8),
    reviewsCount: Number(parsed.reviewsCount || 120),
    heroImage: parsed.heroImage || parsed.hero_image || `/destinations/${destinationSlug}.jpg`,
    gallery: Array.isArray(parsed.gallery) ? parsed.gallery : [],
    highlights: Array.isArray(parsed.highlights) ? parsed.highlights : [],
    inclusions: Array.isArray(parsed.inclusions) ? parsed.inclusions : [],
    exclusions: Array.isArray(parsed.exclusions) ? parsed.exclusions : [],
    itinerary: Array.isArray(parsed.itinerary) ? parsed.itinerary : [],
    hotels: Array.isArray(parsed.hotels) ? parsed.hotels : [],
    faqs: Array.isArray(parsed.faqs) ? parsed.faqs : [],
    theme: parsed.theme || 'Holiday Explorer',
    hotelCategory: parsed.hotelCategory || parsed.hotel_category || '3-Star Standard',
    mealPlan: parsed.mealPlan || parsed.meal_plan || 'Breakfast Included',
    flightsIncluded: Boolean(parsed.flightsIncluded ?? parsed.flights_included),
    transfersIncluded: parsed.transfersIncluded !== undefined ? Boolean(parsed.transfersIncluded) : true,
    departureCity: parsed.departureCity || 'Flexible Origin',
    batch_source: parsed.batch_source || 'mmt_sync',
    updated_at: parsed.updated_at || new Date().toISOString(),
    user_edited: Boolean(parsed.user_edited),
  };
}

let cachedFirestorePackages: HolidayPackage[] | null = null;
let lastCacheTime = 0;
const CACHE_TTL_MS = 3000; // 3 seconds fast cache for serverless performance

export async function fetchFirestorePackages(): Promise<HolidayPackage[]> {
  const now = Date.now();
  if (cachedFirestorePackages && now - lastCacheTime < CACHE_TTL_MS) {
    return cachedFirestorePackages;
  }

  try {
    const res = await fetch(`${FIRESTORE_REST_BASE}/packages?pageSize=100`, {
      cache: 'no-store',
      headers: { Accept: 'application/json' },
    });

    if (!res.ok) {
      return cachedFirestorePackages || [];
    }

    const data = await res.json().catch(() => ({}));
    if (Array.isArray(data.documents)) {
      const parsedList = data.documents
        .map(parseFirestoreDocToPackage)
        .filter((p: any): p is HolidayPackage => p !== null && Boolean(p.id));
      cachedFirestorePackages = parsedList;
      lastCacheTime = now;
      return parsedList;
    }
  } catch (err) {
    console.warn('[serverFirestore] fetchFirestorePackages note:', err);
  }

  return cachedFirestorePackages || [];
}

export async function fetchFirestorePackage(slugOrId: string): Promise<HolidayPackage | null> {
  const cleanTarget = decodeURIComponent(slugOrId || '').toLowerCase().trim();
  const stripped = cleanTarget.replace(/^pkg-/, '');
  if (!cleanTarget) return null;

  // Check cache first
  const all = await fetchFirestorePackages();
  const match = all.find(
    (p) =>
      p.slug.toLowerCase() === cleanTarget ||
      p.id.toLowerCase() === cleanTarget ||
      p.slug.toLowerCase().replace(/^pkg-/, '') === stripped ||
      p.id.toLowerCase().replace(/^pkg-/, '') === stripped ||
      (cleanTarget.includes('vizag') && (p.slug.toLowerCase().includes('vizag') || p.name.toLowerCase().includes('vizag') || p.slug.toLowerCase().includes('araku'))) ||
      (cleanTarget.includes('tirupati') && (p.slug.toLowerCase().includes('tirupati') || p.name.toLowerCase().includes('tirupati')))
  );

  return match || null;
}
