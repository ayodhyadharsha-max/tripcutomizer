import { HolidayPackage } from '@/data/packagesData';

export interface PackageTierConfig {
  baselineTier: 'standard' | 'deluxe' | 'luxury';
  allowedTiers: ('standard' | 'deluxe' | 'luxury')[];
  cardBadgeLabel: string;
  cardTwinSharingLabel: string;
  cardOptionsLabel: string;
  cardBadgeClass: string;
  tierPrices?: {
    standard?: number;
    deluxe?: number;
    luxury?: number;
  };
  tierHotels?: {
    standard?: string;
    deluxe?: string;
    luxury?: string;
  };
}

// User-specified overrides for specific packages one by one
export const CUSTOM_PACKAGE_TIER_OVERRIDES: Record<string, Partial<PackageTierConfig>> = {
  'andhra-pradesh-vizag-adventure-escape-2n-3d': {
    baselineTier: 'standard',
    allowedTiers: ['standard', 'deluxe', 'luxury'],
    cardBadgeLabel: '3★ Standard',
    cardTwinSharingLabel: '3★ Standard Twin Sharing',
    cardOptionsLabel: '4★ Deluxe & 5★ Luxury Available',
    cardBadgeClass: 'bg-amber-50 text-amber-900 border-amber-200/60',
    tierPrices: {
      standard: 9499,
      deluxe: 12999,
      luxury: 17999,
    },
    tierHotels: {
      standard: 'Hotel Keys Select Vizag / At Home Prakruthi Resorts Araku',
      deluxe: 'Novotel Varun Beach Vizag / Haritha Valley Resort',
      luxury: 'The Gateway Hotel Beach Road Vizag',
    },
  },
  'andhra-pradesh-araku-valley-bliss-1n2d-2d1n-mmt-2': {
    baselineTier: 'standard',
    allowedTiers: ['standard', 'deluxe'],
    cardBadgeLabel: '3★ Standard',
    cardTwinSharingLabel: '3★ Standard Twin Sharing',
    cardOptionsLabel: '4★ Deluxe Upgrade Available',
    cardBadgeClass: 'bg-amber-50 text-amber-900 border-amber-200/60',
    tierPrices: {
      standard: 7999,
      deluxe: 10999,
    },
    tierHotels: {
      standard: 'Araku Valley Nature Resort',
      deluxe: 'Araku Valley Luxury Hill Resort',
    },
  },
  'andhra-pradesh-exciting-hyderabad-with-ramoji-film-city-3n4d-4d3n-mmt-3': {
    baselineTier: 'standard',
    allowedTiers: ['standard', 'deluxe', 'luxury'],
    cardBadgeLabel: '3★ Standard',
    cardTwinSharingLabel: '3★ Standard Twin Sharing',
    cardOptionsLabel: '4★ Deluxe & 5★ Luxury Available',
    cardBadgeClass: 'bg-amber-50 text-amber-900 border-amber-200/60',
    tierHotels: {
      standard: 'The Cent Hotel Hyderabad',
      deluxe: 'Grand Continent Premier Banjara Hills',
      luxury: 'Courtyard by Marriott Hyderabad',
    },
  },
  'andhra-pradesh-hyderabad-cityscape-escape-4n5d-5d4n-mmt-1': {
    baselineTier: 'standard',
    allowedTiers: ['standard', 'deluxe', 'luxury'],
    cardBadgeLabel: '3★ Standard',
    cardTwinSharingLabel: '3★ Standard Twin Sharing',
    cardOptionsLabel: '4★ Deluxe & 5★ Luxury Available',
    cardBadgeClass: 'bg-amber-50 text-amber-900 border-amber-200/60',
    tierHotels: {
      standard: 'The Cent Hotel Hyderabad',
      deluxe: 'Grand Continent Premier Banjara Hills',
      luxury: 'Courtyard by Marriott Hyderabad',
    },
  },
  'andhra-pradesh-hyderabad-getaway-weekend-special-2n3d-3d2n-mmt-4': {
    baselineTier: 'standard',
    allowedTiers: ['standard', 'deluxe', 'luxury'],
    cardBadgeLabel: '3★ Standard',
    cardTwinSharingLabel: '3★ Standard Twin Sharing',
    cardOptionsLabel: '4★ Deluxe & 5★ Luxury Available',
    cardBadgeClass: 'bg-amber-50 text-amber-900 border-amber-200/60',
    tierHotels: {
      standard: 'The Cent Hotel Hyderabad',
      deluxe: 'Grand Continent Premier Banjara Hills',
      luxury: 'Courtyard by Marriott Hyderabad',
    },
  },
  'andhra-pradesh-hyderabad-with-srisailam-temple-visit-3n4d-4d3n-mmt-1': {
    baselineTier: 'standard',
    allowedTiers: ['standard', 'deluxe', 'luxury'],
    cardBadgeLabel: '3★ Standard',
    cardTwinSharingLabel: '3★ Standard Twin Sharing',
    cardOptionsLabel: '4★ Deluxe & 5★ Luxury Available',
    cardBadgeClass: 'bg-amber-50 text-amber-900 border-amber-200/60',
    tierHotels: {
      standard: 'The Cent Hotel Hyderabad',
      deluxe: 'Grand Continent Premier Banjara Hills',
      luxury: 'Courtyard by Marriott Hyderabad',
    },
  },
  'andhra-pradesh-premium-hyderabad-getaway-3n4d-4d3n-mmt-5': {
    baselineTier: 'luxury',
    allowedTiers: ['standard', 'deluxe', 'luxury'],
    cardBadgeLabel: '5★ Luxury',
    cardTwinSharingLabel: '5★ Luxury Twin Sharing',
    cardOptionsLabel: '3★ Standard & 4★ Deluxe Available',
    cardBadgeClass: 'bg-amber-100 text-amber-950 border-amber-300',
    tierHotels: {
      standard: 'The Cent Hotel Hyderabad',
      deluxe: 'Grand Continent Premier Banjara Hills',
      luxury: 'Courtyard by Marriott Hyderabad',
    },
  },
  'andhra-pradesh-sacred-tirupati-mahabalipuram-chennai-trip-4n5d-5d4n-mmt-2': {
    baselineTier: 'standard',
    allowedTiers: ['standard', 'deluxe', 'luxury'],
    cardBadgeLabel: '3★ Standard',
    cardTwinSharingLabel: '3★ Standard Twin Sharing',
    cardOptionsLabel: '4★ Deluxe & 5★ Luxury Available on Request',
    cardBadgeClass: 'bg-amber-50 text-amber-900 border-amber-200/60',
    tierPrices: {
      standard: 14999,
      deluxe: 18999,
      luxury: 25999,
    },
    tierHotels: {
      standard: 'Hotel MountView Comforts (Tirupati)',
      deluxe: 'Fortune Select Grand Ridge (Tirupati)',
      luxury: 'Minerva Grand Tirupati / Taj Tirupati',
    },
  },
  'andhra-pradesh-soulful-tirupati-pilgrimage-3n4d-4d3n-mmt-2': {
    baselineTier: 'standard',
    allowedTiers: ['standard', 'deluxe', 'luxury'],
    cardBadgeLabel: '3★ Standard',
    cardTwinSharingLabel: '3★ Standard Twin Sharing',
    cardOptionsLabel: '4★ Deluxe & 5★ Luxury Available on Request',
    cardBadgeClass: 'bg-amber-50 text-amber-900 border-amber-200/60',
    tierPrices: {
      standard: 14999,
      deluxe: 18999,
      luxury: 25999,
    },
    tierHotels: {
      standard: 'Hotel MountView Comforts (Tirupati)',
      deluxe: 'Fortune Select Grand Ridge (Tirupati)',
      luxury: 'Minerva Grand Tirupati / Taj Tirupati',
    },
  },
};

export function getPackageAllowedTiers(
  pkgOrSlug?: any
): ('standard' | 'deluxe' | 'luxury')[] {
  if (!pkgOrSlug) return ['standard', 'deluxe', 'luxury'];
  const slug = typeof pkgOrSlug === 'string' ? pkgOrSlug : (pkgOrSlug.slug || pkgOrSlug.id || '');
  const cleanSlug = slug.toLowerCase().trim();
  if (CUSTOM_PACKAGE_TIER_OVERRIDES[cleanSlug]?.allowedTiers) {
    return CUSTOM_PACKAGE_TIER_OVERRIDES[cleanSlug]!.allowedTiers!;
  }
  return ['standard', 'deluxe', 'luxury'];
}

export function getPackageTierPrices(
  pkgOrSlug?: any
): { standard?: number; deluxe?: number; luxury?: number } | undefined {
  if (!pkgOrSlug) return undefined;
  if (typeof pkgOrSlug === 'object' && pkgOrSlug.user_edited) return undefined;
  const slug = typeof pkgOrSlug === 'string' ? pkgOrSlug : (pkgOrSlug.slug || pkgOrSlug.id || '');
  const cleanSlug = slug.toLowerCase().trim();
  return CUSTOM_PACKAGE_TIER_OVERRIDES[cleanSlug]?.tierPrices;
}

export function getPackageTierHotels(
  pkgOrSlug?: any
): { standard?: string; deluxe?: string; luxury?: string } | undefined {
  if (!pkgOrSlug) return undefined;
  if (typeof pkgOrSlug === 'object' && pkgOrSlug.user_edited) return undefined;
  const slug = typeof pkgOrSlug === 'string' ? pkgOrSlug : (pkgOrSlug.slug || pkgOrSlug.id || '');
  const cleanSlug = slug.toLowerCase().trim();
  return CUSTOM_PACKAGE_TIER_OVERRIDES[cleanSlug]?.tierHotels;
}

export function getPackageBaselineTier(
  hotelCategory?: string,
  pkgName?: string,
  pkgSlug?: string
): 'standard' | 'deluxe' | 'luxury' {
  const cat = (hotelCategory || '').toLowerCase();
  const name = (pkgName || '').toLowerCase();

  // 1. Direct hotelCategory check
  if (cat.includes('luxury') || cat.includes('5 star') || cat.includes('5★') || cat.includes('5-star')) {
    return 'luxury';
  }
  if (cat.includes('deluxe') || cat.includes('4 star') || cat.includes('4★') || cat.includes('4-star')) {
    return 'deluxe';
  }
  if (cat.includes('standard') || cat.includes('3 star') || cat.includes('3★') || cat.includes('3-star')) {
    return 'standard';
  }

  // 2. Package name check
  if (name.includes('luxury') || name.includes('5 star') || name.includes('5★')) {
    return 'luxury';
  }
  if (name.includes('deluxe') || name.includes('4 star') || name.includes('4★')) {
    return 'deluxe';
  }

  // 3. Fallback to slug override
  const cleanSlug = (pkgSlug || '').toLowerCase().trim();
  if (cleanSlug && CUSTOM_PACKAGE_TIER_OVERRIDES[cleanSlug]?.baselineTier) {
    return CUSTOM_PACKAGE_TIER_OVERRIDES[cleanSlug]!.baselineTier!;
  }
  return 'standard';
}

export function isPremiumPackage(
  pkgOrCategory?: { id?: string; name?: string; slug?: string; hotelCategory?: string; theme?: string } | string
): boolean {
  if (!pkgOrCategory) return false;
  const slug = typeof pkgOrCategory === 'string' ? pkgOrCategory : (pkgOrCategory.slug || pkgOrCategory.id || '');
  const cleanSlug = slug.toLowerCase().trim();
  if (CUSTOM_PACKAGE_TIER_OVERRIDES[cleanSlug]) {
    const allowed = CUSTOM_PACKAGE_TIER_OVERRIDES[cleanSlug]?.allowedTiers;
    return Boolean(allowed && !allowed.includes('standard'));
  }
  return false;
}

// Get dynamic UI labels and badge styling for listing cards
// Derives labels dynamically from package baseline tier
export function getPackageHotelBadgeInfo(
  hotelCategory?: string,
  pkgName?: string,
  pkgSlug?: string
) {
  const tier = getPackageBaselineTier(hotelCategory, pkgName, pkgSlug);
  const cleanSlug = (pkgSlug || '').toLowerCase().trim();
  const override = cleanSlug ? CUSTOM_PACKAGE_TIER_OVERRIDES[cleanSlug] : undefined;

  if (override && override.cardBadgeLabel) {
    return {
      tier,
      badgeLabel: override.cardBadgeLabel,
      twinSharingLabel: override.cardTwinSharingLabel || (tier === 'luxury' ? '5★ Luxury Twin Sharing' : tier === 'deluxe' ? '4★ Deluxe Twin Sharing' : '3★ Standard Twin Sharing'),
      optionsLabel: override.cardOptionsLabel || 'Upgradable to 4★ / 5★',
      badgeClass: override.cardBadgeClass || 'bg-amber-50 text-amber-900 border-amber-200/60',
    };
  }

  if (tier === 'luxury') {
    return {
      tier: 'luxury' as const,
      badgeLabel: '5★ Luxury',
      twinSharingLabel: '5★ Luxury Twin Sharing',
      optionsLabel: '3★ Standard & 4★ Deluxe Available',
      badgeClass: 'bg-amber-100 text-amber-950 border-amber-300',
    };
  }

  if (tier === 'deluxe') {
    return {
      tier: 'deluxe' as const,
      badgeLabel: '4★ Deluxe',
      twinSharingLabel: '4★ Deluxe Twin Sharing',
      optionsLabel: '3★ Standard & 5★ Luxury Available',
      badgeClass: 'bg-blue-50 text-blue-900 border-blue-200/60',
    };
  }

  // Default for standard
  return {
    tier: 'standard' as const,
    badgeLabel: '3★ Standard',
    twinSharingLabel: '3★ Standard Twin Sharing',
    optionsLabel: 'Upgradable to 4★ / 5★',
    badgeClass: 'bg-amber-50 text-amber-900 border-amber-200/60',
  };
}

const STATE_NAME_TO_SLUG: Record<string, string> = {
  'andhra pradesh': 'andhra-pradesh',
  'arunachal pradesh': 'arunachal-pradesh',
  'assam': 'assam',
  'bihar': 'bihar',
  'chhattisgarh': 'chhattisgarh',
  'goa': 'goa',
  'gujarat': 'gujarat',
  'haryana': 'haryana',
  'himachal pradesh': 'himachal-pradesh',
  'jharkhand': 'jharkhand',
  'karnataka': 'karnataka',
  'kerala': 'kerala',
  'madhya pradesh': 'madhya-pradesh',
  'maharashtra': 'maharashtra',
  'manipur': 'manipur',
  'meghalaya': 'meghalaya',
  'mizoram': 'mizoram',
  'nagaland': 'nagaland',
  'odisha': 'odisha',
  'punjab': 'punjab',
  'rajasthan': 'rajasthan',
  'sikkim': 'sikkim',
  'tamil nadu': 'tamil-nadu',
  'telangana': 'telangana',
  'tripura': 'tripura',
  'uttar pradesh': 'uttar-pradesh',
  'uttarakhand': 'uttarakhand',
  'west bengal': 'west-bengal',
  'andaman and nicobar islands': 'andaman',
  'chandigarh': 'chandigarh',
  'dadra and nagar haveli and daman and diu': 'daman-and-diu',
  'daman and diu': 'daman-and-diu',
  'delhi': 'delhi',
  'jammu and kashmir': 'jammu-and-kashmir',
  'ladakh': 'ladakh',
  'lakshadweep': 'lakshadweep',
  'puducherry': 'puducherry',
};

const NON_COUNTRY_REGION_TAGS = new Set(['europe', 'balkans']);

export function toStateSlug(stateName: string): string {
  const clean = stateName.trim().toLowerCase();
  if (STATE_NAME_TO_SLUG[clean]) return STATE_NAME_TO_SLUG[clean];
  if (clean === 'united kingdom' || clean === 'uk') return 'united-kingdom';
  if (clean === 'united arab emirates' || clean === 'uae') return 'uae';
  if (clean === 'united states' || clean === 'usa') return 'usa';
  return clean.replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

/**
 * Returns normalized covered Indian States / UTs OR World Countries for a package, formatted cleanly for UI & Admin.
 */
export function getPackageStatesInfo(pkg: HolidayPackage): {
  states: { name: string; slug: string }[];
  statesLabel: string;
  isMultiState: boolean;
  locationLabel: string;
  countries: { name: string; slug: string }[];
  cities: { name: string; slug: string }[];
} {
  const rawNames =
    pkg.coveredStates && pkg.coveredStates.length > 0
      ? pkg.coveredStates
      : pkg.state
        ? pkg.state.split(/\s*[&,]\s*/).filter(Boolean)
        : [];

  const cleanedNames = pkg.isInternational
    ? rawNames.map((s) => s.trim()).filter((s) => s && !NON_COUNTRY_REGION_TAGS.has(s.toLowerCase()))
    : rawNames.map((s) => s.trim()).filter(Boolean);

  const uniqueNames = Array.from(new Set(cleanedNames));
  const states = uniqueNames.map((name) => ({ name, slug: toStateSlug(name) }));
  const statesLabel = uniqueNames.join(' & ');
  const isMultiState = uniqueNames.length > 1;

  const rawCities = pkg.coveredCities && pkg.coveredCities.length > 0 ? pkg.coveredCities : [];
  const cities = Array.from(new Set(rawCities.map((c) => c.trim()).filter(Boolean))).map((name) => ({
    name,
    slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
  }));

  const dest = (pkg.destination || '').trim();
  const country = (pkg.country || 'India').trim();
  const isSameAsDest =
    statesLabel.length > 0 && dest.toLowerCase() === statesLabel.toLowerCase();

  let locationLabel = `${dest}, ${country}`;
  if (statesLabel && !isSameAsDest) {
    locationLabel = `${dest} (${statesLabel}), ${country}`;
  } else if (statesLabel) {
    locationLabel = `${statesLabel}, ${country}`;
  }

  return {
    states,
    statesLabel,
    isMultiState,
    locationLabel,
    countries: pkg.isInternational ? states : [],
    cities,
  };
}

/**
 * Strips heavy detail-only fields (multi-day itinerary text, FAQs, exclusions, full gallery)
 * from HolidayPackage objects before serializing into listing SSR payloads or summary API responses.
 */
export function toPackageListingSummary(pkg: HolidayPackage): HolidayPackage {
  return {
    ...pkg,
    gallery: [],
    highlights: Array.isArray(pkg.highlights) ? pkg.highlights.slice(0, 4) : [],
    inclusions: Array.isArray(pkg.inclusions) ? pkg.inclusions.slice(0, 4) : [],
    exclusions: [],
    itinerary: [],
    faqs: [],
    hotels: Array.isArray(pkg.hotels)
      ? pkg.hotels.slice(0, 3).map((h) => ({
          name: h.name,
          city: h.city,
          rating: h.rating,
          nights: h.nights,
        }))
      : [],
  };
}




