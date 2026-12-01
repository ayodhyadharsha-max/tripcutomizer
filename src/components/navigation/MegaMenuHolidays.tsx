'use client';

import React from 'react';
import Link from 'next/link';
import { Compass, Sparkles, MapPin, Sun, Heart, Flame, Anchor } from 'lucide-react';

export const INDIA_STATES_MENU = [
  { name: 'Andhra Pradesh', slug: 'andhra-pradesh' },
  { name: 'Arunachal Pradesh', slug: 'arunachal-pradesh' },
  { name: 'Assam', slug: 'assam' },
  { name: 'Bihar', slug: 'bihar' },
  { name: 'Chhattisgarh', slug: 'chhattisgarh' },
  { name: 'Goa', slug: 'goa' },
  { name: 'Gujarat', slug: 'gujarat' },
  { name: 'Haryana', slug: 'haryana' },
  { name: 'Himachal Pradesh', slug: 'himachal-pradesh' },
  { name: 'Jharkhand', slug: 'jharkhand' },
  { name: 'Karnataka', slug: 'karnataka' },
  { name: 'Kerala', slug: 'kerala' },
  { name: 'Madhya Pradesh', slug: 'madhya-pradesh' },
  { name: 'Maharashtra', slug: 'maharashtra' },
  { name: 'Manipur', slug: 'manipur' },
  { name: 'Meghalaya', slug: 'meghalaya' },
  { name: 'Mizoram', slug: 'mizoram' },
  { name: 'Nagaland', slug: 'nagaland' },
  { name: 'Odisha', slug: 'odisha' },
  { name: 'Punjab', slug: 'punjab' },
  { name: 'Rajasthan', slug: 'rajasthan' },
  { name: 'Sikkim', slug: 'sikkim' },
  { name: 'Tamil Nadu', slug: 'tamil-nadu' },
  { name: 'Telangana', slug: 'telangana' },
  { name: 'Tripura', slug: 'tripura' },
  { name: 'Uttar Pradesh', slug: 'uttar-pradesh' },
  { name: 'Uttarakhand', slug: 'uttarakhand' },
  { name: 'West Bengal', slug: 'west-bengal' },
];

export const INDIA_UNION_TERRITORIES_MENU = [
  { name: 'Andaman & Nicobar', slug: 'andaman' },
  { name: 'Chandigarh', slug: 'chandigarh' },
  { name: 'Daman, Diu & Silvassa', slug: 'daman-and-diu' },
  { name: 'Delhi NCR', slug: 'delhi' },
  { name: 'Jammu & Kashmir', slug: 'jammu-and-kashmir' },
  { name: 'Ladakh', slug: 'ladakh' },
  { name: 'Lakshadweep', slug: 'lakshadweep' },
  { name: 'Puducherry', slug: 'puducherry' },
];

export const MegaMenuHolidays: React.FC = () => {
  const internationalDestinations = [
    { name: 'Europe Special', slug: 'europe' },
    { name: 'Dubai & UAE', slug: 'dubai' },
    { name: 'Bali & Indonesia', slug: 'bali' },
    { name: 'Singapore & Malaysia', slug: 'singapore' },
    { name: 'Thailand Getaways', slug: 'thailand' },
    { name: 'Vietnam & Cambodia', slug: 'vietnam' },
    { name: 'Maldives Luxury', slug: 'maldives' },
    { name: 'Japan & South Korea', slug: 'japan' },
    { name: 'Australia & NZ', slug: 'australia' },
    { name: 'South Africa Safari', slug: 'south-africa' },
    { name: 'Switzerland', slug: 'switzerland' },
    { name: 'Turkey & Greece', slug: 'turkey' },
  ];

  const specialThemes = [
    { name: 'Char Dham Yatra', href: '/char-dham', icon: Compass, badge: 'Popular' },
    { name: 'Do Dham Yatra', href: '/holidays/char-dham', icon: MapPin },
    { name: 'International Honeymoon', href: '/honeymoon/international', icon: Heart, badge: 'Romantic' },
    { name: 'India Honeymoon', href: '/honeymoon/india', icon: Heart },
    { name: 'Escorted Group Tours', href: '/holidays?theme=group', icon: Sparkles },
    { name: 'Private Luxury Journeys', href: '/customize-trip', icon: Flame },
    { name: 'Wildlife & Safaris', href: '/holidays/wildlife', icon: Sun },
    { name: 'Luxury Cruises', href: '/cruises', icon: Anchor },
  ];

  return (
    <div
      style={{ width: '960px', maxWidth: '94vw' }}
      className="bg-white border border-slate-200 rounded-2xl shadow-2xl p-5 grid grid-cols-12 gap-5 text-slate-800 z-50 font-sans leading-normal"
    >
      {/* Column 1: International Holidays */}
      <div className="col-span-3 border-r border-slate-100 pr-4">
        <div className="flex items-center space-x-2 text-brand-600 font-bold text-sm mb-3 pb-2 border-b border-slate-100">
          <Compass className="w-4 h-4" />
          <span>International</span>
        </div>
        <ul className="space-y-1 text-xs text-slate-600">
          {internationalDestinations.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/holidays/${item.slug}`}
                prefetch={false}
                className="hover:text-brand-500 hover:translate-x-1 transition-all inline-block font-medium py-0.5"
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-4 pt-2 border-t border-slate-100">
          <Link href="/holidays/international" prefetch={false} className="text-xs font-bold text-brand-500 hover:underline">
            View All International →
          </Link>
        </div>
      </div>

      {/* Column 2: All 28 Indian States & 8 Union Territories */}
      <div className="col-span-6 border-r border-slate-100 pr-4">
        <div className="flex items-center justify-between text-brand-600 font-bold text-sm mb-2.5 pb-2 border-b border-slate-100">
          <div className="flex items-center space-x-2">
            <Sun className="w-4 h-4 text-accent-500" />
            <span>India: All 28 States &amp; 8 Union Territories</span>
          </div>
          <Link href="/holidays/india" prefetch={false} className="text-[11px] font-bold text-brand-500 hover:underline">
            Explore All →
          </Link>
        </div>

        <div className="mb-3">
          <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block mb-1.5">
            28 States
          </span>
          <ul className="grid grid-cols-3 gap-x-3 gap-y-1 text-[11px] text-slate-700">
            {INDIA_STATES_MENU.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/holidays/${item.slug}`}
                  prefetch={false}
                  className="hover:text-brand-600 hover:underline transition-colors block truncate py-0.5 font-medium"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-2.5 border-t border-slate-100">
          <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block mb-1.5">
            8 Union Territories
          </span>
          <ul className="grid grid-cols-2 gap-x-3 gap-y-1 text-[11px] text-slate-700">
            {INDIA_UNION_TERRITORIES_MENU.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/holidays/${item.slug}`}
                  prefetch={false}
                  className="hover:text-brand-600 hover:underline transition-colors block truncate py-0.5 font-semibold text-brand-700"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Column 3: Specials & Themes */}
      <div className="col-span-3">
        <div className="flex items-center space-x-2 text-brand-600 font-bold text-sm mb-3 pb-2 border-b border-slate-100">
          <Sparkles className="w-4 h-4 text-accent-500" />
          <span>Special Themes</span>
        </div>
        <div className="space-y-1.5">
          {specialThemes.map((item) => {
            const IconComponent = item.icon;
            return (
              <Link
                key={item.name}
                href={item.href}
                prefetch={false}
                className="flex items-center justify-between p-1.5 rounded-lg hover:bg-slate-50 transition-colors group"
              >
                <div className="flex items-center space-x-2 text-xs font-semibold text-slate-700 group-hover:text-brand-500">
                  <IconComponent className="w-3.5 h-3.5 text-slate-400 group-hover:text-brand-500 shrink-0" />
                  <span className="truncate">{item.name}</span>
                </div>
                {item.badge && (
                  <span className="text-[9px] bg-accent-100 text-accent-600 font-bold px-1.5 py-0.5 rounded shrink-0">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </div>
        <div className="mt-4 p-3 rounded-xl bg-brand-50 border border-brand-100">
          <p className="text-xs font-bold text-brand-800">Customize Your Trip</p>
          <p className="text-[11px] text-slate-500 mb-2">Build a tailored itinerary with experts</p>
          <Link
            href="/customize-trip"
            className="inline-block bg-brand-500 hover:bg-brand-600 text-white text-xs font-semibold px-3 py-1.5 rounded-lg shadow-sm"
          >
            Build My Trip →
          </Link>
        </div>
      </div>
    </div>
  );
};
