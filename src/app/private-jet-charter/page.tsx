import React from 'react';
import { CharterExperience } from './CharterExperience';
import { CHARTER_FAQS } from './charterData';

export default function PrivateJetCharterPage() {
  const charterSchemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': 'https://www.tripcustomizer.com/private-jet-charter#service',
        name: 'Private Jet & VIP Helicopter Charter Concierge',
        serviceType: 'Private Aviation & Air Charter Brokerage',
        provider: {
          '@type': 'TravelAgency',
          '@id': 'https://www.tripcustomizer.com/#organization',
          name: 'Trip Customizer',
          url: 'https://www.tripcustomizer.com',
          telephone: '+91-7408763401',
        },
        areaServed: ['India', 'United Arab Emirates', 'Europe', 'Maldives'],
        description:
          'On-demand private business jets, VIP helicopters for Char Dham & Ayodhya, empty-leg deals, bespoke luxury jet vacations, and destination wedding charter aircraft arranged via DGCA-approved NSOP operators.',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.tripcustomizer.com' },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Private Jets & Charters',
            item: 'https://www.tripcustomizer.com/private-jet-charter',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: CHARTER_FAQS.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(charterSchemaGraph) }}
      />
      <CharterExperience />
    </>
  );
}
