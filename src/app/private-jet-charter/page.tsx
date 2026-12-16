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
        url: 'https://www.tripcustomizer.com/private-jet-charter',
        image: 'https://www.tripcustomizer.com/charters/jet-exterior.jpg',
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
          'On-demand private business jets, turboprops, VIP helicopters for Char Dham & Ayodhya, empty-leg repositioning sectors, luxury jet vacations, and destination wedding charter aircraft coordinated via DGCA-approved NSOP operators.',
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Private Aircraft & Helicopter Charter Services',
          itemListElement: [
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Light, Mid-Size & Heavy Business Jet Charters',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Short-Runway Turboprop Charters (Pilatus PC-12 & King Air B200)',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'VIP & Char Dham Helicopter Charters',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'One-Way Empty-Leg Repositioning Flights',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Destination Wedding & Corporate Group Airliner Charters',
              },
            },
          ],
        },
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
