import React from 'react';
import type { Metadata } from 'next';
import { getAllCatalogPackages } from '@/data/packageCatalog';
import { HolidayListingView } from '@/components/holidays/HolidayListingView';
import { toPackageListingSummary } from '@/lib/packageUtils';

export const metadata: Metadata = {
  title: 'Europe Tour Packages 2026: 280+ Swiss, Paris, Italy & UK Customized Tours | Trip Customizer',
  description:
    'Book from 280+ curated Europe tour packages covering Switzerland, Paris, Italy, UK, Spain, Greece, Scandinavia & Eastern Europe with 4-star hotels, Schengen visa & flight options.',
  keywords: [
    'europe tour packages 2026',
    'europe holiday package from india',
    'paris switzerland italy tour package',
    'schengen visa assistance india',
    'europe group tour packages',
    'Trip Customizer Europe',
  ],
  alternates: {
    canonical: 'https://www.tripcustomizer.com/holidays/europe',
  },
  openGraph: {
    title: 'Europe Tour Packages 2026: 280+ Multi-Country Tours | Trip Customizer',
    description:
      'Explore 280+ customized Europe holiday packages across Switzerland, France, Italy, UK, Spain & Scandinavia with Schengen visa guidance and flights.',
    url: 'https://www.tripcustomizer.com/holidays/europe',
    siteName: 'Trip Customizer',
    images: [
      {
        url: 'https://www.tripcustomizer.com/destinations/europe.jpg',
        width: 1200,
        height: 630,
        alt: 'Europe Tour Packages 2026',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Europe Tour Packages 2026 | Trip Customizer',
    description:
      'Explore 280+ customized Europe holiday packages across Switzerland, Paris, Italy & UK with 4-star hotels & Schengen visa support.',
    images: ['https://www.tripcustomizer.com/destinations/europe.jpg'],
  },
};

export default function EuropePage() {
  const matchedPackages = getAllCatalogPackages().filter(
    (p) =>
      p.isInternational &&
      (p.region.toLowerCase().includes('europe') ||
        p.country.toLowerCase().includes('switzerland') ||
        p.country.toLowerCase().includes('france') ||
        p.country.toLowerCase().includes('europe') ||
        p.destinationSlug.toLowerCase().includes('europe') ||
        p.destinationSlug.toLowerCase().includes('switzerland') ||
        p.destinationSlug.toLowerCase().includes('paris'))
  );

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Which countries are covered in the 10 Days Customized Europe Tour Package?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'The 10 Days Europe Tour Package covers France (Paris Eiffel Tower & Seine Cruise), Switzerland (Zurich, Lucerne, Mt. Titlis cable car & Swiss Alps), and Italy (Venice Gondola Ride & Rome Colosseum).',
        },
      },
      {
        '@type': 'Question',
        name: 'Does Trip Customizer assist with Schengen Visa documentation?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes! Trip Customizer provides complete end-to-end Schengen Visa documentation, VFS appointment booking, flight reservations, and cover letter support.',
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <HolidayListingView
        title="Europe Tour Packages 10 Days Customized"
        subtitle="Explore Paris, Swiss Alps, Mt. Titlis, Venice & Rome with 4-star hotel stay, Eurail train passes & Schengen visa guidance."
        defaultDestinationSlug="europe"
        initialPackages={(matchedPackages.length > 0 ? matchedPackages : getAllCatalogPackages().slice(0, 3)).map(toPackageListingSummary)}
      />
    </>
  );
}
