'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Container } from '../ui/Container';
import { ChevronDown, ChevronUp } from 'lucide-react';

export const SEOTagDirectory: React.FC = () => {
  const [activeTab, setActiveTab] = useState<number>(0);
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  const categories = [
    {
      name: 'City Departure Packages with Flights (Direct Links)',
      tags: [
        'Dubai Tour Package from Ahmedabad with Flight',
        'Delhi to Dubai Tour Package with Flight',
        'Dubai Tour Package from Mumbai with Flight',
        'Dubai Tour Package from Bangalore with Flight',
        'Thailand Tour Package from Pune with Flight',
        'Thailand Tour Package from Delhi with Flight',
        'Thailand Tour Package from Mumbai with Flight',
        'Kashmir Tour Package from Delhi with Flight',
        'Kashmir Tour Package from Ahmedabad with Flight',
        'Kashmir Tour Package from Mumbai with Flight',
        'Bali Honeymoon Package from Mumbai with Flight',
        'Bali Honeymoon Package from Delhi with Flight',
        'Ayodhya Ram Mandir VIP Darshan Tour',
        'Char Dham Yatra Package from Delhi',
        'Char Dham Yatra Package from Ahmedabad',
        'Goa Beach Holiday Package from Bangalore',
        'Kerala Tour Package from Delhi with Flight',
      ]
    },
    {
      name: 'Trending International Tour Packages',
      tags: [
        'Turkey tour packages', 'Singapore tour packages', 'Malaysia tour packages', 'Bali tour packages',
        'Dubai tour packages', 'Mauritius tour packages', 'Maldives tour packages', 'Vietnam tour packages',
        'Cambodia tour packages', 'Seychelles tour packages', 'Australia tour packages', 'New Zealand tour packages',
        'Europe tour packages', 'South Africa tour packages', 'Egypt tour packages', 'Spain tour packages',
        'USA tour packages', 'Canada tour packages', 'Japan tour packages', 'South Korea tour packages',
        'Thailand tour packages', 'Azerbaijan tour packages', 'Baku tour packages', 'Georgia tour packages',
        'Kazakhstan tour packages', 'Antarctica expedition cruises', 'Russia tour packages', 'Brazil & Peru tours',
        'Croatia & Balkans tours', 'Morocco Sahara tours', 'Norway & Iceland tours', 'Fiji island holidays',
        'Jordan & Petra tours'
      ]
    },
    {
      name: 'Most Popular Spiritual & Pilgrimage Yatra Packages',
      tags: [
        'Ayodhya Tour Packages', 'Varanasi Tour Packages', 'Kedarnath Tour Packages', 'Char Dham Tour Packages',
        'Badrinath Tour Packages', 'Amarnath Tour Packages', 'Dwarka Somnath tour package', 'Mathura Vrindavan tour package',
        'Amritsar Tour Packages', 'Puri Tour Packages', 'Rameshwaram Tour Packages', 'Tirupati Tour Packages',
        'Shirdi Tour Packages', 'Vaishno Devi Tour Packages', 'Kailash Mansarovar Yatra package', 'Do Dham Tour Packages',
        'Haridwar Tour Packages', 'Rishikesh Tour Packages', 'Prayagraj Tour Packages', 'Ujjain Tour Packages',
        'Omkareshwar Tour Packages', 'Kumbh Mela Tour Packages', 'Bodhgaya Tour Packages', 'Bhubaneswar Tour Packages',
        'Konark Tour Packages', 'Madurai Tour Packages', 'Kanchipuram Tour Packages', 'Kumbakonam Tour Packages',
        'Sabrimala Tour Packages', 'Velankanni Tour Packages', 'Ajmer Tour Packages', 'Pushkar Tour Packages',
        'Guptkashi Tour Packages', 'Dharamsala Tour Packages', 'Khajuraho Tour Packages', 'Maheshwar Tour Packages',
        'Mandu Tour Packages', 'Tawang Tour Packages', 'Somnath Tour Packages', 'Dwarka Tour Packages',
        'Mathura Tour Packages', 'Spiritual Tour Packages', 'Spiritual Journey in India'
      ]
    },
    {
      name: 'Trending Destinations in India',
      tags: [
        'Kerala tour packages', 'Kashmir tour packages', 'Goa tour packages', 'Himachal tour packages',
        'Ladakh tour packages', 'Andaman tour packages', 'Rajasthan tour packages', 'North East tour packages',
        'Sikkim Darjeeling packages', 'Uttarakhand tour packages', 'Coorg Ooty packages', 'Manali tour packages'
      ]
    },
    {
      name: 'Trending International Honeymoon Packages',
      tags: [
        'Maldives honeymoon packages', 'Bali honeymoon packages', 'Mauritius honeymoon packages', 'Greece honeymoon packages',
        'Switzerland honeymoon packages', 'Paris honeymoon packages', 'Thailand honeymoon packages', 'Seychelles honeymoon packages'
      ]
    },
    {
      name: 'Trending India Honeymoon Packages',
      tags: [
        'Kerala honeymoon packages', 'Kashmir honeymoon packages', 'Manali honeymoon packages', 'Goa honeymoon packages',
        'Coorg honeymoon packages', 'Udaipur honeymoon packages', 'Andaman honeymoon packages'
      ]
    },
    {
      name: 'Trending Travel Themes',
      tags: [
        'Luxury Cruise packages', 'Escorted Group Tours', 'Adventure & Trekking', 'Beach Escapes',
        'Wildlife Safari packages', 'Heritage & Cultural tours', 'Self-Drive Holidays', 'Winter Snow Tours'
      ]
    },
    {
      name: 'Most Popular India Tourism',
      tags: [
        'Gods Own Country Kerala', 'Paradise on Earth Kashmir', 'Golden Triangle India', 'Royal Rajasthan Heritage',
        'Spiritual Varanasi Ghats', 'Lakes & Palaces Udaipur', 'Snow Slopes Gulmarg'
      ]
    },
    {
      name: 'Most Popular International Tourism',
      tags: [
        'Europe Tourism', 'Thailand Tourism', 'Dubai Tourism', 'Singapore Tourism',
        'Bali Tourism', 'Maldives Tourism', 'Vietnam Tourism', 'Australia Tourism'
      ]
    },
    {
      name: 'Trending International Flights Routes',
      tags: [
        'Delhi to Dubai Flights', 'Mumbai to Singapore Flights', 'Bengaluru to London Flights',
        'Delhi to Bangkok Flights', 'Mumbai to Abu Dhabi Flights', 'Kolkata to Dubai Flights'
      ]
    },
    {
      name: 'Trending Domestic Flights Routes',
      tags: [
        'Delhi to Mumbai Flights', 'Bengaluru to Delhi Flights', 'Mumbai to Goa Flights',
        'Delhi to Srinagar Flights', 'Kolkata to Bengaluru Flights', 'Chennai to Delhi Flights'
      ]
    }
  ];

  return (
    <section className="py-16 bg-slate-50 border-b border-slate-200">
      <Container>
        {/* SEO Title & Paragraph */}
        <div className="mb-10 space-y-3">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Tours and Travel Agency – Trip Customizer
          </h2>
          <div className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-5xl">
            <p>
              &ldquo;Travel is the only thing you buy that makes you richer&rdquo;. We completely swear by this and believe in fulfilling travel dreams that make you invariably rich by the day. We have brought together handpicked international holiday packages, flight schedules, luxury resort stays, and customized tour itineraries designed for unforgettable travel memories.
            </p>
            {isExpanded && (
              <p className="mt-2 text-slate-500 animate-in fade-in duration-200">
                Whether you are seeking a serene house-boat stay in Kerala, a romantic water villa in the Maldives, an escorted group tour across European castles, or a sacred Char Dham Yatra, Trip Customizer ensures seamless booking and 24x7 dedicated travel assistance.
              </p>
            )}
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-brand-600 font-bold hover:underline inline-flex items-center gap-1 mt-1 text-xs"
            >
              <span>{isExpanded ? 'Read Less' : 'Read More'}</span>
              {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {/* Tabbed Directory Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left / Top Tab Navigation */}
          <div className="lg:col-span-4 flex lg:flex-col overflow-x-auto lg:overflow-x-visible pb-3 lg:pb-0 gap-1.5 border-b lg:border-b-0 lg:border-r border-slate-200 pr-0 lg:pr-6 scrollbar-none">
            {categories.map((cat, idx) => (
              <button
                key={idx}
                onClick={() => setActiveTab(idx)}
                className={`whitespace-nowrap lg:whitespace-normal w-auto lg:w-full text-left px-4 py-3 rounded-lg text-xs transition-all flex items-center justify-between cursor-pointer shrink-0 ${
                  activeTab === idx
                    ? 'border-b-2 lg:border-b-0 lg:border-l-4 border-brand-600 bg-white text-brand-600 font-black shadow-sm'
                    : 'text-slate-600 font-bold hover:text-slate-900 hover:bg-slate-100/80'
                }`}
              >
                <span>{cat.name}</span>
              </button>
            ))}
          </div>

          {/* Right Area: Pill Buttons Cloud for All Categories (DOM-friendly for SEO Crawlers) */}
          <div className="lg:col-span-8 pt-1">
            {categories.map((category, catIdx) => (
              <div
                key={catIdx}
                className={activeTab === catIdx ? 'flex flex-wrap gap-3' : 'hidden'}
              >
                {category.tags.map((tag, idx) => {
                  const lowerTag = tag.toLowerCase().trim();
                  const isFlight = lowerTag.includes('flights');
                  const isHoneymoon = lowerTag.includes('honeymoon');

                  let targetUrl = '/holidays';

                  const programmaticMap: Record<string, string> = {
                    'dubai tour package from ahmedabad': '/packages/dubai-tour-package-from-ahmedabad',
                    'delhi to dubai tour package': '/packages/dubai-tour-package-from-delhi',
                    'dubai tour package from delhi': '/packages/dubai-tour-package-from-delhi',
                    'dubai tour package from mumbai': '/packages/dubai-tour-package-from-mumbai',
                    'dubai tour package from bangalore': '/packages/dubai-tour-package-from-bangalore',
                    'thailand tour package from pune': '/packages/thailand-tour-package-from-pune',
                    'thailand tour package from delhi': '/packages/thailand-tour-package-from-delhi',
                    'thailand tour package from mumbai': '/packages/thailand-tour-package-from-mumbai',
                    'kashmir tour package from delhi': '/packages/kashmir-tour-package-from-delhi',
                    'kashmir tour package from ahmedabad': '/packages/kashmir-tour-package-from-ahmedabad',
                    'kashmir tour package from mumbai': '/packages/kashmir-tour-package-from-mumbai',
                    'bali honeymoon package from mumbai': '/packages/bali-honeymoon-package-from-mumbai',
                    'bali honeymoon package from delhi': '/packages/bali-honeymoon-package-from-delhi',
                    'ayodhya ram mandir': '/packages/ayodhya-ram-mandir-vip-darshan-tour',
                    'char dham yatra package from delhi': '/packages/char-dham-yatra-package-from-delhi',
                    'char dham yatra package from ahmedabad': '/packages/char-dham-yatra-package-from-ahmedabad',
                    'goa beach holiday package from bangalore': '/packages/goa-beach-holiday-package-from-bangalore',
                    'kerala tour package from delhi': '/packages/kerala-tour-package-from-delhi',
                  };

                  const matchedProgKey = Object.keys(programmaticMap).find((key) => lowerTag.includes(key));
                  if (matchedProgKey) {
                    targetUrl = programmaticMap[matchedProgKey];
                  } else if (isFlight) {
                    targetUrl = '/flights';
                  } else {
                    const knownDestinations: Record<string, string> = {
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

                    const matchedKey = Object.keys(knownDestinations).find((key) => lowerTag.includes(key));
                    if (matchedKey) {
                      const destSlug = knownDestinations[matchedKey];
                      targetUrl = isHoneymoon && destSlug !== 'greece' ? `/honeymoon/${destSlug}` : `/holidays/${destSlug}`;
                    } else if (isHoneymoon) {
                      targetUrl = '/honeymoon';
                    } else {
                      targetUrl = `/holidays?q=${encodeURIComponent(tag)}`;
                    }
                  }

                  return (
                    <Link
                      key={idx}
                      href={targetUrl}
                      className="px-5 py-2.5 bg-white text-blue-600 border-2 border-blue-500 hover:border-blue-600 hover:bg-blue-50 rounded-full text-xs sm:text-sm font-bold shadow-xs transition-all cursor-pointer inline-block"
                    >
                      {tag}
                    </Link>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};
