import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { CharterQuoteForm } from './CharterQuoteForm';
import { StickyWhatsAppConcierge } from './StickyWhatsAppConcierge';
import {
  CoreSiloPageSpec,
  CHARTER_ROUTES,
  FLEET_SPECS,
  AVIATION_GUIDES,
} from '@/data/aviationCatalog';
import { Plus, Minus, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface CharterLandingTemplateProps {
  spec: CoreSiloPageSpec;
}

export const CharterLandingTemplate: React.FC<CharterLandingTemplateProps> = ({ spec }) => {
  const canonicalUrl = `https://www.tripcustomizer.com/${spec.slug}`;
  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${canonicalUrl}#service`,
        name: spec.h1,
        url: canonicalUrl,
        image: `https://www.tripcustomizer.com${spec.heroImage}`,
        serviceType: 'Private Passenger & Yatra Air Charter Brokerage',
        provider: {
          '@type': 'TravelAgency',
          '@id': 'https://www.tripcustomizer.com/#organization',
          name: 'Trip Customizer',
          url: 'https://www.tripcustomizer.com',
          telephone: '+91-7408763401',
        },
        areaServed: ['India', 'United Arab Emirates', 'United Kingdom', 'Europe', 'Maldives'],
        description: spec.directAnswer,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.tripcustomizer.com' },
          { '@type': 'ListItem', position: 2, name: 'Private Jet Charter', item: 'https://www.tripcustomizer.com/private-jet-charter' },
          { '@type': 'ListItem', position: 3, name: spec.h1, item: canonicalUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: spec.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };

  const featuredRoutes = CHARTER_ROUTES.slice(0, 6);
  const featuredFleet = FLEET_SPECS.slice(0, 6);

  return (
    <main className="bg-white text-slate-900 min-h-screen pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaGraph) }}
      />

      {/* Hero + Fast 2-Step Quote Funnel */}
      <section className="relative bg-slate-950 text-white py-12 sm:py-16 overflow-hidden">
        <Image
          src={spec.heroImage}
          alt={spec.h1}
          fill
          priority
          className="object-cover object-center opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/80" />

        <Container className="relative z-10">
          <nav aria-label="Breadcrumb" className="mb-5 text-[11px] text-slate-300 flex items-center gap-2">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <Link href="/private-jet-charter" className="hover:text-white">Private Aviation</Link>
            <span>/</span>
            <span className="text-amber-300 font-medium">{spec.h1}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-block bg-[#B72447] text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                {spec.badge}
              </span>
              <h1 className="text-3xl sm:text-5xl font-light tracking-tight leading-tight text-white">
                {spec.h1}
              </h1>

              {/* 45-60 Word GEO / AEO Direct Answer Block */}
              <div className="aeo-direct-answer bg-white/10 backdrop-blur-sm border-l-4 border-amber-400 p-4 sm:p-5 text-xs sm:text-sm text-slate-100 leading-relaxed">
                {spec.directAnswer}
              </div>

              <div className="flex flex-wrap gap-3 text-[11px] text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  DGCA NSOP Operators
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-400" />
                  FBO &amp; GAT Terminal Boarding
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-sky-400" />
                  Passenger, Yatra &amp; Wedding Charters Only
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <CharterQuoteForm contextLabel={spec.h1} />
            </div>
          </div>
        </Container>
      </section>

      {/* Value Pillars */}
      <section className="py-12 border-b border-slate-100">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {spec.highlights.map((item) => (
              <div key={item.title} className="bg-[#F6F5F3] border border-stone-200 p-6 space-y-2">
                <h2 className="font-bold text-slate-900 text-base">{item.title}</h2>
                <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Comparison Table */}
      <section className="py-12 bg-slate-50 border-b border-slate-200">
        <Container>
          <div className="flex items-center gap-4 mb-5">
            <h2 className="text-2xl sm:text-3xl font-light text-slate-900 tracking-tight shrink-0">
              {spec.comparisonHeading}
            </h2>
            <div className="hidden sm:block h-px flex-1 bg-slate-300" />
          </div>

          <div className="overflow-x-auto bg-white border border-slate-200 shadow-xs">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#121212] text-white">
                  {spec.comparisonHeaders.map((hdr) => (
                    <th key={hdr} className="py-3.5 px-4 font-semibold">{hdr}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {spec.comparisonRows.map((row) => (
                  <tr key={row.col1} className="hover:bg-[#F6F5F3]">
                    <td className="py-3.5 px-4 font-bold text-slate-900">{row.col1}</td>
                    <td className="py-3.5 px-4 text-slate-700">{row.col2}</td>
                    <td className="py-3.5 px-4 font-extrabold text-[#B72447] whitespace-nowrap">{row.col3}</td>
                    <td className="py-3.5 px-4 text-slate-600">{row.col4}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      {/* FAQs & Cross-Silo Internal Links */}
      <section className="py-12">
        <Container className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-2xl font-light text-slate-900">Frequently Asked Questions</h2>
            <div className="divide-y divide-slate-200 bg-white border border-slate-200 px-5">
              {spec.faqs.map((item, idx) => (
                <details key={item.q} className="group py-4">
                  <summary className="flex items-center justify-between gap-4 cursor-pointer list-none text-sm font-semibold text-slate-900">
                    <span>{idx + 1}. {item.q}</span>
                    <Plus className="w-4 h-4 text-slate-500 group-open:hidden shrink-0" />
                    <Minus className="w-4 h-4 text-[#B72447] hidden group-open:block shrink-0" />
                  </summary>
                  <p className="text-xs text-slate-600 leading-relaxed pt-3">{item.a}</p>
                </details>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#E5DFD6]/60 border border-stone-200 p-6 space-y-3">
              <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider">
                Top Charter Routes &amp; Estimators
              </h3>
              <ul className="space-y-2 text-xs">
                {featuredRoutes.map((r) => (
                  <li key={r.slug}>
                    <Link
                      href={`/routes/${r.slug}`}
                      className="flex items-center justify-between text-slate-800 hover:text-[#B72447] font-medium py-1"
                    >
                      <span>{r.h1}</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                    </Link>
                  </li>
                ))}
                <li className="pt-2 border-t border-stone-300">
                  <Link
                    href="/private-jet-cost-calculator"
                    className="font-bold text-[#B72447] hover:underline inline-flex items-center gap-1"
                  >
                    Open Interactive Charter Cost Calculator <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </li>
              </ul>
            </div>

            <div className="bg-white border border-slate-200 p-6 space-y-3">
              <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider">
                Fleet Specs &amp; AEO Guides
              </h3>
              <div className="flex flex-wrap gap-2 text-[11px] font-semibold">
                {featuredFleet.map((f) => (
                  <Link
                    key={f.slug}
                    href={`/fleet/${f.slug}`}
                    className="px-2.5 py-1.5 bg-slate-100 hover:bg-[#121212] hover:text-white text-slate-800 transition-colors"
                  >
                    {f.name}
                  </Link>
                ))}
              </div>
              <div className="pt-2 border-t border-slate-100 space-y-1.5 text-xs">
                {AVIATION_GUIDES.slice(0, 3).map((g) => (
                  <Link
                    key={g.slug}
                    href={`/guides/${g.slug}`}
                    className="block text-slate-700 hover:text-[#B72447]"
                  >
                    → {g.h1}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <StickyWhatsAppConcierge contextLabel={spec.h1} />
    </main>
  );
};
