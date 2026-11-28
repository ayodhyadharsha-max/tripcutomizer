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

export function encodeToFirestoreValue(val: any): any {
  if (val === null || val === undefined) return { nullValue: null };
  if (typeof val === 'string') return { stringValue: val };
  if (typeof val === 'number') {
    if (Number.isInteger(val)) return { integerValue: String(val) };
    return { doubleValue: val };
  }
  if (typeof val === 'boolean') return { booleanValue: val };
  if (Array.isArray(val)) {
    return {
      arrayValue: {
        values: val.map(encodeToFirestoreValue),
      },
    };
  }
  if (typeof val === 'object') {
    const fields: Record<string, any> = {};
    for (const [k, v] of Object.entries(val)) {
      if (v !== undefined) {
        fields[k] = encodeToFirestoreValue(v);
      }
    }
    return { mapValue: { fields } };
  }
  return { stringValue: String(val) };
}

export function encodePackageToFirestoreFields(pkg: HolidayPackage): Record<string, any> {
  const fields: Record<string, any> = {};
  for (const [k, v] of Object.entries(pkg)) {
    if (v !== undefined) {
      fields[k] = encodeToFirestoreValue(v);
    }
  }
  return fields;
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
let firestoreCooldownUntil = 0;
const CACHE_TTL_MS = 60000; // 60 seconds cache for high-speed performance

export async function fetchFirestoreSettings(): Promise<{ isLegacyDeleted: boolean; totalPackages: number } | null> {
  if (Date.now() < firestoreCooldownUntil) return { isLegacyDeleted: true, totalPackages: 0 };
  try {
    const res = await fetch(`${FIRESTORE_REST_BASE}/settings/package_config`, {
      cache: 'no-store',
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(600),
    });
    if (!res.ok) {
      if (res.status === 429) firestoreCooldownUntil = Date.now() + 60000;
      return null;
    }
    const data = await res.json().catch(() => ({}));
    if (data && data.fields) {
      return {
        isLegacyDeleted: Boolean(data.fields.isLegacyDeleted?.booleanValue),
        totalPackages: Number(data.fields.totalPackages?.integerValue || 0),
      };
    }
  } catch (err) {}
  return null;
}

export async function fetchFirestorePackages(): Promise<HolidayPackage[]> {
  const now = Date.now();
  if (cachedFirestorePackages && now - lastCacheTime < CACHE_TTL_MS) {
    return cachedFirestorePackages;
  }
  if (now < firestoreCooldownUntil) {
    return cachedFirestorePackages || [];
  }

  const allDocs: any[] = [];
  let pageToken: string | null = null;
  let iterations = 0;

  try {
    do {
      iterations++;
      const url: string = `${FIRESTORE_REST_BASE}/packages?pageSize=300${
        pageToken ? `&pageToken=${encodeURIComponent(pageToken)}` : ''
      }`;
      const res = await fetch(url, {
        cache: 'no-store',
        headers: { Accept: 'application/json' },
        signal: AbortSignal.timeout(800),
      });

      if (!res.ok) {
        if (res.status === 429) {
          firestoreCooldownUntil = Date.now() + 60000; // Cool down 60s if quota exceeded
        }
        break;
      }

      const data = await res.json().catch(() => ({}));
      if (Array.isArray(data.documents)) {
        allDocs.push(...data.documents);
      }
      pageToken = data.nextPageToken || null;
    } while (pageToken && iterations < 5);

    if (allDocs.length > 0) {
      const parsedList = allDocs
        .map(parseFirestoreDocToPackage)
        .filter((p: any): p is HolidayPackage => p !== null && Boolean(p.id));
      cachedFirestorePackages = parsedList;
      lastCacheTime = now;
      return parsedList;
    }
  } catch (err) {
    console.warn('[serverFirestore] fetchFirestorePackages note:', err);
    firestoreCooldownUntil = Date.now() + 30000;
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

export async function saveFirestorePackage(pkg: HolidayPackage): Promise<boolean> {
  if (!pkg || !pkg.id) return false;
  try {
    const cleanDoc = JSON.parse(JSON.stringify(pkg));
    const fields = encodePackageToFirestoreFields(cleanDoc);
    const docId = encodeURIComponent(pkg.id);
    const res = await fetch(`${FIRESTORE_REST_BASE}/packages/${docId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ fields }),
    });
    return res.ok;
  } catch (err) {
    console.warn('[serverFirestore] saveFirestorePackage error:', err);
    return false;
  }
}

export async function saveFirestorePackages(packages: HolidayPackage[]): Promise<number> {
  let savedCount = 0;
  for (const p of packages) {
    if (p && p.id) {
      const ok = await saveFirestorePackage(p);
      if (ok) savedCount++;
    }
  }
  // Invalidate in-memory cache so next fetch gets freshly saved data
  cachedFirestorePackages = null;
  return savedCount;
}

export async function deleteFirestorePackage(id: string): Promise<boolean> {
  if (!id) return false;
  try {
    const docId = encodeURIComponent(id);
    const res = await fetch(`${FIRESTORE_REST_BASE}/packages/${docId}`, {
      method: 'DELETE',
    });
    cachedFirestorePackages = null;
    return res.ok;
  } catch (err) {
    return false;
  }
}
