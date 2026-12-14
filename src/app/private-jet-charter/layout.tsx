import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Private Jet & VIP Helicopter Charter India | Trip Customizer',
  description:
    'Book private jet charters, air ambulances, wedding aircraft & Char Dham / Ayodhya VIP helicopters via DGCA-approved NSOP operators. Get aircraft options in 30 mins.',
  alternates: {
    canonical: 'https://www.tripcustomizer.com/private-jet-charter',
  },
  openGraph: {
    title: 'Private Jet & VIP Helicopter Charter India | Trip Customizer',
    description:
      'Tailor-made private jet & helicopter charters across India, Dubai, Europe & Maldives. 24x7 Priority Aviation Desk.',
    url: 'https://www.tripcustomizer.com/private-jet-charter',
    siteName: 'Trip Customizer',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: 'https://www.tripcustomizer.com/destinations/hero-holidays.jpg',
        width: 1200,
        height: 630,
        alt: 'Trip Customizer Private Jet & VIP Helicopter Charters',
      },
    ],
  },
};

export default function PrivateJetCharterLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
