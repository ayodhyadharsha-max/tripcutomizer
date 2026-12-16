import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { HOURLY_BENCHMARKS, AVIATION_GUIDES } from '@/data/aviationCatalog';
import { CharterCostCalculator } from '@/components/aviation/CharterCostCalculator';
import { StickyWhatsAppConcierge } from '@/components/aviation/StickyWhatsAppConcierge';
import { Plus, Minus, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Private Jet Charter Cost Calculator India (2026) | Hourly Rates',
  description:
    'Estimate private jet & helicopter charter prices per hour in India across King Air 350, Citation CJ2, Hawker 850XP, Legacy 650 & Bell 407 (+18% GST).',
  keywords: [
    'private jet cost in india',
    'private jet charter cost calculator india',
    'private jet price per hour in india',
    'how much does a private jet cost in india',
  ],
  alternates: { canonical: 'https://www.tripcustomizer.com/private-jet-cost-calculator' },
  openGraph: {
    title: 'Private Jet Charter Cost Calculator India | Trip Customizer',
    description:
      'Calculate one-way & round-trip flying hours, hourly jet rates, and 18% GST estimates across India & Dubai routes.',
    url: 'https://www.tripcustomizer.com/private-jet-cost-calculator',
    images: [{ url: 'https://www.tripcustomizer.com/charters/jet-exterior.jpg', width: 1344, height: 756 }],
  },
};

const CALC_FAQS = [
  {
    q: 'How much does a private jet cost per hour in India?',
    a: 'Indicative hourly flying rates (+18% GST) range from INR 1.5L–2.5L/hr for Turboprops (King Air 350, PC-12), INR 2.5L–4.0L/hr for Light Jets (Citation CJ2+, Phenom 300E), INR 4.0L–6.5L/hr for Midsize Jets (Learjet 45, Citation XLS+, Hawker 850XP), and INR 7.0L–18.0L+/hr for Heavy Jets (Legacy 650, Challenger 350, Gulfstream G650).',
  },
  {
    q: 'What charges apply outside the aircraft hourly rate?',
    a: 'Beyond flying hours, itemized charter quotes include airport FBO/GAT ground handling charges, empty positioning ferry hours (zero when a jet is locally parked at your departure hub), crew overnight halt on multi-day trips, and 18% Indian GST.',
  },
  {
    q: 'How can I reduce private jet charter costs in India?',
    a: 'Selecting an aircraft already stationed at your origin city eliminates positioning fees; similarly, checking live one-way Empty-Leg ferry flights across Delhi–Agra/Jaipur/Udaipur or Mumbai–Goa can cut single-sector fares by 40%–75%.',
  },
];

export default function PrivateJetCostCalculatorPage() {
  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: 'Private Jet & Helicopter Cost Calculator India',
        url: 'https://www.tripcustomizer.com/private-jet-cost-calculator',
        applicationCategory: 'TravelApplication',
        operatingSystem: 'All',
      },
      {
        '@type': 'FAQPage',
        mainEntity: CALC_FAQS.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };

  return (
    <main className="bg-slate-50 text-slate-900 min-h-screen pb-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaGraph) }} />

      <section className="bg-[#0F131A] text-white py-12">
        <Container className="space-y-4">
          <nav aria-label="Breadcrumb" className="text-[11px] text-slate-400 flex items-center gap-2">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <Link href="/private-jet-charter" className="hover:text-white">Private Jet Charter</Link>
            <span>/</span>
            <span className="text-amber-300 font-medium">Cost Calculator</span>
          </nav>
          <h1 className="text-3xl sm:text-5xl font-light tracking-tight">
            Private Jet &amp; Helicopter Cost Calculator India
          </h1>
          <div className="aeo-direct-answer max-w-3xl bg-white/10 border-l-4 border-amber-400 p-4 text-xs sm:text-sm text-slate-100 leading-relaxed">
            Private jet charters in India start around INR 1.5 Lakh per hour for turboprops (King Air 350, PC-12), INR 2.5L–4.0L/hr for light jets (Citation CJ2+, Phenom 300), INR 4.0L–6.5L/hr for midsize jets (Hawker 850XP, XLS+), and INR 7.0L–18.0L+/hr for heavy international jets (+18% GST). Use our live budget calculator below.
          </div>
        </Container>
      </section>

      <section className="py-10">
        <Container className="space-y-12">
          <CharterCostCalculator />

          {/* Tier 4 Reference Matrix */}
          <div className="bg-white border border-slate-200 p-6 sm:p-8 shadow-xs">
            <h2 className="text-2xl font-light text-slate-900 mb-4">
              2026 Indicative Hourly Private Aviation Matrix (+18% GST)
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-[#121212] text-white">
                    <th className="py-3 px-4 font-semibold">Aircraft Category</th>
                    <th className="py-3 px-4 font-semibold">Representative Fleet</th>
                    <th className="py-3 px-4 font-semibold">Capacity</th>
                    <th className="py-3 px-4 font-semibold">Indicative India Rate (+18% GST)</th>
                    <th className="py-3 px-4 font-semibold">Primary Commercial Use Case</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {HOURLY_BENCHMARKS.map((row) => (
                    <tr key={row.id} className="hover:bg-[#F6F5F3]">
                      <td className="py-3 px-4 font-bold text-slate-900">{row.category}</td>
                      <td className="py-3 px-4 text-slate-700">{row.models}</td>
                      <td className="py-3 px-4 text-slate-700">{row.capacity}</td>
                      <td className="py-3 px-4 font-extrabold text-[#B72447] whitespace-nowrap">{row.rateLabel}</td>
                      <td className="py-3 px-4 text-slate-600">{row.idealFor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Calculator FAQs & Guides */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 bg-white border border-slate-200 p-6 space-y-3">
              <h2 className="text-xl font-bold text-slate-900">Charter Pricing FAQs</h2>
              <div className="divide-y divide-slate-200">
                {CALC_FAQS.map((item) => (
                  <details key={item.q} className="group py-3.5" open>
                    <summary className="flex items-center justify-between gap-4 cursor-pointer list-none text-sm font-semibold text-slate-900">
                      <span>{item.q}</span>
                      <Plus className="w-4 h-4 text-slate-500 group-open:hidden shrink-0" />
                      <Minus className="w-4 h-4 text-[#B72447] hidden group-open:block shrink-0" />
                    </summary>
                    <p className="text-xs text-slate-600 leading-relaxed pt-2.5">{item.a}</p>
                  </details>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-white border border-slate-200 p-6 space-y-3">
              <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider">Essential Aviation Cost Guides</h3>
              <div className="space-y-2.5 text-xs">
                {AVIATION_GUIDES.map((g) => (
                  <Link key={g.slug} href={`/guides/${g.slug}`} className="flex items-center justify-between text-slate-800 hover:text-[#B72447] font-medium">
                    <span>{g.h1}</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <StickyWhatsAppConcierge contextLabel="Private Jet Cost Calculator Quote" />
    </main>
  );
}
