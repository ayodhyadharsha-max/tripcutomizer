import { MetadataRoute } from 'next';
import { getAllCatalogPackages, getCatalogPackagesByDestination } from '@/data/packageCatalog';
import { getServerCustomPackages, getServerDeletedPackageIds } from '@/lib/serverPackageStore';
import { getAllProgrammaticSlugs } from '@/data/programmaticPackages';
import {
  ALL_ROUTE_SLUGS,
  ALL_FLEET_SLUGS,
  ALL_GUIDE_SLUGS,
  CORE_SILO_PAGES,
} from '@/data/aviationCatalog';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.tripcustomizer.com';
  const currentDate = new Date().toISOString();

  // 1. Static Core & Category Hub Pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/holidays`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.98,
    },
    {
      url: `${baseUrl}/holidays/india`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/holidays/international`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/honeymoon`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/honeymoon/india`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.92,
    },
    {
      url: `${baseUrl}/honeymoon/international`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.92,
    },
    {
      url: `${baseUrl}/customize-trip`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/packages`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/flights`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/hotels`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/visa`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/travel-insurance`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: `${baseUrl}/corporate-travel`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: `${baseUrl}/private-jet-charter`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/mice`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: `${baseUrl}/gift-cards`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/blog/thailand-visa-free-for-indians-tour-packages-itinerary-2026-guide`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/blog/auli-skiing-tour-packages-ropeway-ticket-booking-winter-guide`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/blog/christmas-vacation-packages-india-best-places-to-visit-2026-guide`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/blog/varanasi-dev-deepawali-2026-dates-boat-booking-ganga-aarti-guide`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/blog/dubai-shopping-festival-2026-dates-flight-packages-guide`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/blog/top-10-new-year-2027-travel-packages-india-abroad-guide`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/blog/gulmarg-gondola-ticket-booking-online-kashmir-winter-package-guide`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/blog/sunburn-goa-2026-dates-tickets-christmas-new-year-package-guide`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/blog/rann-utsav-2026-dates-tent-city-package-price-booking-guide`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/blog/pushkar-mela-2026-dates-schedule-luxury-camps-booking-guide`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/blog/top-10-diwali-holiday-destinations-2026`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/blog/top-10-honeymoon-destinations-in-india-under-30k`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/blog/top-10-summer-holiday-destinations-2026`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/blog/top-10-visa-on-arrival-countries-for-indians-2026`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/blog/top-10-international-tour-packages-under-25k-2026`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/blog/top-10-best-winter-destinations-2026`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/blog/top-10-visa-free-countries-for-indians-2026`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.99,
    },
    {
      url: `${baseUrl}/blog/top-10-best-international-honeymoon-packages-2026`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.98,
    },
    {
      url: `${baseUrl}/blog/top-7-spiritual-yatras-in-india-2026`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/blog/top-10-budget-international-trips-under-30k`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/blog/top-10-things-to-do-in-dubai-2026`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.88,
    },
    {
      url: `${baseUrl}/blog/how-to-choose-the-right-forex-card`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/blog/ultimate-guide-to-switzerland-by-train`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.88,
    },
    {
      url: `${baseUrl}/char-dham`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/offers`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/cruises`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/eurail`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/store-locator`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/loyalty`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/careers`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/cancellation-policy`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/refund-policy`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/cookie-policy`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/disclaimer`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ];

  // 2. Destination Landing Pages (Holidays) - Full 91 World Countries + Top Global Cities + India States & Pilgrimages
  const targetIntlKeywords = [
    'singapore', 'malaysia', 'bali', 'indonesia', 'dubai', 'abu-dhabi', 'uae', 'oman', 'qatar', 'saudi-arabia', 'jordan',
    'mauritius', 'maldives', 'seychelles', 'vietnam', 'cambodia', 'laos', 'philippines',
    'thailand', 'phuket', 'krabi', 'bangkok', 'europe', 'switzerland', 'france', 'paris', 'italy', 'rome', 'venice',
    'united-kingdom', 'london', 'scotland', 'ireland', 'spain', 'portugal', 'germany', 'austria', 'netherlands', 'amsterdam', 'belgium',
    'czech-republic', 'prague', 'hungary', 'poland', 'romania', 'bulgaria', 'croatia', 'slovenia', 'montenegro', 'greece', 'turkey',
    'norway', 'sweden', 'finland', 'denmark', 'iceland', 'russia', 'moscow',
    'australia', 'sydney', 'melbourne', 'new-zealand', 'auckland', 'queenstown', 'fiji', 'antarctica',
    'usa', 'new-york', 'canada', 'toronto', 'banff', 'mexico', 'costa-rica', 'cuba', 'bahamas',
    'brazil', 'peru', 'argentina', 'chile',
    'japan', 'tokyo', 'south-korea', 'seoul', 'china', 'hong-kong', 'macau', 'taiwan',
    'egypt', 'south-africa', 'kenya', 'tanzania', 'morocco', 'namibia', 'botswana', 'madagascar', 'tunisia', 'ethiopia',
    'azerbaijan', 'baku', 'georgia', 'armenia', 'kazakhstan', 'uzbekistan', 'kyrgyzstan', 'mongolia', 'tajikistan',
    'bhutan', 'nepal', 'sri-lanka',
  ];

  const targetSpiritualKeywords = [
    'ayodhya', 'varanasi', 'kedarnath', 'char-dham', 'badrinath',
    'puri', 'rameshwaram', 'tirupati', 'shirdi',
    'haridwar', 'rishikesh', 'prayagraj', 'ujjain', 'pushkar',
    'somnath', 'dwarka', 'mathura-vrindavan', 'dwarka-somnath', 'vaishno-devi', 'amritsar', 'amarnath',
    'kerala', 'kashmir', 'jammu-and-kashmir', 'himachal', 'himachal-pradesh', 'rajasthan', 'andaman', 'ladakh', 'goa', 'uttarakhand', 'sikkim',
    'gujarat', 'maharashtra', 'karnataka', 'tamil-nadu', 'meghalaya', 'assam', 'madhya-pradesh', 'odisha', 'west-bengal', 'uttar-pradesh', 'punjab',
    'manali', 'shimla', 'auli', 'nainital', 'mussoorie', 'udaipur', 'jaipur', 'jaisalmer', 'munnar', 'coorg', 'kutch', 'darjeeling', 'leh',
  ];

  const serverCustom = getServerCustomPackages();
  const deletedIds = new Set(getServerDeletedPackageIds().map((s) => s.toLowerCase().trim()));
  const allCatalog = [...serverCustom, ...getAllCatalogPackages()].filter(
    (p) =>
      !deletedIds.has((p.id || '').toLowerCase().trim()) &&
      !deletedIds.has((p.slug || '').toLowerCase().trim())
  );
  const catalogDestSlugs = allCatalog.map((p) => p.destinationSlug);
  const catalogStateSlugs = allCatalog.flatMap((p) => p.coveredStateSlugs || []).filter((s) => !['europe', 'balkans', 'bosnia'].includes(s));
  const destinationSlugs = Array.from(new Set([...targetIntlKeywords, ...targetSpiritualKeywords, ...catalogDestSlugs, ...catalogStateSlugs]));

  const holidayDestinationPages: MetadataRoute.Sitemap = destinationSlugs.map((slug) => ({
    url: `${baseUrl}/holidays/${slug}`,
    lastModified: currentDate,
    changeFrequency: 'daily',
    priority: 0.9,
  }));

  // 3. Honeymoon Destination Landing Pages - Verified 200 OK
  const honeymoonSlugs = [
    'maldives', 'bali', 'paris', 'switzerland', 'france', 'turkey',
    'mauritius', 'seychelles', 'fiji', 'dubai', 'thailand', 'vietnam',
    'australia', 'new-zealand', 'japan', 'costa-rica', 'croatia', 'morocco',
    'kerala', 'kashmir', 'andaman', 'manali', 'goa', 'udaipur', 'coorg', 'munnar',
    'himachal', 'uttarakhand', 'rajasthan', 'ladakh', 'sikkim', 'sri-lanka', 'europe',
  ];

  const honeymoonDestinationPages: MetadataRoute.Sitemap = honeymoonSlugs.map((slug) => ({
    url: `${baseUrl}/honeymoon/${slug}`,
    lastModified: currentDate,
    changeFrequency: 'daily',
    priority: 0.88,
  }));

  // 4. Visa Assistance Country Pages (/visa/[country])
  const visaCountrySlugs = [
    'dubai', 'uae', 'singapore', 'thailand', 'vietnam', 'indonesia', 'malaysia',
    'schengen', 'switzerland', 'france', 'italy', 'germany', 'spain', 'united-kingdom',
    'usa', 'canada', 'australia', 'new-zealand', 'japan', 'south-korea', 'china', 'taiwan',
    'russia', 'turkey', 'egypt', 'jordan', 'oman', 'qatar', 'saudi-arabia',
    'south-africa', 'kenya', 'tanzania', 'morocco', 'azerbaijan', 'georgia', 'armenia',
    'sri-lanka', 'mauritius', 'maldives', 'seychelles', 'brazil', 'peru', 'mexico',
  ];

  const visaPages: MetadataRoute.Sitemap = visaCountrySlugs.map((slug) => ({
    url: `${baseUrl}/visa/${slug}`,
    lastModified: currentDate,
    changeFrequency: 'weekly',
    priority: 0.78,
  }));

  // 5. Package Detail Pages (All Verified Packages in Catalog with Strict Deduplication & Non-Deleted)
  const seenUrls = new Set<string>();
  const packagePages: MetadataRoute.Sitemap = [];

  for (const pkg of allCatalog) {
    const url = `${baseUrl}/holidays/${pkg.destinationSlug}/${pkg.slug}`;
    if (!seenUrls.has(url)) {
      seenUrls.add(url);
      packagePages.push({
        url,
        lastModified: pkg.updated_at ? new Date(pkg.updated_at).toISOString() : currentDate,
        changeFrequency: 'weekly',
        priority: 0.85,
      });
    }
  }

  // 6. Programmatic SEO Landing Pages (/packages/[slug])
  const programmaticPackagePages: MetadataRoute.Sitemap = getAllProgrammaticSlugs().map((slug) => ({
    url: `${baseUrl}/packages/${slug}`,
    lastModified: currentDate,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  // 7. Master Destination Travel Guides (/destinations/[slug]) - Verified 200 OK guides only
  const guideSlugs = Array.from(new Set(catalogDestSlugs)).filter(
    (slug) => getCatalogPackagesByDestination(slug).length > 0
  );
  const destinationGuidePages: MetadataRoute.Sitemap = guideSlugs.map((slug) => ({
    url: `${baseUrl}/destinations/${slug}`,
    lastModified: currentDate,
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  // 8. Private Aviation Core, Niche, Routes (33), Fleet (12) & Guides (6)
  const aviationSiloPages: MetadataRoute.Sitemap = [
    ...Object.keys(CORE_SILO_PAGES).map((slug) => ({
      url: `${baseUrl}/${slug}`,
      lastModified: currentDate,
      changeFrequency: 'daily' as const,
      priority: 0.92,
    })),
    {
      url: `${baseUrl}/private-jet-cost-calculator`,
      lastModified: currentDate,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    ...ALL_ROUTE_SLUGS.map((slug) => ({
      url: `${baseUrl}/routes/${slug}`,
      lastModified: currentDate,
      changeFrequency: 'weekly' as const,
      priority: 0.88,
    })),
    ...ALL_FLEET_SLUGS.map((slug) => ({
      url: `${baseUrl}/fleet/${slug}`,
      lastModified: currentDate,
      changeFrequency: 'monthly' as const,
      priority: 0.85,
    })),
    ...ALL_GUIDE_SLUGS.map((slug) => ({
      url: `${baseUrl}/guides/${slug}`,
      lastModified: currentDate,
      changeFrequency: 'monthly' as const,
      priority: 0.86,
    })),
  ];

  return [
    ...staticPages,
    ...aviationSiloPages,
    ...holidayDestinationPages,
    ...destinationGuidePages,
    ...honeymoonDestinationPages,
    ...visaPages,
    ...packagePages,
    ...programmaticPackagePages,
  ];
}
