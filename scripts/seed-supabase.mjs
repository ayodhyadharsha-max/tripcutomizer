import fs from 'fs';
import path from 'path';
import { createClient } from '@supabase/supabase-js';

function loadEnvLocal() {
  const envPath = path.join(process.cwd(), '.env.local');
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf-8').split('\n');
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx === -1) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    const val = trimmed.slice(eqIdx + 1).trim().replace(/^['"]|['"]$/g, '');
    if (key && !process.env[key]) {
      process.env[key] = val;
    }
  }
}

loadEnvLocal();

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceKey) {
  console.error('❌ Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in environment / .env.local');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});

const rawPath = path.join(process.cwd(), 'src/data/allCustomPackages.json');
const packages = JSON.parse(fs.readFileSync(rawPath, 'utf-8'));

function toRow(pkg) {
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
    user_edited: Boolean(pkg.user_edited),
    is_deleted: false,
  };
}

async function run() {
  console.log(`🚀 Seeding ${packages.length} packages into Supabase...`);
  const CHUNK = 100;
  let total = 0;

  for (let i = 0; i < packages.length; i += CHUNK) {
    const batch = packages.slice(i, i + CHUNK).map(toRow);
    const { error } = await supabase.from('packages').upsert(batch, { onConflict: 'id' });
    if (error) {
      console.error(`❌ Error at batch ${i}-${i + CHUNK}:`, error.message);
      process.exit(1);
    }
    total += batch.length;
    console.log(`  ✅ Upserted ${total}/${packages.length}`);
  }

  console.log('🎉 Done! All packages seeded to Supabase.');
}

run();
