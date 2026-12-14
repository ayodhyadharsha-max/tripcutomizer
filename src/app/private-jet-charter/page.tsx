import React from 'react';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { CharterInquiryForm } from './CharterInquiryForm';
import {
  Plane,
  ShieldCheck,
  Clock,
  Lock,
  Sparkles,
  Phone,
  CheckCircle2,
  MapPin,
  FileCheck2,
} from 'lucide-react';

const FLEET_TIERS = [
  {
    badge: '4–7 Seats',
    title: 'Light Business Jets',
    examples: 'Citation CJ2+, Premier IA, Phenom 100',
    useCase: 'Fast regional & domestic hops: Delhi ↔ Ayodhya, Mumbai ↔ Goa, Jaipur, Udaipur.',
    range: 'Up to 2.5 – 3 hrs non-stop',
  },
  {
    badge: '8–10 Seats',
    title: 'Mid-Size Executive Jets',
    examples: 'Hawker 850XP, Learjet 60XR, Citation XLS+',
    useCase: 'Stand-up cabin comfort for corporate CXO boards, family charters & short Dubai routes.',
    range: 'Up to 4.5 – 5.5 hrs non-stop',
  },
  {
    badge: '12–16 Seats',
    title: 'Heavy & Long-Range Jets',
    examples: 'Challenger 604, Falcon 2000LX, Global 6000',
    useCase: 'Non-stop international charters from India to Dubai, Europe, London & Maldives.',
    range: 'Up to 8 – 12+ hrs non-stop',
  },
  {
    badge: '4–7 Seats',
    title: 'VIP Helicopters & Wedding Charters',
    examples: 'Bell 407, Airbus H125 / H130, Twin-Engine AW109',
    useCase: 'Char Dham VIP yatras, Ayodhya helipad drops, Baraat arrivals & empty-leg positioning deals.',
    range: 'Point-to-point helipad & FBO',
  },
];

const POPULAR_SECTORS = [
  { route: 'Delhi ↔ Mumbai / Bengaluru', aircraft: 'Light / Mid-Size Jet', duration: '~2h 05m' },
  { route: 'Delhi / Mumbai ↔ Dubai (DWC / DXB)', aircraft: 'Mid-Size / Heavy Jet', duration: '~3h 30m' },
  { route: 'Delhi / Lucknow ↔ Ayodhya / Varanasi', aircraft: 'Light Jet / Helicopter', duration: '~50m – 1h 15m' },
  { route: 'Dehradun ↔ Kedarnath & Badrinath', aircraft: 'VIP Charter Helicopter', duration: 'Same-Day / 1N VIP' },
  { route: 'Mumbai / Delhi ↔ Goa / Udaipur / Maldives', aircraft: 'Light / Heavy Jet', duration: '~1h 15m – 4h' },
  { route: 'Destination Wedding Group Charters', aircraft: 'ATR-72 / Airbus A320 (50–180 Pax)', duration: 'Custom Full Load' },
];

const CHARTER_FAQS = [
  {
    q: 'How do private jet and helicopter bookings work with Trip Customizer?',
    a: 'Trip Customizer coordinates on-demand private aircraft and VIP helicopter charters through DGCA-approved Non-Scheduled Operator Permit (NSOP) aviation partners. Share your sector, date, and passenger count to receive verified aircraft tail options, cabin specs, and transparent quotes within 30 minutes.',
  },
  {
    q: 'Can we book VIP helicopter charters for Char Dham Yatra or Ayodhya?',
    a: 'Yes. We arrange private single-engine and twin-engine helicopter charters for Char Dham (Dehradun – Yamunotri – Gangotri – Kedarnath – Badrinath) as well as point-to-point transfers to Ayodhya, Vaishno Devi (Katra), and wedding venues, subject to DGCA and local helipad clearances.',
  },
  {
    q: 'What are Empty-Leg charter flights and how do they save cost?',
    a: 'When a private aircraft flies one-way after dropping a client or repositions between hubs, the return leg is offered as an Empty-Leg at 30%–50% lower charter cost for travelers with flexible dates.',
  },
  {
    q: 'Are GST invoices, VIP lounge access, and NDA confidentiality included?',
    a: 'Yes. Every charter quote transparently itemizes flying hours, ground handling, landing/parking fees, crew overnight charges (if applicable), and GST tax compliance. VIP FBO private terminal access and NDAs are provided on request.',
  },
];

export default function PrivateJetCharterPage() {
  const charterSchemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': 'https://www.tripcustomizer.com/private-jet-charter#service',
        name: 'Private Jet & VIP Helicopter Charter Concierge',
        serviceType: 'Private Aviation & Air Charter Brokerage',
        provider: {
          '@type': 'TravelAgency',
          '@id': 'https://www.tripcustomizer.com/#organization',
          name: 'Trip Customizer',
          url: 'https://www.tripcustomizer.com',
          telephone: '+91-7408763401',
        },
        areaServed: ['India', 'United Arab Emirates', 'Europe', 'Maldives'],
        description:
          'On-demand private business jets, VIP helicopters for Char Dham & Ayodhya, empty-leg deals, and destination wedding charter aircraft arranged via DGCA-approved NSOP operators.',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.tripcustomizer.com' },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Private Jets & Charters',
            item: 'https://www.tripcustomizer.com/private-jet-charter',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: CHARTER_FAQS.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <div className="bg-slate-50 min-h-screen py-8 sm:py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(charterSchemaGraph) }}
      />

      <Container>
        {/* VIP Hero Banner */}
        <div className="relative overflow-hidden bg-gradient-to-br from-[#071538] via-[#0a215b] to-slate-950 text-white rounded-3xl p-7 sm:p-11 mb-8 shadow-2xl border border-amber-400/20">
          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center space-x-2 bg-amber-400/15 border border-amber-400/40 text-amber-300 font-black text-[11px] uppercase tracking-widest px-3.5 py-1.5 rounded-full">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>TC Private Aviation &amp; VIP Charters</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              Fly On Your Own Schedule — Private Jets &amp; VIP Helicopters
            </h1>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Bypass commercial airport queues with tailor-made Light Jets, Long-Range Business Jets,
              Char Dham &amp; Ayodhya VIP Helicopters, and Group Wedding Charters across India, Dubai,
              Europe &amp; the Maldives — coordinated via DGCA-approved NSOP aviation partners.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2 text-xs font-bold">
              <a
                href="tel:+917408763401"
                className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-slate-950 px-5 py-3 rounded-xl font-black shadow-lg transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>24x7 Aviation Desk: +91 7408763401</span>
              </a>
              <Link
                href="/customize-trip"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 border border-white/25 text-white px-5 py-3 rounded-xl font-bold transition-colors"
              >
                <span>Combine With 5★ Stays &amp; Ground Fleet</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Main 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Content Column */}
          <div className="lg:col-span-7 space-y-8">
            {/* Trust Compliance Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              {[
                { icon: ShieldCheck, title: 'DGCA NSOP Partners', desc: 'Verified operator safety' },
                { icon: Clock, title: '30-Min RFQ', desc: 'Rapid tail & rate sheet' },
                { icon: Lock, title: 'NDA & FBO Lounge', desc: 'Private terminal boarding' },
                { icon: FileCheck2, title: 'GST Compliant', desc: 'Clear itemized billing' },
              ].map((badge) => {
                const Icon = badge.icon;
                return (
                  <div
                    key={badge.title}
                    className="bg-white border border-slate-200 rounded-2xl p-3.5 shadow-xs space-y-1"
                  >
                    <Icon className="w-5 h-5 text-amber-500" />
                    <div className="font-black text-slate-900 text-xs">{badge.title}</div>
                    <div className="text-[11px] text-slate-500">{badge.desc}</div>
                  </div>
                );
              })}
            </div>

            {/* Fleet Categories */}
            <section className="space-y-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Available Charter Fleet Categories
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Every flight is customized around your preferred departure slot, runway/helipad access &amp; onboard catering.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {FLEET_TIERS.map((tier) => (
                  <div
                    key={tier.title}
                    className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs hover:shadow-md transition-shadow space-y-2.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-brand-900 text-amber-300">
                        {tier.badge}
                      </span>
                      <span className="text-[11px] font-bold text-slate-500">{tier.range}</span>
                    </div>
                    <h3 className="font-black text-slate-900 text-base">{tier.title}</h3>
                    <p className="text-[11px] font-bold text-brand-700">{tier.examples}</p>
                    <p className="text-xs text-slate-600 leading-relaxed">{tier.useCase}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Popular Charter Routes */}
            <section className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-brand-600" />
                <h2 className="text-lg sm:text-xl font-black text-slate-900">
                  Popular Domestic, Spiritual &amp; International Charter Sectors
                </h2>
              </div>

              <div className="divide-y divide-slate-100">
                {POPULAR_SECTORS.map((sec) => (
                  <div
                    key={sec.route}
                    className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs"
                  >
                    <div>
                      <div className="font-bold text-slate-900 text-sm">{sec.route}</div>
                      <div className="text-slate-500">{sec.aircraft}</div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 font-extrabold text-brand-700 bg-brand-50 px-3 py-1 rounded-full self-start sm:self-auto">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{sec.duration}</span>
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* AEO FAQs */}
            <section className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
              <h2 className="text-lg sm:text-xl font-black text-slate-900">
                Private Jet &amp; Helicopter Charter FAQs
              </h2>
              <div className="space-y-3">
                {CHARTER_FAQS.map((item) => (
                  <details
                    key={item.q}
                    className="group border border-slate-200 rounded-2xl p-4 bg-slate-50/70"
                  >
                    <summary className="font-bold text-slate-900 text-xs sm:text-sm cursor-pointer list-none flex justify-between items-center gap-3">
                      <span>{item.q}</span>
                      <span className="text-brand-600 font-black group-open:rotate-45 transition-transform text-base">
                        +
                      </span>
                    </summary>
                    <p className="text-xs text-slate-600 leading-relaxed mt-2.5 pt-2.5 border-t border-slate-200">
                      {item.a}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          </div>

          {/* Right Sticky RFQ Lead Form */}
          <div className="lg:col-span-5">
            <CharterInquiryForm />
          </div>
        </div>
      </Container>
    </div>
  );
}
