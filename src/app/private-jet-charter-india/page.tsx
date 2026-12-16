import React from 'react';
import type { Metadata } from 'next';
import { CORE_SILO_PAGES } from '@/data/aviationCatalog';
import { CharterLandingTemplate } from '@/components/aviation/CharterLandingTemplate';

const spec = CORE_SILO_PAGES['private-jet-charter-india'];

export const metadata: Metadata = {
  title: spec.title,
  description: spec.metaDescription,
  keywords: spec.keywords,
  alternates: { canonical: `https://www.tripcustomizer.com/${spec.slug}` },
  openGraph: {
    title: spec.title,
    description: spec.metaDescription,
    url: `https://www.tripcustomizer.com/${spec.slug}`,
    images: [{ url: `https://www.tripcustomizer.com${spec.heroImage}`, width: 1344, height: 756 }],
  },
};

export default function PrivateJetCharterIndiaPage() {
  return <CharterLandingTemplate spec={spec} />;
}
