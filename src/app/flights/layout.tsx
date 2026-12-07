import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Flight Ticket Booking 2026: Domestic & International Cheap Flights | Trip Customizer',
  description: 'Search and book cheap domestic & international flights with zero convenience fee, instant PNR confirmation, and 24x7 customer support.',
  alternates: {
    canonical: 'https://www.tripcustomizer.com/flights',
  },
  openGraph: {
    title: 'Flight Ticket Booking 2026 | Trip Customizer',
    description: 'Book domestic & international flights with instant confirmation.',
    url: 'https://www.tripcustomizer.com/flights',
    siteName: 'Trip Customizer',
    images: [{ url: 'https://www.tripcustomizer.com/destinations/hero-holidays.jpg', width: 1200, height: 630, alt: 'Trip Customizer Flight Booking Desk' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Flight Ticket Booking 2026 | Trip Customizer',
    description: 'Search domestic and international flight deals with 24x7 desk support.',
    images: ['https://www.tripcustomizer.com/destinations/hero-holidays.jpg'],
  },
};

export default function FlightsLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Trip Customizer Domestic & International Flight Booking',
      serviceType: 'Airline Reservation',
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
        { '@type': 'ListItem', position: 2, name: 'Flights', item: 'https://www.tripcustomizer.com/flights' },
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
