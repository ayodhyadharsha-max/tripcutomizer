import type { Metadata } from 'next';

export async function generateMetadata({ params }: { params: { country: string } }): Promise<Metadata> {
  const c = params.country.toLowerCase().trim();
  const name = c
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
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

export default function VisaCountryLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
