import type { Metadata } from 'next';

function formatCountryName(country: string): string {
  return country
    .toLowerCase()
    .trim()
    .split('-')
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

export async function generateMetadata({ params }: { params: { country: string } }): Promise<Metadata> {
  const c = params.country.toLowerCase().trim();
  const name = formatCountryName(c);
  const title = `${name} Visa Application & Express Assistance 2026 | Trip Customizer`;
  const description = `Apply for ${name} tourist visa online from India with document pre-check, appointment scheduling, and 99.4% approval track record.`;
  const canonical = `https://www.tripcustomizer.com/visa/${c}`;
  return {
    title,
    description,
    keywords: [`${name} visa for Indians`, `${name} tourist visa online`, `${name} e-visa application`, 'Trip Customizer'],
    alternates: {
      canonical,
    },
    openGraph: {
      title,
      description,
      url: canonical,
      images: ['https://www.tripcustomizer.com/destinations/hero-holidays.jpg'],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['https://www.tripcustomizer.com/destinations/hero-holidays.jpg'],
    },
  };
}

export default function VisaCountryLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { country: string };
}) {
  const c = params.country.toLowerCase().trim();
  const name = formatCountryName(c);
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: `${name} Tourist Visa Assistance`,
      serviceType: 'Visa Application Assistance',
      provider: {
        '@type': 'Organization',
        '@id': 'https://www.tripcustomizer.com/#organization',
        name: 'Trip Customizer',
        url: 'https://www.tripcustomizer.com',
      },
      areaServed: 'IN',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.tripcustomizer.com' },
        { '@type': 'ListItem', position: 2, name: 'Visa Services', item: 'https://www.tripcustomizer.com/visa' },
        { '@type': 'ListItem', position: 3, name: `${name} Visa`, item: `https://www.tripcustomizer.com/visa/${c}` },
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
