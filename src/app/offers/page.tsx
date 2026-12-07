'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { Sparkles, Clock, Tag, ChevronRight, Copy, Check } from 'lucide-react';
import { FESTIVE_OFFERS, OFFER_FILTER_TABS, OfferCategory } from '@/data/offers';

export default function OffersPage() {
  const [activeTab, setActiveTab] = useState<OfferCategory>('all');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const filtered =
    activeTab === 'all'
      ? FESTIVE_OFFERS
      : FESTIVE_OFFERS.filter((o) => o.category === activeTab);

  const handleCopy = async (code: string) => {
    try {
      await navigator.clipboard?.writeText(code);
    } catch {
      // Clipboard may be restricted in non-HTTPS contexts
    }
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://www.tripcustomizer.com',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Christmas & New Year Offers',
        item: 'https://www.tripcustomizer.com/offers',
      },
    ],
  };

  const itemListJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Trip Customizer Christmas, New Year & Holiday Promo Codes',
    numberOfItems: FESTIVE_OFFERS.length,
    itemListElement: FESTIVE_OFFERS.map((off, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: off.title,
      description: `${off.terms} Promo Code: ${off.code} (${off.validity})`,
    })),
  };

  return (
    <div className="bg-slate-50 min-h-screen py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <Container>
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-xs text-slate-500 mb-4">
          <Link href="/" className="hover:text-brand-500">
            Home
          </Link>
          <ChevronRight className="w-3 h-3 text-slate-400" />
          <span className="font-semibold text-slate-800">Offers &amp; Festive Deals</span>
        </div>

        {/* Hero Header */}
        <div className="bg-gradient-to-r from-rose-600 via-brand-800 to-brand-900 text-white rounded-3xl p-7 sm:p-8 mb-8 shadow-xl">
          <div className="flex items-center space-x-2 text-amber-300 font-bold text-xs uppercase tracking-wider mb-2">
            <Sparkles className="w-4 h-4" />
            <span>Christmas 2026 &amp; New Year 2027 Specials</span>
          </div>
          <h1 className="text-2xl sm:text-5xl font-black">
            Handcrafted Holiday &amp; Festive Offers
          </h1>
          <p className="text-slate-200 text-sm mt-2 max-w-2xl">
            Celebrate Christmas and ring in New Year 2027 with instant savings on India getaways, international tours, and flights — no card restrictions.
          </p>
        </div>

        {/* Tabs Filter */}
        <div className="flex overflow-x-auto gap-2 pb-4 mb-4 text-xs font-bold no-scrollbar">
          {OFFER_FILTER_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-xl cursor-pointer shrink-0 transition-colors ${
                activeTab === tab.id
                  ? 'bg-brand-900 text-white shadow'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Offers Track (Horizontal Slider on Phone, Grid on Desktop) */}
        <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory overscroll-x-contain no-scrollbar pb-2">
          {filtered.map((item) => (
            <Card
              key={item.id}
              hoverable
              className="w-[84%] sm:w-[70%] md:w-auto shrink-0 snap-start border-slate-200 bg-white flex flex-col justify-between overflow-hidden"
            >
              <div>
                <Link href={item.href} className="relative h-40 w-full overflow-hidden bg-slate-100 block">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 84vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                  <div
                    className={`absolute top-2.5 left-2.5 text-[10px] font-bold px-2.5 py-0.5 rounded ${item.badgeTone}`}
                  >
                    {item.product}
                  </div>
                </Link>

                <div className="p-4 space-y-3">
                  <Link href={item.href} className="hover:text-brand-600 transition-colors">
                    <h2 className="font-bold text-slate-900 text-sm leading-snug line-clamp-2">
                      {item.title}
                    </h2>
                  </Link>
                  <p className="text-[11px] text-slate-500 line-clamp-2">{item.terms}</p>

                  <div className="p-2.5 bg-slate-50 border border-dashed border-slate-300 rounded-xl flex items-center justify-between">
                    <div className="flex items-center space-x-1 text-xs font-black text-brand-700 tracking-wider">
                      <Tag className="w-3.5 h-3.5" />
                      <span>{item.code}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopy(item.code)}
                      className="text-[11px] font-bold text-slate-600 hover:text-brand-500 flex items-center space-x-1 bg-white px-2.5 py-1 rounded shadow-sm border border-slate-200 cursor-pointer"
                    >
                      {copiedCode === item.code ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-500" />
                          <span className="text-emerald-600">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3 text-slate-400" />
                          <span>Copy Code</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <div className="p-4 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                <span className="flex items-center space-x-1">
                  <Clock className="w-3 h-3" />
                  <span>{item.validity}</span>
                </span>
                <Link href={item.href} className="font-bold text-brand-500 hover:underline">
                  Book Now →
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </div>
  );
}
