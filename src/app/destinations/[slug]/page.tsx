import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { permanentRedirect } from 'next/navigation';
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { getCatalogPackagesByDestination } from '@/data/packageCatalog';
import { formatCurrency } from '@/lib/utils';
import { MapPin, Sun, DollarSign, FileCheck, Compass, ArrowRight, ChevronRight } from 'lucide-react';

function formatDestinationTitle(slug: string): string {
  const UPPER_TOKENS = new Set(['uae', 'usa', 'uk', 'nz']);
  return slug
    .split('-')
    .filter(Boolean)
    .map((w) => (UPPER_TOKENS.has(w.toLowerCase()) ? w.toUpperCase() : w.charAt(0).toUpperCase() + w.slice(1)))
    .join(' ');
}

function toAbsImage(img?: string): string {
  const raw = img || '/destinations/hero-holidays.jpg';
  return raw.startsWith('http') ? raw : `https://www.tripcustomizer.com${raw}`;
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const destSlug = params.slug.toLowerCase().trim();
  const packages = getCatalogPackagesByDestination(destSlug);
  if (packages.length === 0) {
    const cleanSlug = destSlug
      .replace(/-tour-packages?$/, '')
      .replace(/-packages?$/, '')
      .replace(/-tour$/, '');
    const cleanName = formatDestinationTitle(cleanSlug);
    return {
      title: `${cleanName} Tour Packages 2026 | Trip Customizer`,
      description: `Book customized ${cleanName} holiday packages with 4-star hotels, flights, and 24x7 expert desk support.`,
      alternates: {
        canonical: `https://www.tripcustomizer.com/holidays/${cleanSlug}`,
      },
    };
  }
  const name = formatDestinationTitle(destSlug);
  const heroUrl = toAbsImage(packages[0]?.heroImage);
  const minPrice = Math.min(...packages.map((p) => p.startingPrice || 14999));
  const title = `${name} Travel Guide 2026 — Places to Visit, Best Time, Visa & Packages`;
  const description = `Complete 2026 travel guide for ${name}. Explore top places, best time to visit, visa rules, and ${packages.length}+ tour packages starting @ ₹${minPrice.toLocaleString('en-IN')}.`;
  const canonicalUrl = `https://www.tripcustomizer.com/destinations/${destSlug}`;

  return {
    title,
    description,
    keywords: [`${name} travel guide`, `${name} best time to visit`, `places to visit in ${name}`, `${name} tour packages`, 'Trip Customizer'],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: 'Trip Customizer',
      type: 'website',
      images: [{ url: heroUrl, width: 1200, height: 630, alt: `${name} Travel Guide` }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [heroUrl],
    },
  };
}

export default function DestinationMasterSeoPage({ params }: { params: { slug: string } }) {
  const destSlug = params.slug.toLowerCase().trim();
  const packages = getCatalogPackagesByDestination(destSlug);
  if (packages.length === 0) {
    const cleanSlug = destSlug
      .replace(/-tour-packages?$/, '')
      .replace(/-packages?$/, '')
      .replace(/-tour$/, '');
    permanentRedirect(`/holidays/${cleanSlug}`);
  }
  const name = formatDestinationTitle(destSlug);
  const topCities = Array.from(new Set(packages.flatMap((p) => p.coveredCities || []).filter(Boolean))).slice(0, 10);
  const topHighlights = Array.from(new Set(packages.flatMap((p) => p.highlights || []).filter(Boolean))).slice(0, 8);
  const isIntl = packages.some((p) => p.isInternational);

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'TouristTrip',
      name: `${name} Travel Guide & Tour Packages`,
      description: `Handcrafted tour itineraries, hotels, visa assistance and holiday planning for ${name}.`,
      image: toAbsImage(packages[0]?.heroImage),
      touristType: ['Family', 'Couples', 'Solo'],
      provider: {
        '@type': 'Organization',
        '@id': 'https://www.tripcustomizer.com/#organization',
        name: 'Trip Customizer',
        url: 'https://www.tripcustomizer.com',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.tripcustomizer.com' },
        { '@type': 'ListItem', position: 2, name: 'Holidays', item: 'https://www.tripcustomizer.com/holidays' },
        { '@type': 'ListItem', position: 3, name: `${name} Travel Guide`, item: `https://www.tripcustomizer.com/destinations/${destSlug}` },
      ],
    },
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-8">
      {/* JSON-LD Script tag */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Container>
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-xs text-slate-500 mb-4">
          <Link href="/" className="hover:text-brand-500">Home</Link>
          <ChevronRight className="w-3 h-3 text-slate-400" />
          <span className="font-semibold text-slate-800">Destinations</span>
          <ChevronRight className="w-3 h-3 text-slate-400" />
          <span className="font-bold text-slate-900">{name}</span>
        </div>

        {/* Hero SEO Header */}
        <div className="bg-gradient-to-r from-brand-900 via-brand-800 to-slate-900 text-white rounded-3xl p-8 mb-8 shadow-xl">
          <span className="text-xs font-bold text-accent-400 uppercase tracking-wider block mb-2">Master Destination Guide</span>
          <h1 className="text-3xl sm:text-5xl font-black">{name} Travel Guide 2026</h1>
          <p className="text-slate-300 text-sm mt-2 max-w-2xl">
            Everything you need to know about visiting {name}: top places to see, ideal travel weather, local currency, visa requirements & tour packages.
          </p>
        </div>

        {/* Dynamic SEO Navigation Tabs */}
        <div className="flex overflow-x-auto gap-2 pb-4 mb-8 text-xs font-bold border-b border-slate-200">
          <Link href={`/destinations/${destSlug}`} className="bg-brand-900 text-white px-4 py-2 rounded-xl">Overview</Link>
          <a href="#places-to-visit" className="bg-white text-slate-700 hover:bg-slate-200 px-4 py-2 rounded-xl">Places to Visit</a>
          <a href="#best-time-to-visit" className="bg-white text-slate-700 hover:bg-slate-200 px-4 py-2 rounded-xl">Best Time to Visit</a>
          <a href="#how-to-reach" className="bg-white text-slate-700 hover:bg-slate-200 px-4 py-2 rounded-xl">How to Reach</a>
        </div>

        {/* Content Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          <div className="lg:col-span-8 space-y-6">
            <Card className="p-6 bg-white border-slate-200 text-xs space-y-4">
              <h2 className="text-base font-bold text-slate-900">About {name}</h2>
              <p className="text-slate-600 leading-relaxed">
                {name} is one of the most vibrant travel destinations in the world, offering a captivating blend of iconic landmarks, cultural heritage, world-class dining, and luxurious resort stays.
              </p>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="p-3 bg-slate-50 rounded-xl">
                  <span className="text-[10px] text-slate-400 font-bold uppercase block">Local Currency</span>
                  <span className="font-bold text-slate-900 text-sm flex items-center space-x-1 mt-0.5">
                    <DollarSign className="w-4 h-4 text-emerald-600" />
                    <span>Currency Available via Forex Desk</span>
                  </span>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl">
                  <span className="text-[10px] text-slate-400 font-bold uppercase block">Visa Status</span>
                  <span className="font-bold text-slate-900 text-sm flex items-center space-x-1 mt-0.5">
                    <FileCheck className="w-4 h-4 text-brand-600" />
                    <span>E-Visa / Express Assistance</span>
                  </span>
                </div>
              </div>
            </Card>

            {/* Structured Guide Sections matching Anchor Tabs */}
            <Card id="places-to-visit" className="p-6 bg-white border-slate-200 text-xs space-y-3">
              <h2 className="text-base font-bold text-slate-900">Top Places &amp; Highlights in {name}</h2>
              {topCities.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {topCities.map((city) => (
                    <Link
                      key={city}
                      href={`/holidays/${city.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-brand-50 text-slate-700 hover:text-brand-700 font-bold"
                    >
                      {city}
                    </Link>
                  ))}
                </div>
              )}
              {topHighlights.length > 0 && (
                <ul className="list-disc pl-5 space-y-1 text-slate-600 font-medium">
                  {topHighlights.map((hl) => (
                    <li key={hl}>{hl}</li>
                  ))}
                </ul>
              )}
            </Card>

            <Card id="best-time-to-visit" className="p-6 bg-white border-slate-200 text-xs space-y-2">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Sun className="w-4 h-4 text-amber-500" />
                <span>Best Time to Visit {name}</span>
              </h2>
              <p className="text-slate-600 leading-relaxed">
                {isIntl
                  ? `${name} offers distinct seasonal highlights throughout the year—book 45–60 days ahead during spring, summer holidays, and festive winter departures for optimal hotel and flight availability.`
                  : `Most travellers visit ${name} between October and April for pleasant sightseeing weather, while summer hill retreats stay crisp from March to June.`}
              </p>
            </Card>

            <Card id="how-to-reach" className="p-6 bg-white border-slate-200 text-xs space-y-2">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Compass className="w-4 h-4 text-brand-600" />
                <span>How to Reach {name}</span>
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Direct and one-stop flight connections operate daily from Delhi, Mumbai, Bengaluru, Hyderabad, Ahmedabad, and Kolkata. Our packages include airport meet-and-greet plus private or seat-in-coach transfers.
              </p>
            </Card>

            {/* Related Packages */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-black text-slate-900">Top Recommended {name} Tour Packages</h3>
                <Link href={`/holidays/${destSlug}`} className="text-xs font-bold text-brand-600 hover:underline flex items-center gap-1">
                  <span>View All {packages.length} Packages</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {packages.slice(0, 12).map((pkg) => (
                  <Card key={pkg.id} hoverable className="p-5 bg-white border-slate-200">
                    <h4 className="font-bold text-slate-900 text-sm mb-1">{pkg.name}</h4>
                    <p className="text-xs text-slate-500 mb-3">{pkg.durationDays}D / {pkg.durationNights}N • {pkg.hotelCategory}</p>
                    <div className="flex justify-between items-center pt-2 border-t border-slate-100">
                      <span className="text-base font-black text-brand-700">{formatCurrency(pkg.startingPrice)}</span>
                      <Link href={`/holidays/${pkg.destinationSlug}/${pkg.slug}`} className="text-xs font-bold text-brand-500 hover:underline">
                        View Package →
                      </Link>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-4">
            <Card className="p-6 bg-white border-slate-200 text-xs space-y-3">
              <h3 className="font-bold text-slate-900">Quick Travel Tips</h3>
              <ul className="space-y-2 text-slate-600 font-medium">
                <li>• Carry foreign exchange currency cards for easy payments.</li>
                <li>• Ensure passport validity is minimum 6 months from travel date.</li>
                <li>• Book flights 45 days in advance for best airfares.</li>
              </ul>
            </Card>
          </div>
        </div>
      </Container>
    </div>
  );
}
