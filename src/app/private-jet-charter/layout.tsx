import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Private Jet & Helicopter Charter India | Trip Customizer',
  description:
    'Hire private jets, VIP helicopters, empty-leg flights & wedding charters across India. Bespoke quotes via DGCA-approved NSOP operators. Enquire 24x7.',
  keywords: [
    'private jet charter India',
    'hire private jet India',
    'helicopter charter India',
    'empty leg flights India',
    'wedding private jet India',
    'Char Dham helicopter yatra',
    'luxury private jet holidays',
    'corporate jet hire India',
    'private plane Delhi Mumbai',
    'VIP aircraft charter India',
  ],
  alternates: {
    canonical: 'https://www.tripcustomizer.com/private-jet-charter',
  },
  openGraph: {
    title: 'Private Jet & Helicopter Charter India | Trip Customizer',
    description:
      'On-demand business jets, turboprops, empty-leg sectors & VIP helicopters across India, Dubai & global routes. Enquire 24x7.',
    url: 'https://www.tripcustomizer.com/private-jet-charter',
    siteName: 'Trip Customizer',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: 'https://www.tripcustomizer.com/charters/jet-exterior.jpg',
        width: 1344,
        height: 756,
        alt: 'Trip Customizer Private Jet & VIP Helicopter Charters India',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Private Jet & Helicopter Charter India | Trip Customizer',
    description:
      'Hire business jets, empty-leg flights, VIP Char Dham helicopters & wedding aircraft charters in India. Enquire 24x7.',
    images: ['https://www.tripcustomizer.com/charters/jet-exterior.jpg'],
  },
};

export default function PrivateJetCharterLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
