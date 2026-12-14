import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Book Private Jet & Helicopter Charter Holidays in India | Trip Customizer',
  description:
    'Hire private jets, luxury helicopters, empty leg flights, destination wedding charters & bespoke jet-set holidays in India. Transparent hourly charter rates & 24x7 quote desk.',
  keywords: [
    'private jet charter India',
    'hire private jet India',
    'book private plane',
    'helicopter charter India',
    'private jet cost India',
    'empty leg flights India',
    'wedding private jet India',
    'Char Dham helicopter yatra',
    'luxury private jet holidays',
    'corporate jet hire India',
    'private plane Delhi Mumbai',
    'VIP aircraft charter',
  ],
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
