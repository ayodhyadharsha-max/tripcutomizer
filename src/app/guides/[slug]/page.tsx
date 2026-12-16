import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { AVIATION_GUIDES, ALL_GUIDE_SLUGS, CHARTER_ROUTES } from '@/data/aviationCatalog';
import { Container } from '@/components/ui/Container';
import { CharterQuoteForm } from '@/components/aviation/CharterQuoteForm';
import { StickyWhatsAppConcierge } from '@/components/aviation/StickyWhatsAppConcierge';
import { BookOpen, ArrowRight, Plus, Minus } from 'lucide-react';

export function generateStaticParams() {
  return ALL_GUIDE_SLUGS.map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const guide = AVIATION_GUIDES.find((g) => g.slug === params.slug);
  if (!guide) return {};
  const url = `https://www.tripcustomizer.com/guides/${guide.slug}`;
  return {
    title: guide.title,
    description: guide.metaDescription,
    keywords: guide.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: guide.title,
      description: guide.metaDescription,
      url,
      type: 'article',
      images: [{ url: 'https://www.tripcustomizer.com/charters/jet-exterior.jpg', width: 1344, height: 756 }],
    },
  };
}

export default function AviationGuidePage({ params }: { params: { slug: string } }) {
  const guide = AVIATION_GUIDES.find((g) => g.slug === params.slug);
  if (!guide) notFound();

  const url = `https://www.tripcustomizer.com/guides/${guide.slug}`;
  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: guide.h1,
        description: guide.directAnswer,
        author: { '@type': 'Organization', name: 'Trip Customizer Aviation Desk' },
        publisher: { '@id': 'https://www.tripcustomizer.com/#organization' },
        mainEntityOfPage: url,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.tripcustomizer.com' },
          { '@type': 'ListItem', position: 2, name: 'Aviation Guides', item: 'https://www.tripcustomizer.com/private-jet-charter' },
          { '@type': 'ListItem', position: 3, name: guide.h1, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: guide.faqs.map((f) => ({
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

      <section className="bg-[#0F131A] text-white py-12">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-4 text-[11px] text-slate-400 flex items-center gap-2">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <Link href="/private-jet-charter" className="hover:text-white">Private Jets</Link>
            <span>/</span>
            <span className="text-amber-300 font-medium">{guide.h1}</span>
          </nav>

          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-amber-300">
              <BookOpen className="w-3.5 h-3.5" />
              India Aviation AEO Guide • Updated {guide.updatedAt} • {guide.readTime}
            </span>
            <h1 className="text-3xl sm:text-4xl font-light tracking-tight leading-tight">{guide.h1}</h1>
            <div className="aeo-direct-answer bg-white/10 border-l-4 border-amber-400 p-4 sm:p-5 text-xs sm:text-sm text-slate-100 leading-relaxed">
              {guide.directAnswer}
            </div>
          </div>
        </Container>
      </section>

      <section className="py-12">
        <Container className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-8">
            <div className="overflow-x-auto border border-slate-200">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-[#121212] text-white">
                    <th className="py-3 px-4 font-semibold">Factor / Step</th>
                    <th className="py-3 px-4 font-semibold">Specification</th>
                    <th className="py-3 px-4 font-semibold">Practical Note</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {guide.comparisonRows.map((row) => (
                    <tr key={row.factor} className="hover:bg-[#F6F5F3]">
                      <td className="py-3 px-4 font-bold text-slate-900">{row.factor}</td>
                      <td className="py-3 px-4 text-slate-700">{row.detail}</td>
                      <td className="py-3 px-4 text-slate-600">{row.insight}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {guide.sections.map((sec) => (
              <div key={sec.heading} className="space-y-2">
                <h2 className="text-xl font-bold text-slate-900">{sec.heading}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{sec.body}</p>
              </div>
            ))}

            <div className="space-y-3">
              <h2 className="text-xl font-bold text-slate-900">Key Answers</h2>
              <div className="divide-y divide-slate-200 border border-slate-200 px-5">
                {guide.faqs.map((item) => (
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
          </div>

          <div className="lg:col-span-5 space-y-6">
            <CharterQuoteForm contextLabel={guide.h1} />

            <div className="bg-[#F6F5F3] border border-stone-200 p-6 space-y-3 text-xs">
              <h3 className="font-bold text-slate-900 uppercase tracking-wider">More Aviation Guides &amp; Routes</h3>
              {AVIATION_GUIDES.filter((g) => g.slug !== guide.slug).map((g) => (
                <Link key={g.slug} href={`/guides/${g.slug}`} className="flex items-center justify-between text-slate-800 hover:text-[#B72447] font-medium">
                  <span>{g.h1}</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </Link>
              ))}
              <div className="pt-3 border-t border-stone-300 space-y-1.5">
                {CHARTER_ROUTES.slice(0, 4).map((r) => (
                  <Link key={r.slug} href={`/routes/${r.slug}`} className="block text-[#B72447] hover:underline font-semibold">
                    → {r.h1}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <StickyWhatsAppConcierge contextLabel={guide.h1} />
    </main>
  );
}
