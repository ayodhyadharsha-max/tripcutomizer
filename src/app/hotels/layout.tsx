import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Hotel Booking 2026: 4-Star Resorts & Luxury Stays | Trip Customizer',
  description: 'Book verified 4-star hotels, luxury resorts, pool villas, and heritage homestays across 90+ countries with best price guarantee.',
  alternates: {
    canonical: 'https://www.tripcustomizer.com/hotels',
  },
  openGraph: {
    title: 'Hotel Booking 2026 | Trip Customizer',
    description: 'Book verified 4-star hotels and luxury resorts worldwide.',
    url: 'https://www.tripcustomizer.com/hotels',
    siteName: 'Trip Customizer',
    images: [{ url: 'https://www.tripcustomizer.com/destinations/hero-holidays.jpg', width: 1200, height: 630, alt: 'Trip Customizer Luxury Hotels & Resorts' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hotel Booking 2026 | Trip Customizer',
    description: 'Book verified 4-star hotels and luxury resorts across 90+ destinations.',
    images: ['https://www.tripcustomizer.com/destinations/hero-holidays.jpg'],
  },
};

export default function HotelsLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Trip Customizer 4-Star & 5-Star Hotel Booking',
      serviceType: 'Hotel Reservation',
      provider: {
        '@type': 'Organization',
        '@id': 'https://www.tripcustomizer.com/#organization',
        name: 'Trip Customizer',
        url: 'https://www.tripcustomizer.com',
      },
      areaServed: 'Worldwide',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.tripcustomizer.com' },
        { '@type': 'ListItem', position: 2, name: 'Hotels', item: 'https://www.tripcustomizer.com/hotels' },
      ],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
