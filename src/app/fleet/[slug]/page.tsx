import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { FLEET_SPECS, ALL_FLEET_SLUGS } from '@/data/aviationCatalog';
import { Container } from '@/components/ui/Container';
import { CharterQuoteForm } from '@/components/aviation/CharterQuoteForm';
import { StickyWhatsAppConcierge } from '@/components/aviation/StickyWhatsAppConcierge';
import { CheckCircle2, Plus, Minus, ArrowRight } from 'lucide-react';

export function generateStaticParams() {
  return ALL_FLEET_SLUGS.map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const aircraft = FLEET_SPECS.find((f) => f.slug === params.slug);
  if (!aircraft) return {};
  const url = `https://www.tripcustomizer.com/fleet/${aircraft.slug}`;
  return {
    title: aircraft.title,
    description: aircraft.metaDescription,
    keywords: aircraft.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: aircraft.title,
      description: aircraft.metaDescription,
      url,
      images: [{ url: `https://www.tripcustomizer.com${aircraft.image}`, width: 1344, height: 756 }],
    },
  };
}

export default function FleetDetailPage({ params }: { params: { slug: string } }) {
  const aircraft = FLEET_SPECS.find((f) => f.slug === params.slug);
  if (!aircraft) notFound();

  const url = `https://www.tripcustomizer.com/fleet/${aircraft.slug}`;
  const siblingFleet = FLEET_SPECS.filter((f) => f.slug !== aircraft.slug);

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: `${aircraft.name} Charter India`,
        url,
        image: `https://www.tripcustomizer.com${aircraft.image}`,
        serviceType: `${aircraft.category} Private Charter`,
        provider: {
          '@type': 'TravelAgency',
          '@id': 'https://www.tripcustomizer.com/#organization',
          name: 'Trip Customizer',
          telephone: '+91-7408763401',
        },
        description: aircraft.directAnswer,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.tripcustomizer.com' },
          { '@type': 'ListItem', position: 2, name: 'Fleet', item: 'https://www.tripcustomizer.com/private-jet-charter#fleet-showcase' },
          { '@type': 'ListItem', position: 3, name: aircraft.name, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: aircraft.faqs.map((f) => ({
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

      <section className="bg-slate-950 text-white py-12 sm:py-14">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-5 text-[11px] text-slate-400 flex items-center gap-2">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <Link href="/private-jet-charter#fleet-showcase" className="hover:text-white">Fleet</Link>
            <span>/</span>
            <span className="text-amber-300 font-medium">{aircraft.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-block bg-[#B72447] text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                {aircraft.category}
              </span>
              <h1 className="text-3xl sm:text-4xl font-light tracking-tight leading-tight">
                {aircraft.name} Charter India
              </h1>
              <div className="aeo-direct-answer bg-white/10 border-l-4 border-amber-400 p-4 text-xs sm:text-sm text-slate-100 leading-relaxed">
                {aircraft.directAnswer}
              </div>

              <div className="relative h-[260px] sm:h-[340px] w-full overflow-hidden border border-white/10 bg-slate-900">
                <Image src={aircraft.image} alt={aircraft.name} fill priority className="object-cover" />
              </div>
            </div>

            <div className="lg:col-span-5">
              <CharterQuoteForm contextLabel={`${aircraft.name} Charter`} />
            </div>
          </div>
        </Container>
      </section>

      {/* Specs Table + Highlights */}
      <section className="py-12 border-b border-slate-200">
        <Container className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-light text-slate-900 mb-4">Technical Performance &amp; Charter Specs</h2>
            <div className="border border-slate-200 bg-white overflow-hidden">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <th className="py-3 px-4 bg-[#F6F5F3] font-semibold text-slate-700 w-44">Passenger Seating</th>
                    <td className="py-3 px-4 font-bold text-slate-900">{aircraft.seats}</td>
                  </tr>
                  <tr>
                    <th className="py-3 px-4 bg-[#F6F5F3] font-semibold text-slate-700">Cruise Speed</th>
                    <td className="py-3 px-4 font-bold text-slate-900">{aircraft.cruiseSpeed}</td>
                  </tr>
                  <tr>
                    <th className="py-3 px-4 bg-[#F6F5F3] font-semibold text-slate-700">Maximum Range</th>
                    <td className="py-3 px-4 font-bold text-slate-900">{aircraft.range}</td>
                  </tr>
                  <tr>
                    <th className="py-3 px-4 bg-[#F6F5F3] font-semibold text-slate-700">Cabin Configuration</th>
                    <td className="py-3 px-4 font-bold text-slate-900">{aircraft.cabinHeight}</td>
                  </tr>
                  <tr>
                    <th className="py-3 px-4 bg-[#F6F5F3] font-semibold text-slate-700">Baggage Volume</th>
                    <td className="py-3 px-4 font-bold text-slate-900">{aircraft.baggage}</td>
                  </tr>
                  <tr>
                    <th className="py-3 px-4 bg-[#F6F5F3] font-semibold text-slate-700">Indicative Rate</th>
                    <td className="py-3 px-4 font-extrabold text-[#B72447]">{aircraft.indicativeHourly}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="bg-[#F6F5F3] border border-stone-200 p-6 space-y-3">
              <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider">Key Advantages</h3>
              <ul className="space-y-2.5 text-xs text-slate-700">
                {aircraft.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#B72447] shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white border border-slate-200 p-6 space-y-2">
              <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider">Best Suited Indian &amp; Global Corridors</h3>
              <div className="flex flex-wrap gap-2 pt-1">
                {aircraft.bestRoutes.map((r) => (
                  <span key={r} className="text-[11px] bg-slate-100 text-slate-800 font-semibold px-3 py-1">
                    {r}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* FAQs + Other Fleet */}
      <section className="py-12 bg-slate-50">
        <Container className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="text-2xl font-light text-slate-900">Model FAQs</h2>
            <div className="divide-y divide-slate-200 bg-white border border-slate-200 px-5">
              {aircraft.faqs.map((item) => (
                <details key={item.q} className="group py-4" open>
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

          <div className="lg:col-span-6 bg-white border border-slate-200 p-6 space-y-3">
            <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider">Compare Other Aircraft in Our Fleet</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              {siblingFleet.map((f) => (
                <Link
                  key={f.slug}
                  href={`/fleet/${f.slug}`}
                  className="flex items-center justify-between p-2.5 bg-[#F6F5F3] hover:bg-[#121212] hover:text-white transition-colors font-medium"
                >
                  <span>{f.name}</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <StickyWhatsAppConcierge contextLabel={`${aircraft.name} Charter`} />
    </main>
  );
}
