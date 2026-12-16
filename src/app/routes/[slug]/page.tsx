import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CHARTER_ROUTES, FLEET_SPECS, ALL_ROUTE_SLUGS } from '@/data/aviationCatalog';
import { Container } from '@/components/ui/Container';
import { CharterQuoteForm } from '@/components/aviation/CharterQuoteForm';
import { StickyWhatsAppConcierge } from '@/components/aviation/StickyWhatsAppConcierge';
import { Plane, Clock, MapPin, ShieldCheck, ArrowRight, Plus, Minus } from 'lucide-react';

export function generateStaticParams() {
  return ALL_ROUTE_SLUGS.map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const route = CHARTER_ROUTES.find((r) => r.slug === params.slug);
  if (!route) return {};
  const url = `https://www.tripcustomizer.com/routes/${route.slug}`;
  return {
    title: route.title,
    description: route.metaDescription,
    keywords: route.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: route.title,
      description: route.metaDescription,
      url,
      images: [{ url: 'https://www.tripcustomizer.com/charters/jet-exterior.jpg', width: 1344, height: 756 }],
    },
  };
}

export default function RouteCharterPage({ params }: { params: { slug: string } }) {
  const route = CHARTER_ROUTES.find((r) => r.slug === params.slug);
  if (!route) notFound();

  const url = `https://www.tripcustomizer.com/routes/${route.slug}`;
  const siblingRoutes = CHARTER_ROUTES.filter((r) => r.slug !== route.slug && r.tier === route.tier).slice(0, 8);

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: route.h1,
        url,
        serviceType: 'Private Jet Passenger Charter Route',
        provider: {
          '@type': 'TravelAgency',
          '@id': 'https://www.tripcustomizer.com/#organization',
          name: 'Trip Customizer',
          telephone: '+91-7408763401',
        },
        description: route.directAnswer,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.tripcustomizer.com' },
          { '@type': 'ListItem', position: 2, name: 'Private Jet Charter', item: 'https://www.tripcustomizer.com/private-jet-charter' },
          { '@type': 'ListItem', position: 3, name: route.h1, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: route.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };

  return (
    <main className="bg-white text-slate-900 min-h-screen pb-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaGraph) }} />

      {/* Hero + Fast 2-Step Quote */}
      <section className="bg-[#0F131A] text-white py-12 sm:py-14 border-b border-slate-800">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-5 text-[11px] text-slate-400 flex flex-wrap items-center gap-2">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <Link href="/private-jet-charter" className="hover:text-white">Private Aviation</Link>
            <span>/</span>
            <span className="text-amber-300 font-medium">{route.h1}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 bg-[#B72447] text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                <Plane className="w-3.5 h-3.5" />
                <span>{route.tier === 'international' ? 'International UHNI Route' : route.tier === 'hub' ? 'City Charter Base' : 'Domestic Priority Route'}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-light tracking-tight leading-tight">{route.h1}</h1>

              {/* 45-60 Word GEO/AEO Direct Answer */}
              <div className="aeo-direct-answer bg-white/10 border-l-4 border-amber-400 p-4 sm:p-5 text-xs sm:text-sm text-slate-100 leading-relaxed">
                {route.directAnswer}
              </div>

              {/* Flight Time & Terminal Summary Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                <div className="bg-white/5 border border-white/10 p-3.5">
                  <div className="text-[10px] text-slate-400 uppercase font-semibold flex items-center gap-1">
                    <Clock className="w-3 h-3 text-amber-400" /> Flight Time
                  </div>
                  <div className="text-base font-bold text-white mt-1">{route.flightTime}</div>
                  <div className="text-[11px] text-slate-400">{route.distanceKm}</div>
                </div>

                <div className="bg-white/5 border border-white/10 p-3.5">
                  <div className="text-[10px] text-slate-400 uppercase font-semibold flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-emerald-400" /> Recommended Class
                  </div>
                  <div className="text-xs font-bold text-white mt-1">{route.recommendedCategory}</div>
                </div>

                <div className="bg-white/5 border border-white/10 p-3.5">
                  <div className="text-[10px] text-slate-400 uppercase font-semibold flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3 text-sky-400" /> Indicative Range
                  </div>
                  <div className="text-sm font-extrabold text-amber-300 mt-1">{route.indicativeRange}</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <CharterQuoteForm
                defaultOrigin={route.fromCity}
                defaultDestination={route.toCity}
                contextLabel={route.h1}
              />
            </div>
          </div>
        </Container>
      </section>

      {/* FBO / GAT Terminal Details */}
      <section className="py-10 bg-[#F6F5F3] border-b border-stone-200">
        <Container className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-stone-200 p-6 space-y-1.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#B72447]">Departure Terminal (FBO / GAT)</span>
            <h2 className="text-lg font-bold text-slate-900">{route.fromCity}</h2>
            <p className="text-xs text-slate-600 leading-relaxed">{route.fromTerminal}</p>
          </div>
          <div className="bg-white border border-stone-200 p-6 space-y-1.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#B72447]">Arrival Terminal (FBO / GAT)</span>
            <h2 className="text-lg font-bold text-slate-900">{route.toCity}</h2>
            <p className="text-xs text-slate-600 leading-relaxed">{route.toTerminal}</p>
          </div>
        </Container>
      </section>

      {/* Aircraft Options Comparison Table */}
      <section className="py-12">
        <Container>
          <div className="flex items-center gap-4 mb-5">
            <h2 className="text-2xl font-light text-slate-900 shrink-0">
              Aircraft Options &amp; Indicative Benchmarks: {route.fromCity} to {route.toCity}
            </h2>
            <div className="hidden sm:block h-px flex-1 bg-slate-300" />
          </div>

          <div className="overflow-x-auto border border-slate-200 shadow-xs">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#121212] text-white">
                  <th className="py-3.5 px-4 font-semibold">Aircraft Category</th>
                  <th className="py-3.5 px-4 font-semibold">Available Models</th>
                  <th className="py-3.5 px-4 font-semibold">Capacity</th>
                  <th className="py-3.5 px-4 font-semibold">Est. Flight Time</th>
                  <th className="py-3.5 px-4 font-semibold">Indicative INR Price (+18% GST)*</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {route.aircraftOptions.map((opt) => (
                  <tr key={opt.category} className="hover:bg-[#F6F5F3]">
                    <td className="py-3.5 px-4 font-bold text-slate-900">{opt.category}</td>
                    <td className="py-3.5 px-4 text-slate-700">{opt.models}</td>
                    <td className="py-3.5 px-4 text-slate-700">{opt.capacity}</td>
                    <td className="py-3.5 px-4 text-slate-700">{opt.flightTime}</td>
                    <td className="py-3.5 px-4 font-extrabold text-[#B72447] whitespace-nowrap">{opt.indicativePrice}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[11px] text-slate-500 mt-3">
            *Indicative sector estimates exclude empty ferry repositioning (if tail is stationed outside your origin city), airport handling, overnight crew halt &amp; 18% GST. Strictly passenger, corporate, wedding &amp; pilgrimage missions.
          </p>
        </Container>
      </section>

      {/* FAQs + Internal Links */}
      <section className="py-10 bg-slate-50 border-t border-slate-200">
        <Container className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-2xl font-light text-slate-900">Route FAQs</h2>
            <div className="divide-y divide-slate-200 bg-white border border-slate-200 px-5">
              {route.faqs.map((item, idx) => (
                <details key={item.q} className="group py-4" open={idx === 0}>
                  <summary className="flex items-center justify-between gap-4 cursor-pointer list-none text-sm font-semibold text-slate-900">
                    <span>{item.q}</span>
                    <Plus className="w-4 h-4 text-slate-500 group-open:hidden shrink-0" />
                    <Minus className="w-4 h-4 text-[#B72447] hidden group-open:block shrink-0" />
                  </summary>
                  <p className="text-xs text-slate-600 leading-relaxed pt-3">{item.a}</p>
                </details>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white border border-slate-200 p-6 space-y-3">
              <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider">Related Charter Corridors</h3>
              <ul className="space-y-2 text-xs">
                {siblingRoutes.map((r) => (
                  <li key={r.slug}>
                    <Link href={`/routes/${r.slug}`} className="flex items-center justify-between text-slate-700 hover:text-[#B72447] font-medium">
                      <span>{r.h1}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#E5DFD6]/60 border border-stone-200 p-5 flex flex-wrap gap-2 text-[11px] font-semibold">
              {FLEET_SPECS.slice(0, 6).map((f) => (
                <Link key={f.slug} href={`/fleet/${f.slug}`} className="bg-white px-3 py-1.5 hover:bg-[#121212] hover:text-white transition-colors">
                  {f.name}
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <StickyWhatsAppConcierge contextLabel={route.h1} />
    </main>
  );
}
