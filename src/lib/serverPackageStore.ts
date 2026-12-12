import fs from 'fs';
import path from 'path';
import { HolidayPackage } from '@/data/packagesData';
import bundledPackagesRaw from '@/data/allCustomPackages.json';
import {
  HYDERABAD_PREMIUM_PACKAGE,
  HYDERABAD_CITYSCAPE_PACKAGE,
  HYDERABAD_EXCITING_RAMOJI_PACKAGE,
  HYDERABAD_WEEKEND_SPECIAL_PACKAGE,
  HYDERABAD_SRISAILAM_PACKAGE,
  VIZAG_ADVENTURE_ESCAPE_PACKAGE,
  ARAKU_VALLEY_BLISS_PACKAGE,
  SACRED_TIRUPATI_MAHABALIPURAM_CHENNAI_PACKAGE,
} from '@/data/packageCatalog';
import { getSupabaseAdminClient, getSupabaseServer, withTimeout } from '@/lib/supabaseServer';

let memoryPackages: HolidayPackage[] | null = null;
let memoryDeletedIds: string[] | null = null;

const STATIC_SPECIAL_PACKAGES: HolidayPackage[] = [
  HYDERABAD_PREMIUM_PACKAGE,
  HYDERABAD_CITYSCAPE_PACKAGE,
  HYDERABAD_EXCITING_RAMOJI_PACKAGE,
  HYDERABAD_WEEKEND_SPECIAL_PACKAGE,
  HYDERABAD_SRISAILAM_PACKAGE,
  VIZAG_ADVENTURE_ESCAPE_PACKAGE,
  ARAKU_VALLEY_BLISS_PACKAGE,
  SACRED_TIRUPATI_MAHABALIPURAM_CHENNAI_PACKAGE,
];

function parseJsonArray<T = any>(val: unknown, fallback: T[] = []): T[] {
  if (Array.isArray(val)) return val as T[];
  if (typeof val === 'string' && val.trim()) {
    try {
      const parsed = JSON.parse(val);
      return Array.isArray(parsed) ? parsed : fallback;
    } catch {
      return fallback;
    }
  }
  return fallback;
}

export function mapSupabaseRowToPackage(row: any): HolidayPackage {
  const destinationSlug = row.destination_slug || row.destinationSlug || 'india';
  const coveredStates = parseJsonArray<string>(row.covered_states ?? row.coveredStates);
  const coveredStateSlugs = parseJsonArray<string>(row.covered_state_slugs ?? row.coveredStateSlugs);
  const coveredCities = parseJsonArray<string>(row.covered_cities ?? row.coveredCities);
  const citySlugs = parseJsonArray<string>(row.city_slugs ?? row.citySlugs);

  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    destination: row.destination,
    destinationSlug,
    state: row.state || row.destination,
    stateSlug: row.state_slug || row.stateSlug || destinationSlug,
    coveredStates: coveredStates.length > 0 ? coveredStates : undefined,
    coveredStateSlugs: coveredStateSlugs.length > 0 ? coveredStateSlugs : undefined,
    coveredCities: coveredCities.length > 0 ? coveredCities : undefined,
    citySlugs: citySlugs.length > 0 ? citySlugs : undefined,
    entryCity: row.entry_city || row.entryCity || undefined,
    exitCity: row.exit_city || row.exitCity || undefined,
    country: row.country || (row.is_international ? 'International' : 'India'),
    region: row.region || (row.is_international ? 'International' : 'India'),
    isInternational: Boolean(row.is_international ?? row.isInternational),
    durationDays: Number(row.duration_days ?? row.durationDays ?? 5),
    durationNights: Number(row.duration_nights ?? row.durationNights ?? 4),
    startingPrice: Number(row.starting_price ?? row.startingPrice ?? 19999),
    discountPrice: row.discount_price ? Number(row.discount_price) : undefined,
    rating: Number(row.rating || 4.8),
    reviewsCount: Number(row.reviews_count ?? row.reviewsCount ?? 120),
    heroImage: row.hero_image || row.heroImage || `/destinations/${destinationSlug}.jpg`,
    gallery: parseJsonArray<string>(row.gallery),
    highlights: parseJsonArray<string>(row.highlights),
    inclusions: parseJsonArray<string>(row.inclusions),
    exclusions: parseJsonArray<string>(row.exclusions),
    itinerary: parseJsonArray(row.itinerary),
    hotels: parseJsonArray(row.hotels),
    faqs: parseJsonArray(row.faqs, [
      {
        question: `Can this ${row.destination || 'holiday'} package be customized?`,
        answer:
          'Yes, all hotel categories, cab transfers, dates, and sightseeing options are 100% customizable upon request.',
      },
    ]),
    theme: row.theme || 'Holiday Explorer',
    hotelCategory: row.hotel_category || row.hotelCategory || '4-Star Deluxe',
    mealPlan: row.meal_plan || row.mealPlan || 'Breakfast Included',
    flightsIncluded: Boolean(row.flights_included ?? row.flightsIncluded),
    transfersIncluded:
      row.transfers_included !== undefined ? Boolean(row.transfers_included) : true,
    departureCity: row.departure_city || row.departureCity || 'Flexible Origin',
    batch_source: row.batch_source || 'mmt_sync',
    updated_at: row.updated_at || undefined,
    user_edited: Boolean(row.user_edited),
  };
}

export function mapPackageToSupabaseRow(
  pkg: HolidayPackage,
  opts?: { isDeleted?: boolean; userEdited?: boolean }
) {
  const destinationSlug = (pkg.destinationSlug || 'india').toLowerCase().trim();
  const id = (pkg.id || `pkg-${pkg.slug || Date.now()}`).trim();
  const slug = (pkg.slug || id).toLowerCase().trim();

  return {
    id,
    name: pkg.name || 'Custom Holiday Package',
    slug,
    destination: pkg.destination || 'India',
    destination_slug: destinationSlug,
    state: pkg.state || pkg.destination || 'India',
    state_slug: pkg.stateSlug || destinationSlug,
    covered_states: Array.isArray(pkg.coveredStates) ? pkg.coveredStates : [],
    covered_state_slugs: Array.isArray(pkg.coveredStateSlugs) ? pkg.coveredStateSlugs : [],
    covered_cities: Array.isArray(pkg.coveredCities) ? pkg.coveredCities : [],
    city_slugs: Array.isArray(pkg.citySlugs) ? pkg.citySlugs : [],
    entry_city: pkg.entryCity || null,
    exit_city: pkg.exitCity || null,
    country: pkg.country || (pkg.isInternational ? 'International' : 'India'),
    region: pkg.region || (pkg.isInternational ? 'International' : 'India'),
    is_international: Boolean(pkg.isInternational),
    duration_days: Number(pkg.durationDays) || 3,
    duration_nights: Number(pkg.durationNights) || 2,
    starting_price: Number(pkg.startingPrice) || 9999,
    discount_price: pkg.discountPrice ? Number(pkg.discountPrice) : null,
    rating: Number(pkg.rating) || 4.8,
    reviews_count: Number(pkg.reviewsCount) || 120,
    hero_image: pkg.heroImage || `/destinations/${destinationSlug}.jpg`,
    gallery: Array.isArray(pkg.gallery) ? pkg.gallery : [],
    highlights: Array.isArray(pkg.highlights) ? pkg.highlights : [],
    inclusions: Array.isArray(pkg.inclusions) ? pkg.inclusions : [],
    exclusions: Array.isArray(pkg.exclusions) ? pkg.exclusions : [],
    itinerary: Array.isArray(pkg.itinerary) ? pkg.itinerary : [],
    hotels: Array.isArray(pkg.hotels) ? pkg.hotels : [],
    faqs: Array.isArray(pkg.faqs) ? pkg.faqs : [],
    theme: pkg.theme || 'Holiday Explorer',
    hotel_category: pkg.hotelCategory || '4-Star Deluxe',
    meal_plan: pkg.mealPlan || 'Breakfast Included',
    flights_included: Boolean(pkg.flightsIncluded),
    transfers_included: pkg.transfersIncluded !== undefined ? Boolean(pkg.transfersIncluded) : true,
    departure_city: pkg.departureCity || 'Flexible Origin',
    batch_source: pkg.batch_source || 'mmt_sync',
    user_edited: opts?.userEdited !== undefined ? opts.userEdited : Boolean(pkg.user_edited),
    is_deleted: opts?.isDeleted !== undefined ? opts.isDeleted : false,
    updated_at: new Date().toISOString(),
  };
}

export function getStaticMasterPackages(): HolidayPackage[] {
  const bundled = (bundledPackagesRaw as HolidayPackage[]) || [];
  const map = new Map<string, HolidayPackage>();
  STATIC_SPECIAL_PACKAGES.forEach((p) => map.set(p.id, p));
  bundled.forEach((p) => {
    if (p && p.id) map.set(p.id, p);
  });
  return Array.from(map.values());
}

// =========================================================================
// SUPABASE AUTHORITATIVE ASYNC OPERATIONS
// =========================================================================

export async function fetchAllPackagesFromSupabase(): Promise<{
  packages: HolidayPackage[];
  source: 'supabase' | 'supabase_merged' | 'static_fallback';
  dbRowCount: number;
}> {
  const supabase = getSupabaseAdminClient() || getSupabaseServer();
  if (!supabase) {
    return {
      packages: getServerCustomPackages(),
      source: 'static_fallback',
      dbRowCount: 0,
    };
  }

  try {
    const allRows: any[] = [];
    const pageSize = 1000;
    let from = 0;

    while (true) {
      const { data, error } = await withTimeout(
        supabase
          .from('packages')
          .select('*')
          .order('updated_at', { ascending: false })
          .range(from, from + pageSize - 1),
        12000,
        'Supabase packages fetch timed out'
      );

      if (error) {
        console.warn('[serverPackageStore] Supabase packages query error:', error.message);
        return {
          packages: getServerCustomPackages(),
          source: 'static_fallback',
          dbRowCount: 0,
        };
      }

      if (!data || data.length === 0) break;
      allRows.push(...data);
      if (data.length < pageSize) break;
      from += pageSize;
    }

    // If catalog has been seeded into Supabase (>= 100 rows), treat DB as 100% single source of truth
    if (allRows.length >= 100) {
      const activePackages = allRows
        .filter((r) => !r.is_deleted)
        .map(mapSupabaseRowToPackage);
      return {
        packages: activePackages,
        source: 'supabase',
        dbRowCount: allRows.length,
      };
    }

    // Before full seed: merge static master catalog with any Supabase edits/additions/deletions
    const staticList = getStaticMasterPackages();
    const mergedMap = new Map<string, HolidayPackage>();
    const deletedIds = new Set<string>();
    const deletedSlugs = new Set<string>();

    staticList.forEach((p) => mergedMap.set(p.id.toLowerCase(), p));

    allRows.forEach((row) => {
      const rowId = String(row.id || '').toLowerCase();
      const rowSlug = String(row.slug || '').toLowerCase();
      if (row.is_deleted) {
        if (rowId) deletedIds.add(rowId);
        if (rowSlug) deletedSlugs.add(rowSlug);
        mergedMap.delete(rowId);
      } else {
        const mapped = mapSupabaseRowToPackage(row);
        mergedMap.set(rowId, mapped);
      }
    });

    const filtered = Array.from(mergedMap.values()).filter(
      (p) =>
        !deletedIds.has((p.id || '').toLowerCase()) &&
        !deletedSlugs.has((p.slug || '').toLowerCase())
    );

    return {
      packages: filtered,
      source: 'supabase_merged',
      dbRowCount: allRows.length,
    };
  } catch (err) {
    console.warn('[serverPackageStore] fetchAllPackagesFromSupabase fallback:', err);
    return {
      packages: getServerCustomPackages(),
      source: 'static_fallback',
      dbRowCount: 0,
    };
  }
}

export async function fetchPackageBySlugOrIdFromSupabase(
  queryParam: string,
  destParam?: string
): Promise<HolidayPackage | null> {
  const cleanTarget = decodeURIComponent(queryParam || '').toLowerCase().trim();
  const stripped = cleanTarget.replace(/^pkg-/, '');
  const supabase = getSupabaseAdminClient() || getSupabaseServer();

  if (supabase && cleanTarget) {
    try {
      const { data, error } = await withTimeout(
        supabase
          .from('packages')
          .select('*')
          .or(
            `slug.eq.${cleanTarget},id.eq.${cleanTarget},slug.eq.${stripped},id.eq.pkg-${stripped}`
          )
          .limit(1)
          .maybeSingle(),
        5000
      );

      if (!error && data) {
        if (data.is_deleted) return null;
        return mapSupabaseRowToPackage(data);
      }
    } catch {}
  }

  return findServerPackage(destParam, queryParam);
}

export async function upsertPackagesToSupabase(
  packages: HolidayPackage[],
  opts?: { userEdited?: boolean }
): Promise<{ ok: boolean; count: number; error?: string }> {
  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return {
      ok: false,
      count: 0,
      error: 'SUPABASE_SERVICE_ROLE_KEY is missing on server.',
    };
  }

  const rows = packages
    .filter((p) => p && (p.id || p.slug || p.name))
    .map((p) => mapPackageToSupabaseRow(p, { isDeleted: false, userEdited: opts?.userEdited ?? true }));

  const CHUNK_SIZE = 100;
  let upserted = 0;

  for (let i = 0; i < rows.length; i += CHUNK_SIZE) {
    const chunk = rows.slice(i, i + CHUNK_SIZE);
    const { error } = await withTimeout(
      supabase.from('packages').upsert(chunk, { onConflict: 'id' }),
      15000,
      'Supabase package upsert timed out'
    );
    if (error) {
      return { ok: false, count: upserted, error: error.message };
    }
    upserted += chunk.length;
  }

  return { ok: true, count: upserted };
}

export async function softDeletePackageInSupabase(
  id?: string,
  slug?: string
): Promise<{ ok: boolean; error?: string }> {
  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return {
      ok: false,
      error: 'SUPABASE_SERVICE_ROLE_KEY is missing on server.',
    };
  }

  const cleanId = (id || '').trim();
  const cleanSlug = (slug || '').trim().toLowerCase();

  // First try updating existing row(s) in Supabase
  if (cleanId) {
    const { data: existingById } = await supabase
      .from('packages')
      .select('id')
      .eq('id', cleanId)
      .maybeSingle();

    if (existingById) {
      const { error } = await supabase
        .from('packages')
        .update({ is_deleted: true, updated_at: new Date().toISOString() })
        .eq('id', cleanId);
      if (error) return { ok: false, error: error.message };
      return { ok: true };
    }
  }

  if (cleanSlug) {
    const { data: existingBySlug } = await supabase
      .from('packages')
      .select('id')
      .eq('slug', cleanSlug)
      .maybeSingle();

    if (existingBySlug) {
      const { error } = await supabase
        .from('packages')
        .update({ is_deleted: true, updated_at: new Date().toISOString() })
        .eq('id', existingBySlug.id);
      if (error) return { ok: false, error: error.message };
      return { ok: true };
    }
  }

  // If package wasn't seeded in Supabase yet (only in static catalog), tombstone it so merged reads exclude it
  const staticMatch = getStaticMasterPackages().find(
    (p) =>
      (cleanId && p.id.toLowerCase() === cleanId.toLowerCase()) ||
      (cleanSlug && p.slug.toLowerCase() === cleanSlug)
  );

  if (staticMatch) {
    const tombstoneRow = mapPackageToSupabaseRow(staticMatch, {
      isDeleted: true,
      userEdited: true,
    });
    const { error } = await supabase
      .from('packages')
      .upsert(tombstoneRow, { onConflict: 'id' });
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  }

  return { ok: true };
}

// =========================================================================
// SYNCHRONOUS FALLBACKS (for build-time / static SSR when DB unavailable)
// =========================================================================

const getDeletedFilePath = (): string => {
  return path.join(process.cwd(), 'data', 'deleted_packages.json');
};

export function getServerDeletedPackageIds(): string[] {
  if (memoryDeletedIds !== null) return memoryDeletedIds;
  try {
    const p = getDeletedFilePath();
    if (fs.existsSync(p)) {
      const content = fs.readFileSync(p, 'utf-8');
      if (content.trim()) {
        memoryDeletedIds = JSON.parse(content);
        return memoryDeletedIds || [];
      }
    }
  } catch {}
  memoryDeletedIds = [];
  return memoryDeletedIds;
}

export function getServerCustomPackages(): HolidayPackage[] {
  if (memoryPackages !== null) return memoryPackages;
  const staticAll = getStaticMasterPackages();
  const deletedSet = new Set(getServerDeletedPackageIds().map((s) => s.toLowerCase()));
  memoryPackages = staticAll.filter(
    (p) => !deletedSet.has(p.id.toLowerCase()) && !deletedSet.has(p.slug.toLowerCase())
  );
  return memoryPackages;
}

export function getServerIsLegacyDeleted(): boolean {
  return true;
}

export async function setServerLegacyDeleted(_isDeleted: boolean): Promise<void> {
  // No-op in DB-backed architecture
}

export async function saveServerCustomPackages(newPackages: HolidayPackage[]): Promise<void> {
  await upsertPackagesToSupabase(newPackages, { userEdited: true });
  memoryPackages = null;
}

export async function deleteServerCustomPackage(id: string, slug?: string): Promise<void> {
  await softDeletePackageInSupabase(id, slug);
  memoryPackages = null;
}

export function findServerPackage(destinationParam?: string, packageParam?: string): HolidayPackage | null {
  const p1 = decodeURIComponent(destinationParam || '').toLowerCase().trim();
  const p2 = decodeURIComponent(packageParam || '').toLowerCase().trim();
  const customList = getServerCustomPackages();

  if (p2) {
    const stripped = p2.replace(/^pkg-/, '');
    const matched = customList.find(
      (p) =>
        p.slug.toLowerCase() === p2 ||
        p.id.toLowerCase() === p2 ||
        p.slug.toLowerCase().replace(/^pkg-/, '') === stripped ||
        p.id.toLowerCase().replace(/^pkg-/, '') === stripped ||
        (p2.includes('vizag') && (p.slug.toLowerCase().includes('vizag') || p.name.toLowerCase().includes('vizag'))) ||
        (p2.includes('tirupati') && (p.slug.toLowerCase().includes('tirupati') || p.name.toLowerCase().includes('tirupati')))
    );
    return matched || null;
  }

  if (p1) {
    const matched = customList.find(
      (p) =>
        p.destinationSlug.toLowerCase() === p1 ||
        (p.stateSlug && p.stateSlug.toLowerCase() === p1)
    );
    return matched || null;
  }

  return null;
}
