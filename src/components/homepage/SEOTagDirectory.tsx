'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { Container } from '../ui/Container';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface TagCategory {
  name: string;
  tags: string[];
}

const TAG_CATEGORIES: TagCategory[] = [
  {
    name: 'Trending International Tour Packages',
    tags: [
      'Dubai tour packages',
      'Bali tour packages',
      'Thailand tour packages',
      'Singapore tour packages',
      'Maldives luxury packages',
      'Vietnam tour packages',
      'Europe vacation packages',
      'Switzerland tour packages',
      'Paris tour packages',
      'Mauritius tour packages',
      'Malaysia tour packages',
      'Baku tour packages',
      'Georgia tour packages',
      'Turkey tour packages',
      'Egypt tour packages',
      'Australia tour packages',
      'New Zealand tour packages',
      'Japan tour packages',
      'South Africa tour packages',
      'Greece tour packages',
    ],
  },
  {
    name: 'Most Popular Spiritual Tour Packages',
    tags: [
      'Ayodhya Tour Packages',
      'Varanasi Tour Packages',
      'Kedarnath Tour Packages',
      'Char Dham Tour Packages',
      'Badrinath Tour Packages',
      'Amarnath Tour Packages',
      'Dwarka Somnath Packages',
      'Mathura Vrindavan Packages',
      'Amritsar Tour Packages',
      'Puri Tour Packages',
      'Rameshwaram Tour Packages',
      'Tirupati Tour Packages',
      'Shirdi Tour Packages',
      'Vaishno Devi Tour Packages',
      'Haridwar Rishikesh Tours',
      'Ujjain Tour Packages',
      'Bodhgaya Tour Packages',
      'Prayagraj Tour Packages',
      'Pushkar Ajmer Tours',
      'Spiritual Journey in India',
    ],
  },
  {
    name: 'Trending Destinations in India',
    tags: [
      'Kerala tour packages',
      'Kashmir tour packages',
      'Goa tour packages',
      'Himachal tour packages',
      'Ladakh tour packages',
      'Andaman tour packages',
      'Rajasthan tour packages',
      'North East tour packages',
      'Sikkim Darjeeling packages',
      'Uttarakhand tour packages',
      'Coorg Ooty packages',
      'Manali tour packages',
    ],
  },
  {
    name: 'Trending International Honeymoon Packages',
    tags: [
      'Maldives honeymoon packages',
      'Bali honeymoon packages',
      'Mauritius honeymoon packages',
      'Greece honeymoon packages',
      'Switzerland honeymoon packages',
      'Paris honeymoon packages',
      'Thailand honeymoon packages',
      'Seychelles honeymoon packages',
    ],
  },
  {
    name: 'Trending India Honeymoon Packages',
    tags: [
      'Kerala honeymoon packages',
      'Kashmir honeymoon packages',
      'Manali honeymoon packages',
      'Goa honeymoon packages',
      'Coorg honeymoon packages',
      'Udaipur honeymoon packages',
      'Andaman honeymoon packages',
    ],
  },
  {
    name: 'Trending Travel Themes',
    tags: [
      'Luxury Cruise packages',
      'Escorted Group Tours',
      'Adventure & Trekking',
      'Beach Escapes',
      'Wildlife Safari packages',
      'Heritage & Cultural tours',
      'Self-Drive Holidays',
      'Winter Snow Tours',
    ],
  },
  {
    name: 'Most Popular India Tourism',
    tags: [
      'Gods Own Country Kerala',
      'Paradise on Earth Kashmir',
      'Golden Triangle India',
      'Royal Rajasthan Heritage',
      'Spiritual Varanasi Ghats',
      'Lakes & Palaces Udaipur',
      'Snow Slopes Gulmarg',
    ],
  },
  {
    name: 'Most Popular International Tourism',
    tags: [
      'Europe Tourism',
      'Thailand Tourism',
      'Dubai Tourism',
      'Singapore Tourism',
      'Bali Tourism',
      'Maldives Tourism',
      'Vietnam Tourism',
      'Australia Tourism',
    ],
  },
  {
    name: 'City Departure Tour Packages',
    tags: [
      'Dubai from Ahmedabad',
      'Dubai from Delhi',
      'Dubai from Mumbai',
      'Dubai from Bangalore',
      'Thailand from Pune',
      'Thailand from Delhi',
      'Thailand from Mumbai',
      'Kashmir from Delhi',
      'Kashmir from Ahmedabad',
      'Kashmir from Mumbai',
      'Bali from Mumbai',
      'Bali from Delhi',
      'Ayodhya VIP Darshan',
      'Char Dham from Delhi',
      'Char Dham from Ahmedabad',
      'Goa from Bangalore',
      'Kerala from Delhi',
    ],
  },
  {
    name: 'Trending Flight Routes',
    tags: [
      'Delhi to Dubai Flights',
      'Mumbai to Singapore Flights',
      'Bengaluru to London Flights',
      'Delhi to Bangkok Flights',
      'Mumbai to Abu Dhabi Flights',
      'Delhi to Mumbai Flights',
      'Bengaluru to Delhi Flights',
      'Mumbai to Goa Flights',
      'Delhi to Srinagar Flights',
    ],
  },
];

const PROGRAMMATIC_ROUTE_MAP: Record<string, string> = {
  'dubai from ahmedabad': '/packages/dubai-tour-package-from-ahmedabad',
  'dubai from delhi': '/packages/dubai-tour-package-from-delhi',
  'dubai from mumbai': '/packages/dubai-tour-package-from-mumbai',
  'dubai from bangalore': '/packages/dubai-tour-package-from-bangalore',
  'thailand from pune': '/packages/thailand-tour-package-from-pune',
  'thailand from delhi': '/packages/thailand-tour-package-from-delhi',
  'thailand from mumbai': '/packages/thailand-tour-package-from-mumbai',
  'kashmir from delhi': '/packages/kashmir-tour-package-from-delhi',
  'kashmir from ahmedabad': '/packages/kashmir-tour-package-from-ahmedabad',
  'kashmir from mumbai': '/packages/kashmir-tour-package-from-mumbai',
  'bali from mumbai': '/packages/bali-honeymoon-package-from-mumbai',
  'bali from delhi': '/packages/bali-honeymoon-package-from-delhi',
  'ayodhya vip darshan': '/packages/ayodhya-ram-mandir-vip-darshan-tour',
  'char dham from delhi': '/packages/char-dham-yatra-package-from-delhi',
  'char dham from ahmedabad': '/packages/char-dham-yatra-package-from-ahmedabad',
  'goa from bangalore': '/packages/goa-beach-holiday-package-from-bangalore',
  'kerala from delhi': '/packages/kerala-tour-package-from-delhi',
};

const KNOWN_DESTINATION_SLUGS: Record<string, string> = {
  'dubai': 'dubai',
  'uae': 'uae',
  'bali': 'bali',
  'thailand': 'thailand',
  'singapore': 'singapore',
  'malaysia': 'malaysia',
  'maldives': 'maldives',
  'vietnam': 'vietnam',
  'cambodia': 'cambodia',
  'europe': 'europe',
  'turkey': 'turkey',
  'greece': 'greece',
  'spain': 'spain',
  'portugal': 'portugal',
  'france': 'france',
  'italy': 'italy',
  'austria': 'austria',
  'germany': 'germany',
  'united kingdom': 'united-kingdom',
  'ireland': 'ireland',
  'croatia': 'croatia',
  'norway': 'norway',
  'iceland': 'iceland',
  'russia': 'russia',
  'australia': 'australia',
  'new zealand': 'new-zealand',
  'fiji': 'fiji',
  'antarctica': 'antarctica',
  'usa': 'usa',
  'canada': 'canada',
  'brazil': 'brazil',
  'peru': 'peru',
  'mexico': 'mexico',
  'south africa': 'south-africa',
  'kenya': 'kenya',
  'tanzania': 'tanzania',
  'morocco': 'morocco',
  'jordan': 'jordan',
  'oman': 'oman',
  'kashmir': 'kashmir',
  'goa': 'goa',
  'kerala': 'kerala',
  'himachal': 'himachal',
  'uttarakhand': 'uttarakhand',
  'north east': 'north-east',
  'andaman': 'andaman',
  'rajasthan': 'rajasthan',
  'ladakh': 'ladakh',
  'ayodhya': 'ayodhya',
  'varanasi': 'varanasi',
  'kedarnath': 'kedarnath',
  'char dham': 'char-dham',
  'badrinath': 'badrinath',
  'amarnath': 'amarnath',
  'amritsar': 'amritsar',
  'vaishno devi': 'vaishno-devi',
  'mathura': 'mathura-vrindavan',
  'vrindavan': 'mathura-vrindavan',
  'puri': 'puri',
  'rameshwaram': 'rameshwaram',
  'tirupati': 'tirupati',
  'shirdi': 'shirdi',
  'dwarka': 'dwarka',
  'somnath': 'somnath',
  'udaipur': 'udaipur',
  'manali': 'manali',
  'coorg': 'coorg',
  'ooty': 'ooty',
  'sikkim': 'sikkim',
  'darjeeling': 'darjeeling',
  'haridwar': 'haridwar',
  'rishikesh': 'rishikesh',
  'prayagraj': 'prayagraj',
  'ujjain': 'ujjain',
  'pushkar': 'pushkar',
  'bodhgaya': 'bodh-gaya',
  'khajuraho': 'khajuraho',
  'konark': 'konark',
  'madurai': 'madurai',
  'tawang': 'tawang',
  'gulmarg': 'gulmarg',
  'mauritius': 'mauritius',
  'seychelles': 'seychelles',
  'egypt': 'egypt',
  'japan': 'japan',
  'south korea': 'south-korea',
  'china': 'china',
  'taiwan': 'taiwan',
  'azerbaijan': 'azerbaijan',
  'baku': 'baku',
  'georgia': 'georgia',
  'armenia': 'armenia',
  'kazakhstan': 'kazakhstan',
  'uzbekistan': 'uzbekistan',
  'paris': 'paris',
  'switzerland': 'switzerland',
};

function resolveTagHref(tag: string): string {
  const lowerTag = tag.toLowerCase().trim();
  const matchedProgKey = Object.keys(PROGRAMMATIC_ROUTE_MAP).find((key) =>
    lowerTag.includes(key)
  );
  if (matchedProgKey) {
    return PROGRAMMATIC_ROUTE_MAP[matchedProgKey];
  }
  if (lowerTag.includes('flights')) {
    return '/flights';
  }

  const isHoneymoon = lowerTag.includes('honeymoon');
  const matchedDestKey = Object.keys(KNOWN_DESTINATION_SLUGS).find((key) =>
    lowerTag.includes(key)
  );
  if (matchedDestKey) {
    const destSlug = KNOWN_DESTINATION_SLUGS[matchedDestKey];
    return isHoneymoon && destSlug !== 'greece'
      ? `/honeymoon/${destSlug}`
      : `/holidays/${destSlug}`;
  }
  if (isHoneymoon) {
    return '/honeymoon';
  }
  return `/holidays?q=${encodeURIComponent(tag)}`;
}

export const SEOTagDirectory: React.FC = () => {
  const [activeTab, setActiveTab] = useState<number>(0);
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const instanceId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Upgrade inactive panels to hidden="until-found" on browsers with beforematch support
  // so native Ctrl+F / Cmd+F reveals and selects matching tabs cleanly.
  useEffect(() => {
    const supportsUntilFound = 'onbeforematch' in document;
    if (!supportsUntilFound) return;

    const cleanups: Array<() => void> = [];
    panelRefs.current.forEach((panel, idx) => {
      if (!panel) return;
      if (idx !== activeTab) {
        panel.setAttribute('hidden', 'until-found');
      } else {
        panel.removeAttribute('hidden');
      }
      const handleBeforeMatch = () => setActiveTab(idx);
      panel.addEventListener('beforematch', handleBeforeMatch);
      cleanups.push(() => panel.removeEventListener('beforematch', handleBeforeMatch));
    });

    return () => cleanups.forEach((fn) => fn());
  }, [activeTab]);

  const selectTab = (index: number, moveFocus = false) => {
    setActiveTab(index);
    const tabEl = tabRefs.current[index];
    if (tabEl) {
      tabEl.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      if (moveFocus) {
        tabEl.focus();
      }
    }
  };

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    currentIndex: number
  ) => {
    const count = TAG_CATEGORIES.length;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      selectTab((currentIndex + 1) % count, true);
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      selectTab((currentIndex - 1 + count) % count, true);
    } else if (e.key === 'Home') {
      e.preventDefault();
      selectTab(0, true);
    } else if (e.key === 'End') {
      e.preventDefault();
      selectTab(count - 1, true);
    }
  };

  return (
    <section className="py-10 sm:py-12 bg-white border-b border-slate-100">
      <Container>
        {/* Compact SEO Intro */}
        <div className="mb-6 space-y-2">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
            Tours and Travel Agency – Trip Customizer
          </h2>
          <div className="text-xs text-slate-600 leading-relaxed max-w-4xl">
            <p>
              &ldquo;Travel is the only thing you buy that makes you richer&rdquo;. We have brought together handpicked international holiday packages, flight schedules, resort stays, and customized tour itineraries designed for memorable travel experiences.
            </p>
            {isExpanded && (
              <p className="mt-1.5 text-slate-500">
                Whether you are planning a peaceful houseboat stay in Kerala, an overwater villa in the Maldives, an escorted group tour across Europe, or a sacred Char Dham Yatra, Trip Customizer provides smooth booking and 24x7 travel assistance.
              </p>
            )}
            <button
              type="button"
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-blue-600 font-semibold hover:underline inline-flex items-center gap-1 mt-1 text-[11px]"
            >
              <span>{isExpanded ? 'Read Less' : 'Read More'}</span>
              {isExpanded ? (
                <ChevronUp className="w-3 h-3" />
              ) : (
                <ChevronDown className="w-3 h-3" />
              )}
            </button>
          </div>
        </div>

        {/* Clean MakeMyTrip-inspired Tabbed Directory Card */}
        <div className="rounded-[24px] sm:rounded-[28px] bg-[#f8fbff] border border-slate-200/80 p-4 sm:p-6 lg:p-8 shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
          <div className="flex flex-col lg:flex-row gap-5 lg:gap-8 items-start">
            {/* Left Sidebar / Mobile Horizontal Scroll Tabs */}
            <div
              role="tablist"
              aria-label="Tour and Travel Package Categories"
              className="w-full lg:w-[295px] xl:w-[315px] shrink-0 flex lg:flex-col overflow-x-auto lg:overflow-x-visible gap-1 pb-2 lg:pb-0 lg:pr-6 border-b lg:border-b-0 lg:border-r border-slate-200/75 no-scrollbar snap-x snap-proximity"
            >
              {TAG_CATEGORIES.map((cat, idx) => {
                const isSelected = activeTab === idx;
                const tabId = `${instanceId}-tab-${idx}`;
                return (
                  <button
                    key={cat.name}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    id={tabId}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => selectTab(idx)}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                    className={`relative whitespace-nowrap lg:whitespace-normal shrink-0 snap-start lg:w-full text-left px-4 py-2.5 rounded-xl text-[12.5px] leading-snug transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-white text-blue-600 font-semibold shadow-[0_2px_8px_rgba(37,99,235,0.06)]'
                        : 'text-slate-600 font-medium hover:text-slate-900 hover:bg-white/70'
                    }`}
                  >
                    {/* Shape indicator required alongside color (Forced-Colors-safe border) */}
                    {isSelected && (
                      <>
                        <span
                          aria-hidden="true"
                          className="hidden lg:block absolute left-0 top-1.5 bottom-1.5 w-0 border-l-[3.5px] border-blue-600 rounded-full"
                        />
                        <span
                          aria-hidden="true"
                          className="lg:hidden absolute left-3 right-3 bottom-0 h-0 border-b-[2.5px] border-blue-600 rounded-full"
                        />
                      </>
                    )}
                    <span>{cat.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Right Pill Grid (single shared grid cell so hidden="until-found" never leaves empty gaps) */}
            <div className="flex-1 min-w-0 grid grid-cols-1 w-full pt-0.5">
              {TAG_CATEGORIES.map((category, catIdx) => {
                const isActive = activeTab === catIdx;
                const tabId = `${instanceId}-tab-${catIdx}`;
                return (
                  <div
                    key={category.name}
                    ref={(el) => {
                      panelRefs.current[catIdx] = el;
                    }}
                    role="tabpanel"
                    aria-labelledby={tabId}
                    hidden={!isActive}
                    className="col-start-1 row-start-1"
                  >
                    <div className="flex flex-wrap gap-2.5 sm:gap-3">
                      {category.tags.map((tag) => (
                        <Link
                          key={tag}
                          href={resolveTagHref(tag)}
                          className="px-4 py-1.5 bg-white text-blue-600 border border-blue-200/90 hover:border-blue-400 hover:bg-blue-50/70 rounded-full text-xs font-medium shadow-[0_1px_2px_rgba(37,99,235,0.04)] transition-colors inline-flex items-center whitespace-nowrap"
                        >
                          {tag}
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
