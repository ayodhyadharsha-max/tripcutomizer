import React from 'react';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';

export default function SitemapPage() {
  const sections = [
    {
      title: 'Europe, UK & Scandinavia',
      links: [
        { label: 'Europe Escorted Group Tours', href: '/holidays/europe' },
        { label: 'Switzerland Alps & Jungfraujoch', href: '/holidays/switzerland' },
        { label: 'France & Paris Holidays', href: '/holidays/france' },
        { label: 'Italy, Rome & Venice', href: '/holidays/italy' },
        { label: 'United Kingdom & Scotland', href: '/holidays/united-kingdom' },
        { label: 'Ireland & Wild Atlantic Way', href: '/holidays/ireland' },
        { label: 'Spain, Madrid & Barcelona', href: '/holidays/spain' },
        { label: 'Portugal & Lisbon Escapes', href: '/holidays/portugal' },
        { label: 'Germany, Austria & Prague', href: '/holidays/austria' },
        { label: 'Greece & Santorini Islands', href: '/holidays/greece' },
        { label: 'Turkey & Cappadocia Tours', href: '/holidays/turkey' },
        { label: 'Norway, Finland & Iceland', href: '/holidays/norway' },
        { label: 'Croatia & Adriatic Balkans', href: '/holidays/croatia' },
        { label: 'Poland & Eastern Europe', href: '/holidays/poland' },
        { label: 'Russia, Moscow & St. Petersburg', href: '/holidays/russia' },
      ],
    },
    {
      title: 'Asia, Middle East & Indian Ocean',
      links: [
        { label: 'Dubai & UAE Luxury Tours', href: '/holidays/uae' },
        { label: 'Oman, Qatar & Saudi Arabia', href: '/holidays/oman' },
        { label: 'Jordan & Petra Wonder Tours', href: '/holidays/jordan' },
        { label: 'Bali & Indonesia Retreats', href: '/holidays/bali' },
        { label: 'Thailand & Phuket Islands', href: '/holidays/thailand' },
        { label: 'Singapore & Sentosa Cruises', href: '/holidays/singapore' },
        { label: 'Malaysia & Kuala Lumpur', href: '/holidays/malaysia' },
        { label: 'Vietnam, Hanoi & Da Nang', href: '/holidays/vietnam' },
        { label: 'Cambodia & Laos Heritage', href: '/holidays/cambodia' },
        { label: 'Philippines, Cebu & El Nido', href: '/holidays/philippines' },
        { label: 'Maldives Overwater Villas', href: '/holidays/maldives' },
        { label: 'Mauritius & Seychelles Islands', href: '/holidays/mauritius' },
        { label: 'Japan, Tokyo & Cherry Blossom', href: '/holidays/japan' },
        { label: 'South Korea, China & Taiwan', href: '/holidays/south-korea' },
        { label: 'Azerbaijan, Georgia & Armenia', href: '/holidays/georgia' },
        { label: 'Kazakhstan, Uzbekistan & Kyrgyzstan', href: '/holidays/kazakhstan' },
        { label: 'Bhutan, Nepal & Sri Lanka', href: '/holidays/bhutan' },
      ],
    },
    {
      title: 'Oceania, Americas, Africa & Antarctica',
      links: [
        { label: 'Australia Discovery Tours', href: '/holidays/australia' },
        { label: 'New Zealand North & South Island', href: '/holidays/new-zealand' },
        { label: 'Fiji Tropical Island Resorts', href: '/holidays/fiji' },
        { label: 'Antarctica Polar Expeditions', href: '/holidays/antarctica' },
        { label: 'USA East & West Coast Tours', href: '/holidays/usa' },
        { label: 'Canada Rockies & Niagara', href: '/holidays/canada' },
        { label: 'Mexico, Costa Rica & Caribbean', href: '/holidays/mexico' },
        { label: 'Brazil, Peru & South America', href: '/holidays/brazil' },
        { label: 'Argentina & Chile Patagonia', href: '/holidays/argentina' },
        { label: 'South Africa Big Five Safari', href: '/holidays/south-africa' },
        { label: 'Kenya & Tanzania Migration Safari', href: '/holidays/kenya' },
        { label: 'Egypt Pyramids & Nile Cruise', href: '/holidays/egypt' },
        { label: 'Morocco & Sahara Riads', href: '/holidays/morocco' },
        { label: 'Namibia, Botswana & Madagascar', href: '/holidays/namibia' },
      ],
    },
    {
      title: 'India Holidays & Spiritual Yatras',
      links: [
        { label: 'All India Tour Packages', href: '/holidays/india' },
        { label: 'Char Dham Sacred Yatra', href: '/char-dham' },
        { label: 'Ayodhya & Varanasi Temple Tour', href: '/holidays/ayodhya-varanasi' },
        { label: 'Kedarnath & Badrinath Yatra', href: '/holidays/kedarnath' },
        { label: 'Kashmir Paradise & Gulmarg', href: '/holidays/kashmir' },
        { label: 'Ladakh Overland Expeditions', href: '/holidays/ladakh' },
        { label: 'Kerala Backwaters & Munnar', href: '/holidays/kerala' },
        { label: 'Rajasthan Palaces & Deserts', href: '/holidays/rajasthan' },
        { label: 'Himachal, Manali & Spiti', href: '/holidays/himachal-pradesh' },
        { label: 'Uttarakhand, Nainital & Auli', href: '/holidays/uttarakhand' },
        { label: 'Andaman Beach & Scuba Diving', href: '/holidays/andaman' },
        { label: 'Goa Beaches & Coastal Retreats', href: '/holidays/goa' },
        { label: 'Sikkim, Darjeeling & North East', href: '/holidays/sikkim' },
        { label: 'Gujarat, Rann of Kutch & Dwarka', href: '/holidays/gujarat' },
      ],
    },
    {
      title: 'Honeymoon, Visa & Cruises',
      links: [
        { label: 'All Honeymoon Packages', href: '/honeymoon' },
        { label: 'International Honeymoon Specials', href: '/honeymoon/international' },
        { label: 'India Romantic Couple Escapes', href: '/honeymoon/india' },
        { label: 'Tourist Visa Services Desk', href: '/visa' },
        { label: 'Dubai E-Visa Assistance', href: '/visa/dubai' },
        { label: 'Schengen Tourist Visa Guide', href: '/visa/schengen' },
        { label: 'Australia & New Zealand Visa', href: '/visa/australia' },
        { label: 'Luxury Ocean & River Cruises', href: '/cruises' },
        { label: 'Eurail Scenic Rail Passes', href: '/eurail' },
        { label: '1-Minute Custom Trip Wizard', href: '/customize-trip' },
        { label: 'City Departure Tour Packages', href: '/packages' },
        { label: 'Exclusive Travel Deals & Offers', href: '/offers' },
      ],
    },
    {
      title: 'Travel Guides, Company & Support',
      links: [
        { label: 'Travel Blog & 2026 Guides', href: '/blog' },
        { label: 'Flights Booking Desk', href: '/flights' },
        { label: 'Private Jet & Helicopter Charters', href: '/private-jet-charter' },
        { label: '4-Star & 5-Star Hotels', href: '/hotels' },
        { label: 'Corporate & MICE Travel', href: '/corporate-travel' },
        { label: 'Travel Insurance Desk', href: '/travel-insurance' },
        { label: 'About Trip Customizer', href: '/about' },
        { label: 'Contact 24x7 Support', href: '/contact' },
        { label: 'Branch Store Locator', href: '/store-locator' },
        { label: 'Travel Gift Cards', href: '/gift-cards' },
        { label: 'Terms & Cancellation Policy', href: '/terms' },
        { label: 'Privacy & Refund Policy', href: '/privacy' },
      ],
    },
    {
      title: 'Master Destination Travel Guides',
      links: [
        { label: 'Dubai Travel Guide 2026', href: '/destinations/dubai' },
        { label: 'Switzerland Travel Guide 2026', href: '/destinations/switzerland' },
        { label: 'Bali Travel Guide 2026', href: '/destinations/bali' },
        { label: 'Thailand Travel Guide 2026', href: '/destinations/thailand' },
        { label: 'Singapore Travel Guide 2026', href: '/destinations/singapore' },
        { label: 'Australia Travel Guide 2026', href: '/destinations/australia' },
        { label: 'New Zealand Travel Guide 2026', href: '/destinations/new-zealand' },
        { label: 'Kashmir Travel Guide 2026', href: '/destinations/kashmir' },
        { label: 'Kerala Travel Guide 2026', href: '/destinations/kerala' },
        { label: 'Ayodhya Travel Guide 2026', href: '/destinations/ayodhya' },
        { label: 'Kedarnath Travel Guide 2026', href: '/destinations/kedarnath' },
        { label: 'Rajasthan Travel Guide 2026', href: '/destinations/rajasthan' },
      ],
    },
  ];

  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      <div className="bg-gradient-to-r from-slate-900 via-brand-900 to-slate-900 text-white py-14 shadow-md">
        <Container>
          <div className="max-w-3xl">
            <span className="bg-amber-400/20 text-amber-300 border border-amber-400/40 text-xs font-black uppercase px-3 py-1 rounded-full tracking-wider">
              Global Website Index
            </span>
            <h1 className="text-3xl md:text-5xl font-black mt-3 tracking-tight leading-tight">
              Trip Customizer HTML Sitemap
            </h1>
            <p className="text-slate-300 text-sm md:text-base mt-3 leading-relaxed">
              Complete directory of 3,700+ holiday packages across 90+ countries and all Indian states, honeymoon escapes, visa services, and travel guides.
            </p>
          </div>
        </Container>
      </div>

      <Container className="mt-10 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sections.map((sec) => (
            <div key={sec.title} className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs space-y-4">
              <h2 className="font-black text-slate-900 text-sm border-b border-slate-100 pb-3">{sec.title}</h2>
              <ul className="space-y-2 text-xs text-slate-600 font-semibold">
                {sec.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="hover:text-brand-600 hover:underline transition-colors block py-0.5">
                      → {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}
