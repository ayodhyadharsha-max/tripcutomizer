export interface CharterRouteSpec {
  slug: string;
  title: string;
  metaDescription: string;
  h1: string;
  directAnswer: string;
  tier: 'domestic' | 'hub' | 'international';
  fromCity: string;
  fromTerminal: string;
  toCity: string;
  toTerminal: string;
  flightTime: string;
  distanceKm: string;
  recommendedCategory: string;
  indicativeRange: string;
  keywords: string[];
  aircraftOptions: {
    category: string;
    models: string;
    capacity: string;
    flightTime: string;
    indicativePrice: string;
  }[];
  faqs: { q: string; a: string }[];
}

export interface FleetModelSpec {
  slug: string;
  name: string;
  category: 'Turboprop' | 'Light Jet' | 'Midsize Jet' | 'Heavy Jet' | 'Helicopter';
  title: string;
  metaDescription: string;
  directAnswer: string;
  seats: string;
  cruiseSpeed: string;
  range: string;
  cabinHeight: string;
  baggage: string;
  indicativeHourly: string;
  image: string;
  bestRoutes: string[];
  highlights: string[];
  keywords: string[];
  faqs: { q: string; a: string }[];
}

export interface AviationGuideSpec {
  slug: string;
  title: string;
  metaDescription: string;
  h1: string;
  directAnswer: string;
  updatedAt: string;
  readTime: string;
  keywords: string[];
  comparisonRows: { factor: string; detail: string; insight: string }[];
  sections: { heading: string; body: string }[];
  faqs: { q: string; a: string }[];
}

export interface CoreSiloPageSpec {
  slug: string;
  title: string;
  metaDescription: string;
  h1: string;
  badge: string;
  heroImage: string;
  directAnswer: string;
  keywords: string[];
  comparisonHeading: string;
  comparisonRows: { col1: string; col2: string; col3: string; col4: string }[];
  comparisonHeaders: [string, string, string, string];
  highlights: { title: string; desc: string }[];
  faqs: { q: string; a: string }[];
}

export const HOURLY_BENCHMARKS = [
  {
    id: 'turboprop',
    category: 'Turboprop',
    models: 'King Air B200, King Air 350i, Pilatus PC-12',
    capacity: '6 – 9 Seats',
    minRateLakhs: 1.5,
    maxRateLakhs: 2.5,
    rateLabel: 'INR 1.5L – 2.5L / hr',
    cruiseSpeedKmh: 530,
    idealFor: 'Short regional runways, Ayodhya, Dehradun, Jaipur & Shirdi hops',
  },
  {
    id: 'light-jet',
    category: 'Light Business Jet',
    models: 'Cessna Citation CJ2+, Embraer Phenom 300E',
    capacity: '6 – 7 Seats',
    minRateLakhs: 2.5,
    maxRateLakhs: 4.0,
    rateLabel: 'INR 2.5L – 4.0L / hr',
    cruiseSpeedKmh: 780,
    idealFor: 'Delhi–Goa, Mumbai–Bengaluru, Udaipur & executive hops',
  },
  {
    id: 'midsize-jet',
    category: 'Midsize Business Jet',
    models: 'Learjet 45XR, Hawker 800XP / 900XP, Citation XLS+',
    capacity: '8 – 9 Seats',
    minRateLakhs: 4.0,
    maxRateLakhs: 6.5,
    rateLabel: 'INR 4.0L – 6.5L / hr',
    cruiseSpeedKmh: 825,
    idealFor: 'Delhi–Mumbai, Mumbai–Dubai & stand-up corporate travel',
  },
  {
    id: 'heavy-jet',
    category: 'Large / Heavy Jet',
    models: 'Legacy 650, Challenger 350 / 605, Falcon 2000, Gulfstream G650',
    capacity: '10 – 16 Seats',
    minRateLakhs: 7.0,
    maxRateLakhs: 18.0,
    rateLabel: 'INR 7.0L – 18.0L+ / hr',
    cruiseSpeedKmh: 900,
    idealFor: 'India–London, Switzerland, Europe, Singapore & Maldives long-haul',
  },
  {
    id: 'helicopter',
    category: 'VIP / Yatra Helicopter',
    models: 'Bell 407, Airbus H125 / H135, Agusta AW109',
    capacity: '5 – 7 Seats',
    minRateLakhs: 1.2,
    maxRateLakhs: 3.0,
    rateLabel: 'INR 1.2L – 3.0L / hr',
    cruiseSpeedKmh: 245,
    idealFor: 'Char Dham VIP yatras, dulha wedding arrivals & resort helipads',
  },
] as const;

export const CORE_SILO_PAGES: Record<string, CoreSiloPageSpec> = {
  'private-jet-charter-india': {
    slug: 'private-jet-charter-india',
    title: 'Private Jet Charter India | Hire & Book Private Jets',
    metaDescription:
      'Hire on-demand private jets across India via DGCA-approved operators. Light, midsize & heavy business jets for Delhi, Mumbai, Dubai & London. Get instant quotes 24x7.',
    h1: 'Private Jet Charter & Booking in India',
    badge: 'Tier 1 Executive Aviation',
    heroImage: '/charters/jet-exterior.jpg',
    directAnswer:
      'Trip Customizer arranges on-demand private jet charters across India through DGCA-approved NSOP operators with 2 to 4 hour dispatch readiness. Choose from turboprops, light jets, midsize cabins, and long-range heavy jets departing private FBO and General Aviation Terminals in Delhi, Mumbai, Bengaluru, and Hyderabad.',
    keywords: [
      'private jet charter india',
      'private jet booking india',
      'hire private jet india',
      'private plane booking india',
      'rent a private jet india',
    ],
    comparisonHeading: 'Private Jet Categories Available for Immediate Charter in India',
    comparisonHeaders: ['Jet Category', 'Seating', 'Indicative Rate (+18% GST)', 'Best Mission Profile'],
    comparisonRows: HOURLY_BENCHMARKS.slice(0, 4).map((b) => ({
      col1: `${b.category} (${b.models})`,
      col2: b.capacity,
      col3: b.rateLabel,
      col4: b.idealFor,
    })),
    highlights: [
      {
        title: 'No Mandatory Membership Lock-In',
        desc: 'Book single one-way or round-trip missions on demand without paying upfront fleet initiation retainers.',
      },
      {
        title: 'Private FBO & GAT Terminal Lounge',
        desc: 'Bypass commercial security queues with 15-minute tarmac boarding across Delhi VIDP, Mumbai VABB, and major Indian airfields.',
      },
      {
        title: 'Passenger, Corporate & Luxury Holidays',
        desc: 'Curated strictly for executive travel, family vacations, destination weddings, and VIP pilgrimage circuits.',
      },
    ],
    faqs: [
      {
        q: 'How do I book a private jet charter in India?',
        a: 'Share your origin, destination, date, and passenger count via our 2-step Instant Quote form or WhatsApp Aviation Desk. Within 30 minutes, our team shares live tail availability, terminal timings, and an itemized all-inclusive proposal including GST.',
      },
      {
        q: 'What is the minimum advance notice required for a private jet in India?',
        a: 'Domestic charters from hubs such as Delhi, Mumbai, and Bengaluru can typically depart within 3 to 6 hours subject to parking and ATC slot clearance. International flights and defence airfields generally require 24 to 72 hours prior permissions.',
      },
      {
        q: 'Are charter invoices compliant with Indian corporate GST input rules?',
        a: 'Yes. Every passenger charter booking is executed via licensed DGCA NSOP partners with compliant 18% GST tax invoicing, manifest privacy, and optional NDAs for corporate boards and VIP travelers.',
      },
    ],
  },
  'helicopter-charter-india': {
    slug: 'helicopter-charter-india',
    title: 'Helicopter Charter & Booking India | VIP & Yatra Choppers',
    metaDescription:
      'Hire single and twin-engine helicopters in India for Char Dham Yatra, Ayodhya, Tirupati, weddings, and point-to-point executive transfers. Enquire 24x7.',
    h1: 'Helicopter Charter & VIP Booking in India',
    badge: 'Single & Twin-Engine Helicopters',
    heroImage: '/charters/vip-heli.jpg',
    directAnswer:
      'Helicopter charters in India start around INR 1.2 Lakh to 3.0 Lakh per flying hour plus 18% GST depending on single-engine or twin-engine configuration. Trip Customizer coordinates Bell 407, Airbus H125, H135, and Agusta AW109 VIP helicopters strictly for passenger travel, religious yatras, and destination wedding events.',
    keywords: [
      'helicopter booking india',
      'helicopter charter india',
      'hire helicopter india',
      'luxury helicopter charter',
      'twin engine helicopter charter india',
    ],
    comparisonHeading: 'VIP Passenger Helicopter Fleet in India',
    comparisonHeaders: ['Helicopter Model', 'Passenger Capacity', 'Indicative Rate (+18% GST)', 'Primary Operations'],
    comparisonRows: [
      {
        col1: 'Bell 407 / Airbus H125 (Single Engine)',
        col2: '5 – 6 Pax',
        col3: 'INR 1.2L – 1.8L / hr',
        col4: 'Kedarnath, Badrinath, Char Dham & hill transfers',
      },
      {
        col1: 'Airbus H130 / Robinson R66',
        col2: '4 – 6 Pax',
        col3: 'INR 1.4L – 2.1L / hr',
        col4: 'Quiet panoramic resort hops & luxury transfers',
      },
      {
        col1: 'Airbus H135 / Agusta AW109 (Twin Engine)',
        col2: '6 – 7 Pax',
        col3: 'INR 2.4L – 3.5L / hr',
        col4: 'Mumbai–Pune, VIP corporate & night-IFR capable routes',
      },
    ],
    highlights: [
      {
        title: 'Himalayan & Pilgrimage Specialists',
        desc: 'Dedicated high-altitude mountain-rated helicopters departing Sahastradhara (Dehradun) and Phata/Sersi for Char Dham & Do Dham yatras.',
      },
      {
        title: 'Resort, Helipad & Wedding Approvals',
        desc: 'End-to-end District Collector, police, fire, and DGCA landing NOC coordination for temporary wedding or resort helipads.',
      },
      {
        title: 'Exclusively Passenger & VIP Leisure Missions',
        desc: 'All helicopter operations are reserved purely for executive commutes, leisure tourism, temple darshan yatras, and wedding ceremonies.',
      },
    ],
    faqs: [
      {
        q: 'Can helicopters fly at night in India?',
        a: 'Single-engine helicopters operate strictly from sunrise to sunset under visual flight rules (VFR). Twin-engine IFR-certified helicopters such as the Agusta AW109 or Airbus H135 can operate at night between equipped, night-approved helipads and airports.',
      },
      {
        q: 'How much luggage is permitted on a 6-seater helicopter?',
        a: 'Due to strict weight-and-balance limits—especially on high-altitude Char Dham sectors—passengers are usually permitted 5 to 10 kg of soft duffel luggage per person alongside overall passenger weight declarations.',
      },
    ],
  },
  'corporate-jet-charter': {
    slug: 'corporate-jet-charter',
    title: 'Corporate Jet Charter & Executive Rental India | TC Aviation',
    metaDescription:
      'Multi-city corporate private jet rental and executive roadshow charters across India & Dubai. High-speed Wi-Fi cabins, NDA privacy, and 18% GST billing.',
    h1: 'Corporate & Executive Private Jet Charter India',
    badge: 'B2B Roadshows & CXO Travel',
    heroImage: '/charters/jet-cabin.jpg',
    directAnswer:
      'Corporate private jet charter in India enables boards, founders, and deal teams to cover up to four Indian cities in a single business day without commercial flight delays. Trip Customizer pairs stand-up cabins like the Hawker 850XP, Citation XLS+, and Legacy 650 with confidential FBO boarding and centralized corporate GST billing.',
    keywords: [
      'corporate jet rental india',
      'executive jet charter india',
      'business jet charter india',
      'air charter services india',
    ],
    comparisonHeading: 'Executive Corporate Aircraft Comparison',
    comparisonHeaders: ['Corporate Aircraft', 'Boardroom Seating', 'Non-Stop Endurance', 'Indicative Rate (+18% GST)'],
    comparisonRows: [
      {
        col1: 'Citation CJ2+ / Phenom 300E',
        col2: '6 – 7 Execs',
        col3: '3.5 – 4 hrs (Domestic)',
        col4: 'INR 2.5L – 4.0L / hr',
      },
      {
        col1: 'Citation XLS+ / Hawker 850XP',
        col2: '8 – 9 Execs (Stand-up)',
        col3: '4.5 – 5.5 hrs (India–Dubai)',
        col4: 'INR 4.0L – 6.5L / hr',
      },
      {
        col1: 'Challenger 350 / Legacy 650',
        col2: '9 – 13 Execs',
        col3: '6.5 – 7.5 hrs (Europe / SG)',
        col4: 'INR 7.0L – 12.5L / hr',
      },
    ],
    highlights: [
      {
        title: 'Multi-City Plant & IPO Roadshows',
        desc: 'Land directly into industrial airstrips and tier-2 cities (Jamshedpur, Mundra, Hosur, Pantnagar) unreachable by commercial widebodies.',
      },
      {
        title: 'Absolute Boardroom Confidentiality',
        desc: 'Signed non-disclosure protocols, discreet passenger manifests, and direct ramp-side vehicle transfers at GAT terminals.',
      },
      {
        title: 'Consolidated Corporate GST Billing',
        desc: 'Single itemized invoice covering flying hours, ground handling, watch-hour extensions, and crew standby.',
      },
    ],
    faqs: [
      {
        q: 'Why choose charter over commercial business class for leadership teams?',
        a: 'When 5 to 12 executives travel together across multiple cities in 24 to 48 hours, charter eliminates overnight hotel stays, missed connections, and airport wait times while turning cabin time into private working meetings.',
      },
      {
        q: 'Do corporate aircraft offer in-flight conference tables and catering?',
        a: 'Yes. Midsize and heavy corporate jets feature foldout dining/conference tables, club seating, enclosed washrooms, satellite connectivity on select tails, and tailored onboard executive catering.',
      },
    ],
  },
  memberships: {
    slug: 'memberships',
    title: 'Private Jet Membership & Jet Card India | Trip Customizer',
    metaDescription:
      'Compare flexible prepaid Jet Cards and Private Jet Memberships in India. Locked hourly rates, guaranteed aircraft notice & zero empty positioning on select blocks.',
    h1: 'Private Jet Membership & Jet Card Programs India',
    badge: 'Flexible Flying Hour Blocks',
    heroImage: '/charters/citation-xls-tarmac.jpg',
    directAnswer:
      'Trip Customizer Jet Card memberships offer frequent flyers 25-hour and 50-hour prepaid flight blocks in India with predictable fixed hourly benchmarks, priority 12-hour tail dispatch, and access across turboprops, light jets, midsize cabins, and heavy international aircraft—or zero-commitment pay-as-you-fly charters.',
    keywords: [
      'private jet membership india',
      'jet card india',
      'on demand private jet india',
    ],
    comparisonHeading: 'On-Demand Pay-As-You-Fly vs Prepaid Jet Card India',
    comparisonHeaders: ['Program Tier', 'Hour Commitment', 'Notice Guarantee', 'Ideal Flyer Profile'],
    comparisonRows: [
      {
        col1: 'On-Demand Charter (BookMyJet Model)',
        col2: 'Zero Lock-In (Per Trip)',
        col3: '2 – 6 Hours Subject to Slot',
        col4: 'Occasional family, wedding & leisure charters',
      },
      {
        col1: 'TC Select Jet Card (25 Hrs)',
        col2: '25 Flying Hours / Yr',
        col3: 'Priority 12-Hr Domestic Callout',
        col4: 'Founders, CXOs & interstate family offices',
      },
      {
        col1: 'TC Corporate Block (50+ Hrs)',
        col2: '50 – 100 Hours / Yr',
        col3: 'Fixed Rate Protection + Multi-User',
        col4: 'Enterprise boards & multi-city teams',
      },
    ],
    highlights: [
      {
        title: 'No Single-Aircraft Ownership Liability',
        desc: 'Fly a Pilatus PC-12 into Dehradun one weekend and a Legacy 650 to Dubai the next without maintenance, hangar, or crew payroll.',
      },
      {
        title: 'Dual Access: On-Demand OR Card',
        desc: 'Start with pay-per-flight on-demand bookings and upgrade unused value toward a structured flying-hour membership block anytime.',
      },
      {
        title: 'Priority Festival & Wedding Peak Protection',
        desc: 'Peak wedding and Diwali dates lock fleet inventory quickly; Jet Card holders receive first priority on parked Indian NSOP tails.',
      },
    ],
    faqs: [
      {
        q: 'How is Trip Customizer Membership different from global multi-crore jet programs?',
        a: 'Global subscription models require steep USD initiation fees meant mostly for transoceanic flying. Our India Jet Card tiers focus on INR transparency, domestic-plus-Dubai coverage, and flexible cabin switching between helicopters, light jets, and heavy jets.',
      },
      {
        q: 'Do unused Jet Card hours expire?',
        a: 'Standard 25-hour and 50-hour flight blocks remain valid for 12 months with flexible rollover options on renewal.',
      },
    ],
  },
  'get-quote': {
    slug: 'get-quote',
    title: 'Get Instant Private Jet Charter Quote | 24x7 India Desk',
    metaDescription:
      'Request an all-inclusive private jet or helicopter charter quote in 30 minutes. Compare 2–3 verified aircraft tails with transparent hourly breakdowns & GST.',
    h1: 'Get an Instant Private Jet & Helicopter Quote',
    badge: '30-Minute Tail Options & Breakdown',
    heroImage: '/charters/falcon-2000-flight.jpg',
    directAnswer:
      'Submit your departure city, arrival airport, preferred date, and passenger count to receive 2 to 3 live DGCA-approved aircraft options within 30 minutes. Quotes clearly separate flying hours, repositioning (if any), airport FBO handling, crew stay, and 18% GST with zero hidden broker surprises.',
    keywords: [
      'book private jet in india',
      'private jet charter quote india',
      'charter flight booking india',
    ],
    comparisonHeading: 'What Every Trip Customizer Charter Quote Includes',
    comparisonHeaders: ['Quote Component', 'Pricing Treatment', 'Transparency Guarantee', 'Notes'],
    comparisonRows: [
      {
        col1: 'Aircraft Flying Hours',
        col2: 'Category Hourly Rate',
        col3: 'Guaranteed Block Time Range',
        col4: 'Calculated strictly airport-to-airport',
      },
      {
        col1: 'FBO / GAT Terminal Handling',
        col2: 'Actual Airport / Handler Fee',
        col3: 'Itemized Pre-Flight',
        col4: 'Includes private lounge & tarmac transfer',
      },
      {
        col1: 'Repositioning / Ferry Leg',
        col2: 'Zero when Local Base Matches',
        col3: 'Clearly Separated',
        col4: 'We match closest based tail in DEL/BOM/BLR/HYD',
      },
      {
        col1: 'Applicable Taxes',
        col2: '18% GST (NSOP Compliant)',
        col3: 'Tax Invoice Issued',
        col4: 'Full ITC documentation for companies',
      },
    ],
    highlights: [
      {
        title: '24x7 Priority WhatsApp Dispatch',
        desc: 'Direct coordination at +91 7408763401 for urgent same-day takeoffs and multi-leg itineraries.',
      },
      {
        title: 'Tail Photos & Age Verification Shared',
        desc: 'Review actual cabin photos, seating floorplan, year of refurbishment, and AOC operator credentials before confirming.',
      },
      {
        title: 'Custom Stay & Chauffeur Bundling',
        desc: 'Pair your charter with 5-star suites, Udaipur palaces, Dubai villas, and luxury S-Class/Maybach ground transfers.',
      },
    ],
    faqs: [
      {
        q: 'What details should I keep ready when requesting a private jet quote?',
        a: 'Origin city, destination city, tentative departure date/time, round-trip return timing (or stay duration), and approximate passenger + luggage count are sufficient for an accurate initial tail sheet.',
      },
      {
        q: 'Are there any cancellation charges before signing the charter agreement?',
        a: 'Requesting aircraft options and formal itemized quotes is 100% complimentary with zero obligation.',
      },
    ],
  },
  'empty-leg-flights-india': {
    slug: 'empty-leg-flights-india',
    title: 'Empty Leg Flights India | Up to 60% Off One-Way Jets',
    metaDescription:
      'Explore live empty-leg private jet repositioning deals across Delhi, Mumbai, Agra, Jaipur, Udaipur & Bengaluru. Instant WhatsApp alerts for discounted one-way jets.',
    h1: 'Empty-Leg Private Jet Flights in India',
    badge: 'One-Way Repositioning Advantage',
    heroImage: '/charters/cj2-tarmac.jpg',
    directAnswer:
      'Empty-leg flights occur when a private jet repositions empty between cities after or before a full charter mission, offering 40% to 75% savings versus standard round-trip rates. One-way repositioning sectors regularly open across Delhi–Agra, Delhi–Jaipur, Mumbai–Goa, Udaipur–Delhi, and Bengaluru corridors.',
    keywords: [
      'empty leg flights india',
      'empty leg private jet india',
      'cheap private jet charter india',
      'one way private jet cost india',
    ],
    comparisonHeading: 'Active Illustrative Empty-Leg Sectors Across India',
    comparisonHeaders: ['Sector Corridor', 'Aircraft Options', 'Indicative Empty-Leg Range', 'Schedule Flexibility'],
    comparisonRows: [
      {
        col1: 'New Delhi ↔ Agra / Jaipur',
        col2: 'Citation CJ2+ / Pilatus PC-12 / King Air B200',
        col3: 'INR 1.0L – 2.0L* per flight',
        col4: 'Fixed repositioning date window',
      },
      {
        col1: 'New Delhi ↔ Udaipur / Jodhpur',
        col2: 'Pilatus PC-12 / Citation XLS',
        col3: 'INR 1.5L – 2.2L* per flight',
        col4: 'Same-day / morning slots',
      },
      {
        col1: 'Mumbai ↔ Goa / Pune',
        col2: 'Citation CJ2+ / XLS / Falcon 2000',
        col3: 'INR 1.8L – 3.5L* per flight',
        col4: 'Weekend repositioning surges',
      },
      {
        col1: 'Bengaluru / Nagpur ↔ South Hubs',
        col2: 'Citation XLS / Midsize Jet',
        col3: 'INR 2.0L – 4.0L* per flight',
        col4: 'Ferry alignment required',
      },
    ],
    highlights: [
      {
        title: 'Whole-Aircraft Savings on One-Way Hops',
        desc: 'Book the entire private cabin—not just per seat—whenever an operator tail moves empty between bases.',
      },
      {
        title: 'Real-Time WhatsApp Alert List',
        desc: 'Empty legs confirm 24 to 72 hours ahead. Join our VIP WhatsApp broadcast to receive unannounced routes first.',
      },
      {
        title: 'Backup Full-Charter Protection Option',
        desc: 'If a primary client reschedules an empty-leg tail, our desk offers immediate alternative aircraft options at preferred partner rates.',
      },
    ],
    faqs: [
      {
        q: 'How do empty leg flights work in India?',
        a: 'When an aircraft drops passengers in a destination city like Udaipur or Goa and must return to its home hangar in Delhi or Mumbai empty, travelers can book that one-way ferry leg at up to 50%–75% off standard charter rates.',
      },
      {
        q: 'Can I choose any departure time on an empty-leg booking?',
        a: 'Usually the operator provides a narrow 2 to 4 hour time window aligned with the aircraft’s primary schedule, with partial flexibility subject to hangar and parking rules.',
      },
    ],
  },
  'char-dham-helicopter': {
    slug: 'char-dham-helicopter',
    title: 'Char Dham Helicopter Yatra 2026–27 | VIP Kedarnath & Badrinath',
    metaDescription:
      'Book private VIP Char Dham & Do Dham helicopter tours from Dehradun. Dedicated 5–6 seat Bell 407 / H125 choppers, VIP darshan, stays & Ayodhya charters.',
    h1: 'Char Dham & VIP Pilgrimage Helicopter Charters',
    badge: 'Sahastradhara (Dehradun) Hub',
    heroImage: '/destinations/char-dham.jpg',
    directAnswer:
      'Private Char Dham Yatra helicopter charters from Dehradun (Sahastradhara) cover Yamunotri, Gangotri, Kedarnath, and Badrinath in 4 to 5 days—or Do Dham (Kedarnath & Badrinath) in a single day—with VIP darshan coordination, mountain-rated Bell 407 / Airbus H125 helicopters, and luxury hotel stays exclusively for pilgrim families.',
    keywords: [
      'char dham yatra by helicopter',
      'char dham helicopter package price',
      'kedarnath helicopter booking',
      'do dham yatra by helicopter',
      'ayodhya helicopter booking',
    ],
    comparisonHeading: 'Char Dham & Sacred Yatra Helicopter Programs',
    comparisonHeaders: ['Sacred Circuit', 'Duration', 'Typical Helicopter', 'Indicative Charter Range (+GST)'],
    comparisonRows: [
      {
        col1: 'Do Dham VIP Private Charter (Kedarnath + Badrinath)',
        col2: '1 Same-Day or 2D / 1N',
        col3: 'Bell 407 / Airbus H125 (5–6 Pax)',
        col4: 'INR 4.5L – 7.5L (Full Chopper)',
      },
      {
        col1: 'Full Char Dham Private Yatra (4 Dhams ex-Dehradun)',
        col2: '5 Days / 4 Nights',
        col3: 'Dedicated 5–6 Seat Helicopter',
        col4: 'INR 11.5L – 16.5L (All-In Group)',
      },
      {
        col1: 'Ayodhya Ram Mandir + Varanasi Private Jet + Heli',
        col2: '1 – 2 Days ex-DEL/BOM',
        col3: 'King Air B200 / PC-12 / Citation CJ2+',
        col4: 'Custom Package Quote on Enquiry',
      },
    ],
    highlights: [
      {
        title: 'Senior-Citizen Friendly VIP Palki & Darshan Assist',
        desc: 'On-ground shrine escorts, temple priority darshan passes (per temple board rules), and direct vehicle access near helipads.',
      },
      {
        title: 'Dedicated Family Helicopter vs Seat-Sharing',
        desc: 'Reserve the entire 5–6 passenger helicopter privately for your family so schedules remain flexible and private.',
      },
      {
        title: 'Combine Private Jet to Dehradun + Helicopter Upward',
        desc: 'Fly nonstop from Mumbai, Bengaluru, Hyderabad, or Ahmedabad into Jolly Grant Airport (VIDN) before transitioning straight to Sahastradhara.',
      },
    ],
    faqs: [
      {
        q: 'When is the best season to book Char Dham helicopter charters?',
        a: 'The yatra window runs from May to June (pre-monsoon) and September to October (post-monsoon autumn). Private whole-chopper blocks should ideally be reserved 3 to 6 weeks in advance.',
      },
      {
        q: 'Can Trip Customizer arrange private jets into Ayodhya, Tirupati, and Shirdi too?',
        a: 'Yes. Turboprops such as the Pilatus PC-12 and King Air B200 plus light jets fly directly into Maharishi Valmiki Airport Ayodhya (VEAY), Tirupati (VOTP), and Shirdi (VASD).',
      },
    ],
  },
  'wedding-private-jet': {
    slug: 'wedding-private-jet',
    title: 'Wedding Private Jet & Helicopter Charter India | Baraat & Guests',
    metaDescription:
      'Hire dulha helicopters, flower-dropping choppers & 50–180 guest wedding charter planes for Udaipur, Jaipur, Goa & Jaisalmer destination weddings.',
    h1: 'Destination Wedding Private Jet & Helicopter Charters',
    badge: 'Baraat Choppers & Guest Airliners',
    heroImage: '/charters/wedding-jet.jpg',
    directAnswer:
      'Trip Customizer coordinates grand wedding aviation across Udaipur, Jaipur, Jodhpur, Jaisalmer, and Goa—offering dulha helicopter arrivals, aerial rose-petal flower showers, bride-groom private jets, and full 70 to 180-seat group airliners (ATR 72, Airbus A320) with custom headrest branding and tarmac hospitality.',
    keywords: [
      'private jet for wedding india',
      'dulha helicopter booking price',
      'helicopter for wedding in india',
      'destination wedding charter udaipur',
      'group charter flight for wedding',
    ],
    comparisonHeading: 'Destination Wedding Aircraft & Helicopter Solutions',
    comparisonHeaders: ['Wedding Aviation Service', 'Capacity', 'Indicative Benchmark (+18% GST)', 'Popular Wedding Cities'],
    comparisonRows: [
      {
        col1: 'Dulha Arrival & Baraat Helicopter (Bell 407 / R66)',
        col2: '3 – 5 VIPs',
        col3: 'INR 1.8L – 4.5L / Event Block',
        col4: 'Jaipur, Udaipur, Delhi NCR, Lucknow, Punjab',
      },
      {
        col1: 'Aerial Rose-Petal Flower Dropping Chopper',
        col2: 'Crew + Coordinator',
        col3: 'INR 1.5L – 3.2L per Event',
        col4: 'Farmhouses, palaces & coastal forts',
      },
      {
        col1: 'Family & Couple Private Jet (Citation XLS / PC-12)',
        col2: '6 – 9 VIPs',
        col3: 'INR 2.0L – 5.5L / hr',
        col4: 'Mumbai / Delhi ↔ Udaipur, Jodhpur, Goa',
      },
      {
        col1: 'Guest Charter Airliner (ATR 72 / Airbus A320)',
        col2: '70 – 180 Guests',
        col3: 'INR 18L – 45L+ per Sector',
        col4: 'Multi-family group departures ex-DEL/BOM',
      },
    ],
    highlights: [
      {
        title: 'District Collector & Temporary Helipad Permissions',
        desc: 'We handle civil aviation, local District Magistrate, police, fire-tender, and land-owner NOC clearances (2–4 weeks lead time required).',
      },
      {
        title: 'Custom Monsoon-Proof Wedding Headrests & Welcome Boxes',
        desc: 'Optional personalized boarding passes, custom cabin headrest covers, and champagne welcome kits on wedding guest airliners.',
      },
      {
        title: 'Integrated Palace & Resort Fleet Sync',
        desc: 'Aircraft arrivals sync seamlessly with wedding planner hospitality desks at Taj Lake Palace, Rambagh, Fairmont, and Goa beachfront resorts.',
      },
    ],
    faqs: [
      {
        q: 'How far in advance should a wedding dulha helicopter or group jet be booked?',
        a: 'If using a pre-approved city airport, 7–14 days is often sufficient. For temporary farmhouse, palace lawn, or resort helipads requiring District Collector and police NOCs, book at least 3 to 4 weeks before the wedding date.',
      },
      {
        q: 'Is aerial flower dropping permitted at outdoor wedding venues?',
        a: 'Yes, outside restricted airspace and airport funnel zones, flower dropping via helicopter is permitted with local administrative and police clearances arranged through our ground team.',
      },
    ],
  },
};

export const CHARTER_ROUTES: CharterRouteSpec[] = [
  // A. TOP DOMESTIC MONEY ROUTES (12)
  {
    slug: 'delhi-to-mumbai-private-jet',
    title: 'Delhi to Mumbai Private Jet Charter | Flight Time & Cost',
    metaDescription:
      'Book Delhi (VIDP) to Mumbai (VABB) private jet charter in 2h 05m. Light, midsize & heavy jets with private FBO terminals, aircraft comparison & instant quote.',
    h1: 'Delhi to Mumbai Private Jet Charter',
    directAnswer:
      'A private jet from New Delhi (VIDP) to Mumbai (VABB) takes approximately 2 hours 05 minutes. On-demand charter pricing typically ranges from INR 5.5 Lakh on a Light Jet to INR 9.5–14 Lakh on Midsize and Heavy business jets (+18% GST), departing directly via private FBO/GAT terminals.',
    tier: 'domestic',
    fromCity: 'New Delhi',
    fromTerminal: 'Indira Gandhi International Airport (VIDP) — General Aviation Terminal',
    toCity: 'Mumbai',
    toTerminal: 'Chhatrapati Shivaji Maharaj Intl (VABB) — Terminal 2 GA / Private Lounge',
    flightTime: '2h 05m',
    distanceKm: '1,150 km',
    recommendedCategory: 'Midsize Jet (Citation XLS+ / Hawker 850XP)',
    indicativeRange: 'INR 5.5L – 14.0L* (+18% GST)',
    keywords: ['delhi to mumbai private jet price', 'delhi to mumbai charter flight'],
    aircraftOptions: [
      { category: 'Light Jet', models: 'Citation CJ2+ / Phenom 300E', capacity: '6 – 7 Seats', flightTime: '2h 15m', indicativePrice: 'INR 5.5L – 7.5L' },
      { category: 'Midsize Jet', models: 'Learjet 45XR / Hawker 850XP / XLS+', capacity: '8 – 9 Seats', flightTime: '2h 05m', indicativePrice: 'INR 8.5L – 11.5L' },
      { category: 'Heavy Jet', models: 'Legacy 650 / Challenger 350 / Falcon 2000', capacity: '10 – 14 Seats', flightTime: '1h 55m', indicativePrice: 'INR 13.5L – 19.0L' },
    ],
    faqs: [
      { q: 'How long is a private jet flight from Delhi to Mumbai?', a: 'A nonstop light or midsize business jet completes Delhi (VIDP) to Mumbai (VABB) in roughly 2 hours to 2 hours 15 minutes.' },
      { q: 'Which terminal do private jets use in Delhi and Mumbai?', a: 'In Delhi, charters use the dedicated General Aviation Terminal (GAT) near T3; in Mumbai, passengers board via the VABB General Aviation private lounge.' },
    ],
  },
  {
    slug: 'mumbai-to-delhi-private-jet',
    title: 'Mumbai to Delhi Private Jet Charter | Executive Quotes 24x7',
    metaDescription:
      'Hire a private jet from Mumbai (VABB) to New Delhi (VIDP) in ~2 hours. Compare Citation CJ2+, Hawker 850XP & Falcon 2000 options via DGCA-approved operators.',
    h1: 'Mumbai to Delhi Private Jet Charter',
    directAnswer:
      'Flying private from Mumbai (VABB) to New Delhi (VIDP) takes 2 hours 00 minutes to 2 hours 15 minutes depending on jet class. Both airports maintain dedicated General Aviation terminals with immediate tarmac transfers and multiple parked base aircraft ready in 3 hours.',
    tier: 'domestic',
    fromCity: 'Mumbai',
    fromTerminal: 'VABB General Aviation (GA) Private Terminal, Kalina',
    toCity: 'New Delhi',
    toTerminal: 'VIDP General Aviation Terminal (GAT)',
    flightTime: '2h 05m',
    distanceKm: '1,150 km',
    recommendedCategory: 'Midsize Jet (Hawker 850XP / Citation XLS+)',
    indicativeRange: 'INR 5.5L – 14.0L* (+18% GST)',
    keywords: ['mumbai to delhi private jet charter', 'mumbai to delhi charter plane'],
    aircraftOptions: [
      { category: 'Light Jet', models: 'Citation CJ2+ / Phenom 300E', capacity: '6 – 7 Seats', flightTime: '2h 15m', indicativePrice: 'INR 5.5L – 7.5L' },
      { category: 'Midsize Jet', models: 'Hawker 850XP / Citation XLS+', capacity: '8 – 9 Seats', flightTime: '2h 05m', indicativePrice: 'INR 8.5L – 11.5L' },
      { category: 'Heavy Jet', models: 'Legacy 650 / Falcon 2000', capacity: '10 – 13 Seats', flightTime: '1h 55m', indicativePrice: 'INR 13.5L – 18.5L' },
    ],
    faqs: [
      { q: 'Is same-day return possible on Mumbai–Delhi private charters?', a: 'Yes. Executives regularly depart Mumbai at 08:00 AM, finish Delhi meetings, and return to Mumbai the same evening with only nominal crew standby.' },
    ],
  },
  {
    slug: 'delhi-to-goa-private-jet',
    title: 'Delhi to Goa Private Jet Cost & Booking (Mopa & Dabolim)',
    metaDescription:
      'Nonstop Delhi to Goa private jet charter landing at Mopa (GOX) or Dabolim (GOI) in 2h 20m. Light, midsize & family heavy jets with luxury resort transfers.',
    h1: 'Delhi to Goa Private Jet Charter',
    directAnswer:
      'A nonstop private jet flight from New Delhi (VIDP) to Goa—either Manohar International Airport Mopa (VOGA) in North Goa or Dabolim (VOGO)—takes approximately 2 hours 20 minutes. Indicative whole-aircraft charters start around INR 7.0 Lakh to 16.0 Lakh (+18% GST).',
    tier: 'domestic',
    fromCity: 'New Delhi',
    fromTerminal: 'VIDP General Aviation Terminal',
    toCity: 'Goa (Mopa / Dabolim)',
    toTerminal: 'Manohar Intl Mopa (VOGA) or Dabolim Private Bay (VOGO)',
    flightTime: '2h 20m',
    distanceKm: '1,515 km',
    recommendedCategory: 'Light / Midsize Jet (Phenom 300 / Hawker 850XP)',
    indicativeRange: 'INR 7.0L – 16.0L* (+18% GST)',
    keywords: ['delhi to goa private jet cost', 'delhi to goa charter flight'],
    aircraftOptions: [
      { category: 'Light Jet', models: 'Citation CJ2+ / Phenom 300E', capacity: '6 – 7 Seats', flightTime: '2h 30m', indicativePrice: 'INR 7.0L – 9.2L' },
      { category: 'Midsize Jet', models: 'Citation XLS+ / Hawker 850XP', capacity: '8 – 9 Seats', flightTime: '2h 20m', indicativePrice: 'INR 10.0L – 13.5L' },
      { category: 'Heavy Jet', models: 'Challenger 350 / Legacy 650', capacity: '10 – 13 Seats', flightTime: '2h 10m', indicativePrice: 'INR 15.0L – 21.0L' },
    ],
    faqs: [
      { q: 'Should private jets from Delhi land at Mopa (GOX) or Dabolim (GOI)?', a: 'Mopa (VOGA) offers unrestricted civil private-jet parking slots and shorter drive times to North Goa villas (Morjim, Assagao, Candolim), whereas Dabolim (VOGO) suits South Goa resorts.' },
    ],
  },
  {
    slug: 'mumbai-to-goa-private-jet',
    title: 'Mumbai to Goa Private Jet & Helicopter Charter (55 Mins)',
    metaDescription:
      'Fly Mumbai (VABB) to Goa in 55 mins by private jet or scenic turboprop. Ideal for weekend retreats, weddings & VIP villa escapes. Get instant tail options.',
    h1: 'Mumbai to Goa Private Jet Charter',
    directAnswer:
      'Mumbai (VABB) to Goa is one of India’s quickest private aviation hops at just 55 minutes in a jet or 75 minutes in a Pilatus PC-12 / King Air 350. Whole-aircraft charter options run from INR 3.5 Lakh to 7.5 Lakh (+18% GST) depending on weekend parking availability.',
    tier: 'domestic',
    fromCity: 'Mumbai',
    fromTerminal: 'VABB General Aviation Terminal',
    toCity: 'Goa (Mopa / Dabolim)',
    toTerminal: 'Manohar Intl (VOGA) / Dabolim (VOGO)',
    flightTime: '0h 55m',
    distanceKm: '440 km',
    recommendedCategory: 'Turboprop or Light Jet (PC-12 / CJ2+)',
    indicativeRange: 'INR 3.5L – 7.5L* (+18% GST)',
    keywords: ['mumbai to goa private jet charter', 'mumbai to goa charter flight'],
    aircraftOptions: [
      { category: 'Turboprop', models: 'Pilatus PC-12 / King Air 350i', capacity: '7 – 9 Seats', flightTime: '1h 15m', indicativePrice: 'INR 3.5L – 4.8L' },
      { category: 'Light Jet', models: 'Citation CJ2+ / Phenom 300E', capacity: '6 – 7 Seats', flightTime: '0h 55m', indicativePrice: 'INR 4.5L – 6.2L' },
      { category: 'Midsize Jet', models: 'Citation XLS+ / Hawker 850XP', capacity: '8 – 9 Seats', flightTime: '0h 50m', indicativePrice: 'INR 6.5L – 8.5L' },
    ],
    faqs: [
      { q: 'Are weekend empty-leg deals common on Mumbai to Goa?', a: 'Yes, Friday outbound and Sunday return ferry legs frequently open on Citation CJ2+ and King Air turboprops.' },
    ],
  },
  {
    slug: 'bangalore-to-delhi-private-jet',
    title: 'Bangalore to Delhi Private Jet Price & Charter | VOBL–VIDP',
    metaDescription:
      'Charter a private jet from Bengaluru (VOBL / HAL) to New Delhi (VIDP) in 2h 40m. Compare Citation XLS+, Phenom 300 & Legacy 650 charter quotes.',
    h1: 'Bangalore to Delhi Private Jet Charter',
    directAnswer:
      'A private jet from Bengaluru (Kempegowda VOBL or HAL Airport VOBG) to New Delhi (VIDP) covers 1,740 km in roughly 2 hours 40 minutes. Nonstop midsize and heavy charters deliver direct executive cabin comfort with indicative rates from INR 9.0 Lakh to 18.0 Lakh (+18% GST).',
    tier: 'domestic',
    fromCity: 'Bengaluru',
    fromTerminal: 'Kempegowda Intl (VOBL) FBO / HAL Business Aviation (VOBG)',
    toCity: 'New Delhi',
    toTerminal: 'VIDP General Aviation Terminal',
    flightTime: '2h 40m',
    distanceKm: '1,740 km',
    recommendedCategory: 'Midsize Jet (Hawker 850XP / Citation XLS+)',
    indicativeRange: 'INR 9.0L – 18.0L* (+18% GST)',
    keywords: ['bangalore to delhi private jet price', 'bengaluru delhi charter flight'],
    aircraftOptions: [
      { category: 'Light Jet', models: 'Phenom 300E / Citation CJ2+', capacity: '6 – 7 Seats', flightTime: '2h 55m', indicativePrice: 'INR 8.5L – 10.5L' },
      { category: 'Midsize Jet', models: 'Hawker 850XP / Learjet 45XR', capacity: '8 – 9 Seats', flightTime: '2h 40m', indicativePrice: 'INR 11.5L – 15.0L' },
      { category: 'Heavy Jet', models: 'Challenger 350 / Legacy 650', capacity: '10 – 13 Seats', flightTime: '2h 25m', indicativePrice: 'INR 17.0L – 24.0L' },
    ],
    faqs: [
      { q: 'Can private jets depart from HAL Airport instead of Devanahalli?', a: 'Yes, select civil general aviation movements use HAL Airport (VOBG) closer to central Bengaluru, subject to defense watch-hours and slot clearance.' },
    ],
  },
  {
    slug: 'mumbai-to-bangalore-private-jet',
    title: 'Mumbai to Bangalore Charter Flight & Private Jet Hire',
    metaDescription:
      'Fly Mumbai to Bengaluru nonstop in 90 minutes aboard Citation CJ2+, Pilatus PC-12 or Hawker 850XP. Same-day corporate returns with 18% GST invoice.',
    h1: 'Mumbai to Bangalore Private Jet Charter',
    directAnswer:
      'Private charters connect Mumbai (VABB) and Bengaluru (VOBL) in 1 hour 30 minutes aboard light or midsize jets, enabling same-day board and tech-park leadership trips. Based aircraft at both hubs keep positioning fees minimal, starting near INR 4.5 Lakh to 9.5 Lakh (+18% GST).',
    tier: 'domestic',
    fromCity: 'Mumbai',
    fromTerminal: 'VABB General Aviation Terminal',
    toCity: 'Bengaluru',
    toTerminal: 'Kempegowda Intl (VOBL) Private Lounge / HAL (VOBG)',
    flightTime: '1h 30m',
    distanceKm: '845 km',
    recommendedCategory: 'Light Jet (Citation CJ2+ / Phenom 300E)',
    indicativeRange: 'INR 4.5L – 9.5L* (+18% GST)',
    keywords: ['mumbai to bangalore charter flight', 'mumbai to bangalore private jet'],
    aircraftOptions: [
      { category: 'Turboprop', models: 'King Air 350i / Pilatus PC-12', capacity: '7 – 9 Seats', flightTime: '1h 55m', indicativePrice: 'INR 4.0L – 5.2L' },
      { category: 'Light Jet', models: 'Citation CJ2+ / Phenom 300E', capacity: '6 – 7 Seats', flightTime: '1h 30m', indicativePrice: 'INR 5.0L – 6.8L' },
      { category: 'Midsize Jet', models: 'Citation XLS+ / Hawker 850XP', capacity: '8 – 9 Seats', flightTime: '1h 25m', indicativePrice: 'INR 7.5L – 9.8L' },
    ],
    faqs: [
      { q: 'How fast can I arrange an urgent Mumbai–Bengaluru jet?', a: 'Because numerous light jets and turboprops are based in Mumbai and Bengaluru, callout notice can be as short as 3 hours.' },
    ],
  },
  {
    slug: 'delhi-to-jaipur-private-jet',
    title: 'Delhi to Jaipur Private Jet & Wedding Helicopter Charter',
    metaDescription:
      'Fly New Delhi to Jaipur (VIJP) in 45 mins via Pilatus PC-12, King Air or Citation CJ2+. Ideal for Rambagh/Fairmont weddings & executive day trips.',
    h1: 'Delhi to Jaipur Private Jet Charter',
    directAnswer:
      'New Delhi (VIDP) to Jaipur (VIJP) takes just 45 minutes by private aircraft or 70 minutes by VIP helicopter—bypassing NH-48 highway congestion. Turboprops, light jets, and empty-leg repositioning slots make it one of India’s most economical private charter routes.',
    tier: 'domestic',
    fromCity: 'New Delhi',
    fromTerminal: 'VIDP General Aviation Terminal',
    toCity: 'Jaipur',
    toTerminal: 'Jaipur International Airport (VIJP) GA Apron',
    flightTime: '0h 45m',
    distanceKm: '240 km',
    recommendedCategory: 'Turboprop or Light Jet (PC-12 / Citation CJ2+)',
    indicativeRange: 'INR 2.5L – 5.5L* (+18% GST)',
    keywords: ['delhi to jaipur private jet', 'jaipur wedding charter plane'],
    aircraftOptions: [
      { category: 'Turboprop', models: 'Pilatus PC-12 / King Air B200', capacity: '6 – 8 Seats', flightTime: '0h 55m', indicativePrice: 'INR 2.5L – 3.6L' },
      { category: 'Light Jet', models: 'Citation CJ2+ / Phenom 300', capacity: '6 – 7 Seats', flightTime: '0h 40m', indicativePrice: 'INR 3.4L – 4.8L' },
      { category: 'VIP Helicopter', models: 'Bell 407 / Agusta AW109', capacity: '5 – 6 Seats', flightTime: '1h 10m', indicativePrice: 'INR 3.2L – 5.2L' },
    ],
    faqs: [
      { q: 'Can wedding choppers land directly at Jaipur palace lawns?', a: 'Yes, select heritage palaces and farmhouses allow direct helicopter landings once District Collector and police NOCs are secured 2–4 weeks prior.' },
    ],
  },
  {
    slug: 'mumbai-to-udaipur-private-jet',
    title: 'Mumbai to Udaipur Private Jet Cost | Luxury Wedding Charters',
    metaDescription:
      'Fly Mumbai (VABB) to Udaipur (VAUD) nonstop in 1h 15m. Charter Pilatus PC-12, Citation XLS or ATR 72 guest planes for Lake Palace & Oberoi weddings.',
    h1: 'Mumbai to Udaipur Private Jet Charter',
    directAnswer:
      'A private jet from Mumbai (VABB) to Udaipur Maharana Pratap Airport (VAUD) takes 1 hour 15 minutes. Ideal for royal destination weddings and luxury family getaways, options span Pilatus PC-12 turboprops, Citation XLS midsize jets, and 70-seat ATR guest charters.',
    tier: 'domestic',
    fromCity: 'Mumbai',
    fromTerminal: 'VABB General Aviation Terminal',
    toCity: 'Udaipur',
    toTerminal: 'Maharana Pratap Airport (VAUD) VIP / Charter Apron',
    flightTime: '1h 15m',
    distanceKm: '630 km',
    recommendedCategory: 'Light / Midsize Jet or PC-12',
    indicativeRange: 'INR 3.8L – 8.5L* (+18% GST)',
    keywords: ['mumbai to udaipur private jet cost', 'udaipur wedding charter flight'],
    aircraftOptions: [
      { category: 'Turboprop', models: 'Pilatus PC-12 / King Air 350i', capacity: '7 – 9 Seats', flightTime: '1h 30m', indicativePrice: 'INR 3.8L – 5.0L' },
      { category: 'Light Jet', models: 'Citation CJ2+ / Phenom 300E', capacity: '6 – 7 Seats', flightTime: '1h 15m', indicativePrice: 'INR 4.8L – 6.5L' },
      { category: 'Midsize Jet', models: 'Citation XLS+ / Hawker 850XP', capacity: '8 – 9 Seats', flightTime: '1h 10m', indicativePrice: 'INR 7.2L – 9.2L' },
    ],
    faqs: [
      { q: 'Is night parking available at Udaipur airport for wedding jets?', a: 'Udaipur parking slots fill rapidly during peak November–February wedding dates; advance parking clearance guarantees overnight or drop-and-go slots.' },
    ],
  },
  {
    slug: 'delhi-to-dehradun-private-jet',
    title: 'Delhi to Dehradun Private Jet & Char Dham Helicopter Connection',
    metaDescription:
      'Fly Delhi to Dehradun (VIDN) in 45 minutes by private jet or turboprop with seamless Sahastradhara helicopter transfer for Kedarnath, Mussoorie & Rishikesh.',
    h1: 'Delhi to Dehradun Private Jet Charter',
    directAnswer:
      'New Delhi (VIDP) to Dehradun Jolly Grant Airport (VIDN) takes 45 minutes via Pilatus PC-12, King Air 350, or Citation CJ2+. Travelers connect straight into Mussoorie, Rishikesh luxury retreats, or Sahastradhara Char Dham helicopter departures.',
    tier: 'domestic',
    fromCity: 'New Delhi',
    fromTerminal: 'VIDP General Aviation Terminal',
    toCity: 'Dehradun',
    toTerminal: 'Jolly Grant Airport (VIDN) / Sahastradhara Helipad Connect',
    flightTime: '0h 45m',
    distanceKm: '215 km',
    recommendedCategory: 'Turboprop (Pilatus PC-12 / King Air 350)',
    indicativeRange: 'INR 2.6L – 5.0L* (+18% GST)',
    keywords: ['delhi to dehradun private jet', 'dehradun charter flight'],
    aircraftOptions: [
      { category: 'Turboprop', models: 'King Air B200 / Pilatus PC-12', capacity: '6 – 8 Seats', flightTime: '0h 50m', indicativePrice: 'INR 2.6L – 3.8L' },
      { category: 'Light Jet', models: 'Citation CJ2+ / Phenom 300', capacity: '6 – 7 Seats', flightTime: '0h 40m', indicativePrice: 'INR 3.5L – 4.9L' },
      { category: 'VIP Helicopter', models: 'Airbus H135 / Agusta AW109', capacity: '5 – 6 Seats', flightTime: '1h 05m', indicativePrice: 'INR 3.4L – 5.4L' },
    ],
    faqs: [
      { q: 'Can you sync a Delhi–Dehradun jet directly with a Char Dham helicopter?', a: 'Yes, we time your arrival into Jolly Grant (VIDN) with dedicated road transfer to Sahastradhara so your mountain yatra starts seamlessly.' },
    ],
  },
  {
    slug: 'hyderabad-to-delhi-private-jet',
    title: 'Hyderabad to Delhi Private Jet Charter | Shamshabad–VIDP',
    metaDescription:
      'Direct private jet charter from Hyderabad (VOHS / Begumpet) to New Delhi (VIDP) in 2h 10m. Executive jets & VIP group cabins with corporate GST compliance.',
    h1: 'Hyderabad to Delhi Private Jet Charter',
    directAnswer:
      'Hyderabad (Rajiv Gandhi Intl VOHS or Begumpet VOHY) to New Delhi (VIDP) takes approximately 2 hours 10 minutes aboard a midsize or light jet. Direct corporate charters avoid multi-hour airport delays for pharma, tech, and infrastructure leadership teams.',
    tier: 'domestic',
    fromCity: 'Hyderabad',
    fromTerminal: 'Rajiv Gandhi Intl (VOHS) GA Apron / Begumpet (VOHY)',
    toCity: 'New Delhi',
    toTerminal: 'VIDP General Aviation Terminal',
    flightTime: '2h 10m',
    distanceKm: '1,260 km',
    recommendedCategory: 'Midsize Jet (Hawker 850XP / Learjet 45XR)',
    indicativeRange: 'INR 6.5L – 13.5L* (+18% GST)',
    keywords: ['hyderabad to delhi private jet', 'charter flight hyderabad'],
    aircraftOptions: [
      { category: 'Light Jet', models: 'Phenom 300E / Citation CJ2+', capacity: '6 – 7 Seats', flightTime: '2h 20m', indicativePrice: 'INR 6.5L – 8.5L' },
      { category: 'Midsize Jet', models: 'Hawker 850XP / Citation XLS+', capacity: '8 – 9 Seats', flightTime: '2h 10m', indicativePrice: 'INR 9.5L – 12.5L' },
      { category: 'Heavy Jet', models: 'Legacy 650 / Challenger 350', capacity: '10 – 13 Seats', flightTime: '2h 00m', indicativePrice: 'INR 14.5L – 19.5L' },
    ],
    faqs: [
      { q: 'Can civil charters still operate from Begumpet Airport (VOHY)?', a: 'Begumpet handles select general aviation and VIP training/charter operations subject to specific ATC approvals; VOHS Shamshabad operates 24x7 GA movements.' },
    ],
  },
  {
    slug: 'delhi-to-srinagar-private-jet',
    title: 'Delhi to Srinagar Private Jet Charter | Luxury Kashmir Holidays',
    metaDescription:
      'Fly New Delhi to Srinagar (VISR) nonstop in 85 minutes by private jet or Pilatus PC-12. Bespoke Gulmarg, Pahalgam & houseboat luxury escapes.',
    h1: 'Delhi to Srinagar Private Jet Charter',
    directAnswer:
      'A private flight from New Delhi (VIDP) to Srinagar International Airport (VISR) takes 1 hour 25 minutes. High-performance turboprops and midsize business jets carry family ski and winter wardrobes straight into Kashmir with Chauffeur transfers to Gulmarg and Dal Lake.',
    tier: 'domestic',
    fromCity: 'New Delhi',
    fromTerminal: 'VIDP General Aviation Terminal',
    toCity: 'Srinagar (Kashmir)',
    toTerminal: 'Sheikh ul-Alam Intl Airport (VISR) Civil Enclave',
    flightTime: '1h 25m',
    distanceKm: '645 km',
    recommendedCategory: 'Pilatus PC-12 or Citation XLS+',
    indicativeRange: 'INR 4.5L – 9.8L* (+18% GST)',
    keywords: ['delhi to srinagar private jet', 'srinagar charter flight'],
    aircraftOptions: [
      { category: 'Turboprop', models: 'Pilatus PC-12 / King Air 350i', capacity: '7 – 9 Seats', flightTime: '1h 40m', indicativePrice: 'INR 4.5L – 6.0L' },
      { category: 'Light Jet', models: 'Phenom 300E / Citation CJ2+', capacity: '6 – 7 Seats', flightTime: '1h 25m', indicativePrice: 'INR 5.8L – 7.8L' },
      { category: 'Midsize Jet', models: 'Citation XLS+ / Hawker 900XP', capacity: '8 – 9 Seats', flightTime: '1h 20m', indicativePrice: 'INR 8.2L – 10.8L' },
    ],
    faqs: [
      { q: 'Are special permits needed to land a private jet in Srinagar?', a: 'Because Srinagar is a joint-user airfield, our dispatch team secures defence/AOC watch-hour clearances at least 48 hours ahead (longer for foreign passport holders).' },
    ],
  },
  {
    slug: 'ahmedabad-to-mumbai-private-jet',
    title: 'Ahmedabad to Mumbai Private Jet Charter | VAAH–VABB (60 Mins)',
    metaDescription:
      'Charter a private jet from Ahmedabad (VAAH) to Mumbai (VABB) in 1 hour. Same-day diamond, industrial & corporate executive returns. Enquire 24x7.',
    h1: 'Ahmedabad to Mumbai Private Jet Charter',
    directAnswer:
      'Flying private between Ahmedabad (VAAH) and Mumbai (VABB) takes 55 to 65 minutes, making it a high-frequency corporate shuttle for Gujarat business groups. Based turboprops and light jets regularly operate day-return schedules with zero overnight crew stay.',
    tier: 'domestic',
    fromCity: 'Ahmedabad',
    fromTerminal: 'Sardar Vallabhbhai Patel Intl (VAAH) GA Bay',
    toCity: 'Mumbai',
    toTerminal: 'VABB General Aviation Terminal',
    flightTime: '1h 00m',
    distanceKm: '440 km',
    recommendedCategory: 'Turboprop or Light Jet',
    indicativeRange: 'INR 3.4L – 6.8L* (+18% GST)',
    keywords: ['ahmedabad to mumbai private jet', 'private jet ahmedabad'],
    aircraftOptions: [
      { category: 'Turboprop', models: 'King Air B200 / 350i / PC-12', capacity: '6 – 9 Seats', flightTime: '1h 15m', indicativePrice: 'INR 3.4L – 4.5L' },
      { category: 'Light Jet', models: 'Citation CJ2+ / Phenom 300E', capacity: '6 – 7 Seats', flightTime: '0h 55m', indicativePrice: 'INR 4.4L – 6.2L' },
      { category: 'Midsize Jet', models: 'Learjet 45XR / Hawker 850XP', capacity: '8 – 9 Seats', flightTime: '0h 50m', indicativePrice: 'INR 6.4L – 8.5L' },
    ],
    faqs: [
      { q: 'Can you also pick up from Surat, Rajkot, or Vadodara to Mumbai?', a: 'Yes, short hops across Surat (VASU), Vadodara (VABO), Rajkot, Jamnagar, and Mundra to Mumbai run frequently on King Air 350 and Citation jets.' },
    ],
  },

  // A2. MAJOR INDIAN CITY CHARTER HUBS (9)
  ...[
    {
      slug: 'private-jet-charter-delhi',
      city: 'Delhi NCR',
      airport: 'Indira Gandhi Intl (VIDP) — Dedicated General Aviation Terminal',
      models: 'King Air 350, Citation CJ2+, Hawker 850XP, Legacy 650, Bell 407',
      routes: 'Mumbai, Dubai, London, Jaipur, Udaipur, Dehradun, Ayodhya',
      kw: 'private jet charter delhi',
    },
    {
      slug: 'private-jet-rental-mumbai',
      city: 'Mumbai',
      airport: 'Chhatrapati Shivaji Maharaj Intl (VABB) — Kalina GA Lounge',
      models: 'Phenom 300E, Citation XLS+, Challenger 605, Falcon 2000, AW109',
      routes: 'Delhi, Dubai, Goa, Udaipur, London, Maldives, Bengaluru',
      kw: 'private jet rental mumbai',
    },
    {
      slug: 'private-jet-hire-bangalore',
      city: 'Bengaluru',
      airport: 'Kempegowda Intl (VOBL) & HAL Airport (VOBG)',
      models: 'Citation XLS, King Air B200, Legacy 650, Airbus H125',
      routes: 'Delhi, Mumbai, Goa, Hyderabad, Chennai, Madurai, Singapore',
      kw: 'private jet hire bangalore',
    },
    {
      slug: 'charter-flight-hyderabad',
      city: 'Hyderabad',
      airport: 'Rajiv Gandhi Intl (VOHS) Shamshabad & Begumpet (VOHY)',
      models: 'Pilatus PC-12, Hawker 850XP, Learjet 45XR, Legacy 650',
      routes: 'Delhi, Mumbai, Bengaluru, Tirupati, Dubai, Goa',
      kw: 'charter flight hyderabad',
    },
    {
      slug: 'private-jet-pune',
      city: 'Pune',
      airport: 'Pune Airport (VAPO) Lohegaon Civil Enclave & Oxford Helipad',
      models: 'Citation CJ2+, King Air 350i, Agusta AW109 Helicopter',
      routes: 'Mumbai (25m heli), Delhi, Bengaluru, Goa, Ahmedabad, Shirdi',
      kw: 'private jet pune',
    },
    {
      slug: 'private-jet-ahmedabad',
      city: 'Ahmedabad',
      airport: 'Sardar Vallabhbhai Patel Intl (VAAH) Private Jet Apron',
      models: 'King Air B200, Pilatus PC-12, Citation XLS+, Falcon 2000',
      routes: 'Mumbai, Delhi, Udaipur, Dwarka, Diu, Dubai',
      kw: 'private jet ahmedabad',
    },
    {
      slug: 'private-jet-chennai',
      city: 'Chennai',
      airport: 'Chennai International Airport (VOMM) General Aviation Bay',
      models: 'Citation CJ2+, Hawker 800XP, King Air 350, Bell 407',
      routes: 'Bengaluru, Hyderabad, Tirupati, Madurai, Singapore, Maldives',
      kw: 'private jet chennai',
    },
    {
      slug: 'private-jet-kolkata',
      city: 'Kolkata',
      airport: 'Netaji Subhas Chandra Bose Intl (VECC) GA Terminal',
      models: 'Pilatus PC-12, Learjet 45, Citation XLS+, Challenger 350',
      routes: 'Delhi, Bagdogra, Guwahati, Mumbai, Bangkok, Bhubaneswar',
      kw: 'private jet kolkata',
    },
    {
      slug: 'private-jet-chandigarh',
      city: 'Chandigarh',
      airport: 'Shaheed Bhagat Singh Intl (VICG) Charter Apron',
      models: 'King Air B200, Citation CJ2+, Airbus H125 Helicopter',
      routes: 'Delhi, Dehradun, Srinagar, Shimla, Kullu, Udaipur, Dubai',
      kw: 'private jet chandigarh',
    },
  ].map(
    (hub): CharterRouteSpec => ({
      slug: hub.slug,
      title: `Private Jet Charter ${hub.city} | Book Executive Jets & Choppers`,
      metaDescription: `Hire on-demand private jets & VIP helicopters from ${hub.city} (${hub.airport}). Fly direct to ${hub.routes} via DGCA-approved operators.`,
      h1: `Private Jet Charter in ${hub.city}`,
      directAnswer: `Trip Customizer provides on-demand private jet and helicopter charters departing ${hub.city} from ${hub.airport}. Based aircraft options include ${hub.models} for instant domestic hops and nonstop international sectors to ${hub.routes}, available on 3 to 6 hours callout.`,
      tier: 'hub',
      fromCity: hub.city,
      fromTerminal: hub.airport,
      toCity: 'India & Global Destinations',
      toTerminal: 'Direct Airport FBO / Destination Helipads',
      flightTime: '45m – 8h+ (Mission Dependent)',
      distanceKm: 'Domestic & Long-Haul Coverage',
      recommendedCategory: 'Light / Midsize Jet or Turboprop',
      indicativeRange: 'INR 1.5L – 18.0L+ / hr (+18% GST)',
      keywords: [hub.kw, `charter plane ${hub.city.toLowerCase()}`],
      aircraftOptions: [
        { category: 'Turboprop', models: 'King Air 350i / Pilatus PC-12', capacity: '6 – 9 Seats', flightTime: 'Regional < 2 hrs', indicativePrice: 'INR 1.5L – 2.5L / hr' },
        { category: 'Light & Midsize Jets', models: 'Citation CJ2+ / XLS+ / Hawker 850XP', capacity: '6 – 9 Seats', flightTime: '1.5 – 4 hrs Nonstop', indicativePrice: 'INR 2.5L – 6.5L / hr' },
        { category: 'Heavy & VIP Helicopters', models: 'Legacy 650 / Bell 407 / AW109', capacity: '5 – 13 Seats', flightTime: 'Heli & Long-Haul', indicativePrice: 'INR 1.2L – 14.0L+ / hr' },
      ],
      faqs: [
        { q: `Which aircraft are parked near ${hub.city}?`, a: `Local and nearby fleet options serving ${hub.city} frequently include ${hub.models} ready for rapid dispatch.` },
        { q: `What top destinations are chartered from ${hub.city}?`, a: `High-demand sectors include ${hub.routes} across corporate, family vacation, and wedding missions.` },
      ],
    })
  ),

  // B. HIGH-TICKET INTERNATIONAL UHNI ROUTES (12)
  {
    slug: 'mumbai-to-dubai-private-jet',
    title: 'Mumbai to Dubai Private Jet Price & Charter | VABB–DWC (3h 15m)',
    metaDescription:
      'Fly Mumbai to Dubai Al Maktoum (DWC) private jet terminal in 3h 15m. Midsize & heavy jets (Hawker 850XP, Legacy 650, Falcon 2000) with VIP UAE customs.',
    h1: 'Mumbai to Dubai Private Jet Charter',
    directAnswer:
      'A nonstop private jet charter from Mumbai (VABB) to Dubai Al Maktoum VIP Terminal (DWC) or DXB Executive Terminal takes 3 hours 15 minutes. Indicative one-way charters cost between INR 18 Lakh and INR 36 Lakh (+GST) aboard Hawker 850XP, Citation XLS+, Legacy 650, or Falcon 2000 aircraft.',
    tier: 'international',
    fromCity: 'Mumbai',
    fromTerminal: 'VABB International General Aviation Lounge',
    toCity: 'Dubai (DWC / DXB)',
    toTerminal: 'Al Maktoum Intl (OMDW) Jetex / ExecuJet VIP FBO',
    flightTime: '3h 15m',
    distanceKm: '1,930 km',
    recommendedCategory: 'Midsize or Heavy Jet (Legacy 650 / Falcon 2000)',
    indicativeRange: 'INR 18.0L – 36.0L* (+GST)',
    keywords: ['mumbai to dubai private jet price', 'mumbai dubai charter jet'],
    aircraftOptions: [
      { category: 'Midsize Jet', models: 'Hawker 850XP / 900XP / Citation XLS+', capacity: '8 – 9 Seats', flightTime: '3h 25m', indicativePrice: 'INR 18.0L – 24.0L' },
      { category: 'Super-Mid / Heavy Jet', models: 'Challenger 350 / Legacy 650 / Falcon 2000', capacity: '9 – 13 Seats', flightTime: '3h 10m', indicativePrice: 'INR 25.0L – 36.0L' },
      { category: 'Ultra-Long-Range', models: 'Global 6000 / Gulfstream G650', capacity: '12 – 16 Seats', flightTime: '3h 00m', indicativePrice: 'INR 40.0L – 55.0L' },
    ],
    faqs: [
      { q: 'Which Dubai terminal is fastest for private jets from India?', a: 'Dubai World Central / Al Maktoum (OMDW) houses dedicated luxury FBOs like Jetex and ExecuJet with 10-minute tarmac immigration and luxury chauffeur pick-up.' },
    ],
  },
  {
    slug: 'delhi-to-dubai-private-jet',
    title: 'Delhi to Dubai Private Jet Charter | VIDP–OMDW (3h 30m)',
    metaDescription:
      'Charter a nonstop private jet from New Delhi (VIDP) to Dubai DWC VIP FBO in 3h 30m. Compare Hawker 900XP, Challenger 350 & Falcon 2000 quotes.',
    h1: 'Delhi to Dubai Private Jet Charter',
    directAnswer:
      'New Delhi (VIDP) to Dubai (DWC / DXB) takes 3 hours 30 minutes aboard a nonstop midsize or heavy jet. Travelers clear expedited international customs inside Delhi’s General Aviation Terminal and arrive straight at Dubai’s private Jet Terminal.',
    tier: 'international',
    fromCity: 'New Delhi',
    fromTerminal: 'VIDP General Aviation International Customs Wing',
    toCity: 'Dubai (DWC / DXB)',
    toTerminal: 'Al Maktoum (OMDW) Executive Jet Terminal',
    flightTime: '3h 30m',
    distanceKm: '2,200 km',
    recommendedCategory: 'Heavy / Super-Midsize Jet (Challenger 350 / Legacy 650)',
    indicativeRange: 'INR 20.0L – 38.0L* (+GST)',
    keywords: ['delhi to dubai private jet charter', 'delhi dubai private jet'],
    aircraftOptions: [
      { category: 'Midsize Jet', models: 'Hawker 900XP / Citation XLS+', capacity: '8 Seats', flightTime: '3h 40m', indicativePrice: 'INR 20.0L – 26.0L' },
      { category: 'Heavy Jet', models: 'Legacy 650 / Falcon 2000 / Challenger 350', capacity: '10 – 13 Seats', flightTime: '3h 25m', indicativePrice: 'INR 28.0L – 38.0L' },
      { category: 'Ultra-Long-Range', models: 'Global 6000 / Gulfstream G650', capacity: '13 – 16 Seats', flightTime: '3h 15m', indicativePrice: 'INR 42.0L – 58.0L' },
    ],
    faqs: [
      { q: 'Can you also arrange Dubai hotel stays and chauffeur fleet?', a: 'Yes, we bundle Palm Jumeirah villas, Burj Al Arab suites, UAE entry approvals, and Rolls-Royce / V-Class tarmac pickups.' },
    ],
  },
  {
    slug: 'india-to-london-private-jet',
    title: 'India to London Private Jet Cost | Nonstop Heavy Jet Charter',
    metaDescription:
      'Hire a nonstop Global 6000, Global 7500 or Gulfstream G650 from India to London Farnborough / Luton in ~8h 45m. Private FBO suites, UK customs & flat-bed cabins.',
    h1: 'India to London Private Jet Charter',
    directAnswer:
      'A nonstop private jet flight from Delhi or Mumbai to London (Farnborough EGLF or Luton EGGW) takes 8 hours 30 minutes to 9 hours aboard ultra-long-range jets like the Bombardier Global 6000 or Gulfstream G650. Charter benchmarks typically span INR 75 Lakh to INR 1.35 Cr one-way.',
    tier: 'international',
    fromCity: 'India (New Delhi / Mumbai)',
    fromTerminal: 'VIDP GAT / VABB International GA Lounge',
    toCity: 'London (Farnborough / Luton)',
    toTerminal: 'Farnborough (EGLF) or London Luton (EGGW) Harrods / Signature FBO',
    flightTime: '8h 45m',
    distanceKm: '6,750 km',
    recommendedCategory: 'Ultra-Long-Range Heavy Jet (Global 6000 / Gulfstream G650)',
    indicativeRange: 'INR 75L – 1.35 Cr*',
    keywords: ['india to london private jet cost', 'india to london charter jet'],
    aircraftOptions: [
      { category: 'Heavy Jet (1 Stop Dubai)', models: 'Challenger 605 / Legacy 650 / Falcon 2000', capacity: '10 – 13 Seats', flightTime: '10h 15m (w/ Tech Stop)', indicativePrice: 'INR 58L – 75L' },
      { category: 'Ultra-Long-Range Nonstop', models: 'Bombardier Global 6000 / Falcon 7X', capacity: '12 – 14 Seats', flightTime: '8h 45m', indicativePrice: 'INR 78L – 1.05 Cr' },
      { category: 'Flagship Nonstop', models: 'Gulfstream G650ER / Global 7500', capacity: '14 – 16 Seats', flightTime: '8h 25m', indicativePrice: 'INR 1.05 Cr – 1.45 Cr' },
    ],
    faqs: [
      { q: 'Can Legacy 650 fly India to London nonstop?', a: 'The Legacy 650 performs a quick 45-minute fuel tech stop in Dubai or Baku for London missions, whereas the Global 6000, Falcon 7X, and Gulfstream G650 fly London completely nonstop with full flat-bed cabins.' },
    ],
  },
  {
    slug: 'delhi-to-london-private-jet',
    title: 'Delhi to London Private Jet Charter | VIDP–Farnborough (8h 30m)',
    metaDescription:
      'Nonstop Delhi to London private jet charter aboard Global 6000, Falcon 7X or Gulfstream G650ER. Flat-bed staterooms & private UK FBO clearance.',
    h1: 'Delhi to London Private Jet Charter',
    directAnswer:
      'Flying private nonstop from New Delhi (VIDP) to London Farnborough (EGLF) or Biggin Hill takes approximately 8 hours 30 minutes aboard ultra-long-range jets. Full stateroom suites, conference dining, and high-speed satellite Wi-Fi ensure restful overnight or daytime UK arrivals.',
    tier: 'international',
    fromCity: 'New Delhi',
    fromTerminal: 'VIDP General Aviation International Terminal',
    toCity: 'London',
    toTerminal: 'London Farnborough (EGLF) / Luton (EGGW) Private Terminal',
    flightTime: '8h 30m',
    distanceKm: '6,710 km',
    recommendedCategory: 'Ultra-Long-Range (Global 6000 / G650ER / Falcon 7X)',
    indicativeRange: 'INR 75L – 1.35 Cr*',
    keywords: ['delhi to london private jet', 'delhi to uk charter plane'],
    aircraftOptions: [
      { category: 'Tech-Stop Heavy Jet', models: 'Falcon 2000LX / Challenger 605', capacity: '10 – 12 Seats', flightTime: '9h 50m (1 Stop)', indicativePrice: 'INR 58L – 74L' },
      { category: 'Nonstop Heavy Jet', models: 'Global 6000 / Falcon 7X / Gulfstream G550', capacity: '12 – 14 Seats', flightTime: '8h 30m', indicativePrice: 'INR 78L – 1.05 Cr' },
      { category: 'Flagship Ultra-Long', models: 'Gulfstream G650ER / Global 7500', capacity: '14 – 16 Seats', flightTime: '8h 15m', indicativePrice: 'INR 1.05 Cr – 1.40 Cr' },
    ],
    faqs: [
      { q: 'Are pets permitted in cabin on Delhi to London private jets?', a: 'Yes, select UK-approved pet-welcome operators land into Farnborough or Biggin Hill with pre-cleared DEFRA pet paperwork.' },
    ],
  },
  {
    slug: 'mumbai-to-london-private-jet',
    title: 'Mumbai to London Private Jet Price | Nonstop VABB–EGGW Charter',
    metaDescription:
      'Hire nonstop Gulfstream G650 or Global 6000 private jets from Mumbai to London in ~8h 55m. Flat-bed cabins, UK VIP FBO access & bespoke concierge.',
    h1: 'Mumbai to London Private Jet Charter',
    directAnswer:
      'Mumbai (VABB) to London (Luton EGGW or Farnborough EGLF) takes 8 hours 55 minutes nonstop on long-range heavy jets like the Global 6000, Falcon 7X, and Gulfstream G650ER. Private FBO customs save hours on both ends for family offices and corporate chairs.',
    tier: 'international',
    fromCity: 'Mumbai',
    fromTerminal: 'VABB International GA Lounge',
    toCity: 'London',
    toTerminal: 'London Luton (EGGW) / Farnborough (EGLF)',
    flightTime: '8h 55m',
    distanceKm: '7,200 km',
    recommendedCategory: 'Ultra-Long-Range (Global 6000 / Gulfstream G650ER)',
    indicativeRange: 'INR 80L – 1.40 Cr*',
    keywords: ['mumbai to london private jet price', 'mumbai to london charter flight'],
    aircraftOptions: [
      { category: '1-Stop Heavy Jet', models: 'Legacy 650 / Challenger 605', capacity: '10 – 13 Seats', flightTime: '10h 30m (via DWC)', indicativePrice: 'INR 62L – 78L' },
      { category: 'Nonstop Heavy Jet', models: 'Bombardier Global 6000 / Falcon 7X', capacity: '12 – 14 Seats', flightTime: '8h 55m', indicativePrice: 'INR 82L – 1.10 Cr' },
      { category: 'Flagship Ultra-Long', models: 'Gulfstream G650ER / Global 7500', capacity: '14 – 16 Seats', flightTime: '8h 35m', indicativePrice: 'INR 1.10 Cr – 1.45 Cr' },
    ],
    faqs: [
      { q: 'How many beds are available on a Global 6000 or G650ER?', a: 'Ultra-long-range jets typically convert into 5 to 7 full lie-flat beds alongside dedicated crew rest zones.' },
    ],
  },
  {
    slug: 'india-to-singapore-private-jet',
    title: 'India to Singapore Private Jet Charter | Seletar VIP FBO',
    metaDescription:
      'Fly nonstop from Mumbai, Bengaluru, Chennai or Delhi to Singapore Seletar Airport (WSSL) via Legacy 650, Challenger 350 or Hawker 900XP.',
    h1: 'India to Singapore Private Jet Charter',
    directAnswer:
      'Private charters connect South and West India directly to Singapore Seletar Business Aviation Airport (WSSL) in 4 hours 30 minutes (from Chennai/Bengaluru) to 5 hours 30 minutes (from Mumbai/Delhi), offering seamless tarmac arrival away from commercial terminals.',
    tier: 'international',
    fromCity: 'India (Mumbai / Bengaluru / Delhi)',
    fromTerminal: 'VABB / VOBL / VIDP International GA Gate',
    toCity: 'Singapore',
    toTerminal: 'Seletar Airport (WSSL) Jet Aviation / ExecuJet FBO',
    flightTime: '4h 30m – 5h 30m',
    distanceKm: '3,100 – 4,150 km',
    recommendedCategory: 'Super-Mid / Heavy Jet (Challenger 350 / Legacy 650)',
    indicativeRange: 'INR 28L – 55L*',
    keywords: ['india to singapore private jet', 'mumbai singapore charter jet'],
    aircraftOptions: [
      { category: 'Midsize (South India)', models: 'Hawker 900XP / Citation XLS+', capacity: '8 Seats', flightTime: '4h 20m (BLR/MAA)', indicativePrice: 'INR 25L – 32L' },
      { category: 'Super-Mid / Heavy', models: 'Challenger 350 / Legacy 650', capacity: '9 – 13 Seats', flightTime: '5h 15m (BOM/DEL)', indicativePrice: 'INR 35L – 55L' },
    ],
    faqs: [
      { q: 'Why do private jets prefer Singapore Seletar (WSSL) over Changi?', a: 'Seletar Airport specializes exclusively in private jets with dedicated luxury FBO lounges and zero commercial slot delays.' },
    ],
  },
  {
    slug: 'mumbai-to-maldives-private-jet',
    title: 'Mumbai to Maldives Private Jet Price & Seaplane Villa Sync',
    metaDescription:
      'Charter a private jet from Mumbai to Male (VRMM) in 2h 40m with synchronized private seaplane or yacht transfers straight to Baa & Noonu Atoll resorts.',
    h1: 'Mumbai to Maldives Private Jet Charter',
    directAnswer:
      'Mumbai (VABB) to Male Velana Private Jet Terminal (VRMM) takes just 2 hours 40 minutes nonstop. Trip Customizer times your private jet touch-down directly with private seaplane or luxury yacht resort transfers before afternoon daylight cutoffs.',
    tier: 'international',
    fromCity: 'Mumbai',
    fromTerminal: 'VABB International GA Terminal',
    toCity: 'Male (Maldives)',
    toTerminal: 'Velana Intl (VRMM) Private Aviation Executive Lounge',
    flightTime: '2h 40m',
    distanceKm: '1,650 km',
    recommendedCategory: 'Light / Midsize Jet (Phenom 300E / Citation XLS+)',
    indicativeRange: 'INR 15L – 32L*',
    keywords: ['mumbai to maldives private jet price', 'maldives jet holiday'],
    aircraftOptions: [
      { category: 'Light Jet', models: 'Phenom 300E / Citation CJ2+', capacity: '6 – 7 Seats', flightTime: '2h 50m', indicativePrice: 'INR 15L – 21L' },
      { category: 'Midsize Jet', models: 'Citation XLS+ / Hawker 850XP', capacity: '8 – 9 Seats', flightTime: '2h 40m', indicativePrice: 'INR 21L – 28L' },
      { category: 'Heavy Jet', models: 'Challenger 604 / Legacy 650', capacity: '10 – 13 Seats', flightTime: '2h 30m', indicativePrice: 'INR 29L – 38L' },
    ],
    faqs: [
      { q: 'What time should our Mumbai charter land in Male for seaplane connections?', a: 'Maldives seaplanes fly strictly during daylight up to ~15:30 local time, so a morning 09:00 AM Mumbai departure gives seamless same-day resort check-in.' },
    ],
  },
  {
    slug: 'delhi-to-maldives-private-jet',
    title: 'Delhi to Maldives Private Jet Charter | Nonstop VIDP–VRMM (4h)',
    metaDescription:
      'Nonstop Delhi to Male (Maldives) private jet charter in 4 hours aboard Hawker 850XP, Challenger 350 or Legacy 650. VIP villa & yacht transfers included.',
    h1: 'Delhi to Maldives Private Jet Charter',
    directAnswer:
      'New Delhi (VIDP) to Male Velana International (VRMM) takes approximately 4 hours nonstop aboard midsize or heavy private jets. Ideal for honeymoons and milestone family celebrations, every arrival coordinates seamlessly with overwater villa resorts.',
    tier: 'international',
    fromCity: 'New Delhi',
    fromTerminal: 'VIDP International GAT',
    toCity: 'Male (Maldives)',
    toTerminal: 'Velana Intl (VRMM) Executive Jet Terminal',
    flightTime: '4h 05m',
    distanceKm: '2,750 km',
    recommendedCategory: 'Midsize / Heavy Jet (Hawker 900XP / Legacy 650)',
    indicativeRange: 'INR 24L – 45L*',
    keywords: ['delhi to maldives private jet', 'delhi maldives luxury charter'],
    aircraftOptions: [
      { category: 'Midsize Jet', models: 'Hawker 850XP / 900XP', capacity: '8 – 9 Seats', flightTime: '4h 15m', indicativePrice: 'INR 24L – 31L' },
      { category: 'Heavy Jet', models: 'Challenger 350 / Legacy 650', capacity: '9 – 13 Seats', flightTime: '3h 55m', indicativePrice: 'INR 34L – 45L' },
    ],
    faqs: [
      { q: 'Can we land private jets at Gan or Hanimaadhoo instead of Male?', a: 'Yes, private charters can clear international entry directly at Gan (VRMG) or Maafaru (VRDA) near northern luxury atolls upon prior FBO clearance.' },
    ],
  },
  {
    slug: 'india-to-switzerland-private-jet',
    title: 'India to Switzerland Private Jet Charter | Zurich & Geneva Alps',
    metaDescription:
      'Hire nonstop heavy private jets from India to Zurich (LSZH), Geneva (LSGG) or Samedan St. Moritz. Seamless Swiss Alps chalet & Davos WEF charter desk.',
    h1: 'India to Switzerland Private Jet Charter',
    directAnswer:
      'Nonstop ultra-long-range charters connect Delhi and Mumbai with Zurich (LSZH) and Geneva (LSGG) in roughly 8 hours 15 minutes. Popular for Davos WEF delegations and Swiss ski holidays into St. Moritz (Samedan) or Gstaad (Saanen), heavy jets deliver flat-bed luxury overnight.',
    tier: 'international',
    fromCity: 'India (New Delhi / Mumbai)',
    fromTerminal: 'VIDP GAT / VABB International GA',
    toCity: 'Zurich / Geneva / St. Moritz',
    toTerminal: 'Zurich (LSZH) / Geneva (LSGG) General Aviation FBOs',
    flightTime: '8h 15m',
    distanceKm: '6,150 km',
    recommendedCategory: 'Ultra-Long-Range (Global 6000 / Gulfstream G650)',
    indicativeRange: 'INR 70L – 1.25 Cr*',
    keywords: ['india to switzerland private jet', 'india davos zurich charter jet'],
    aircraftOptions: [
      { category: '1-Stop Heavy Jet', models: 'Legacy 650 / Falcon 2000LX', capacity: '10 – 13 Seats', flightTime: '9h 40m (1 Stop)', indicativePrice: 'INR 54L – 68L' },
      { category: 'Nonstop Ultra-Long', models: 'Global 6000 / Gulfstream G650', capacity: '12 – 15 Seats', flightTime: '8h 15m', indicativePrice: 'INR 72L – 1.25 Cr' },
    ],
    faqs: [
      { q: 'Do Swiss Davos or St. Moritz private charters require early winter slots?', a: 'Yes, during January WEF Davos and February ski peak, Samedan (LSZS) and Zurich overnight parking slots require booking 3–6 weeks in advance.' },
    ],
  },
  {
    slug: 'delhi-to-bangkok-private-jet',
    title: 'Delhi to Bangkok Private Jet Charter | Don Mueang Mjets FBO',
    metaDescription:
      'Charter a private jet from New Delhi to Bangkok (VTBD Mjets FBO) or Phuket in 4 hours. Seamless group charters & luxury island extensions.',
    h1: 'Delhi to Bangkok Private Jet Charter',
    directAnswer:
      'New Delhi (VIDP) to Bangkok Don Mueang Private Jet Terminal (VTBD — Mjets FBO) takes 4 hours nonstop. Ideal for destination weddings in Thailand, golf retreats, and corporate leadership trips with instant transfer connections onward to Phuket or Koh Samui.',
    tier: 'international',
    fromCity: 'New Delhi',
    fromTerminal: 'VIDP General Aviation International Terminal',
    toCity: 'Bangkok / Phuket',
    toTerminal: 'Don Mueang (VTBD) Mjets VIP FBO / Phuket (VTSP)',
    flightTime: '4h 00m',
    distanceKm: '2,920 km',
    recommendedCategory: 'Midsize / Heavy Jet (Hawker 900XP / Challenger 350)',
    indicativeRange: 'INR 24L – 44L*',
    keywords: ['delhi to bangkok private jet', 'india thailand wedding charter'],
    aircraftOptions: [
      { category: 'Midsize Jet', models: 'Hawker 850XP / 900XP', capacity: '8 – 9 Seats', flightTime: '4h 10m', indicativePrice: 'INR 24L – 31L' },
      { category: 'Heavy Jet', models: 'Challenger 350 / Legacy 650', capacity: '9 – 13 Seats', flightTime: '3h 55m', indicativePrice: 'INR 32L – 44L' },
    ],
    faqs: [
      { q: 'Can wedding guests charter a full commercial Airbus to Phuket or Bangkok?', a: 'Yes, we arrange full 150–180 passenger Airbus A320 and Boeing 737 charters directly from Delhi or Mumbai for Thailand destination weddings.' },
    ],
  },
  {
    slug: 'mumbai-to-bali-private-jet',
    title: 'Mumbai to Bali Private Jet Charter | Denpasar Executive Terminal',
    metaDescription:
      'Nonstop & 1-stop private jet charters from Mumbai to Bali Ngurah Rai (WADD). Legacy 650, Challenger 605 & Global 6000 for luxury Uluwatu villa retreats.',
    h1: 'Mumbai to Bali Private Jet Charter',
    directAnswer:
      'Mumbai (VABB) to Bali Ngurah Rai (WADD) spans roughly 5,700 km (7 hours 15 minutes nonstop on heavy/long-range jets like Global 6000 or Challenger 605, or 1 fuel stop on Legacy 650/Hawker 900XP). Private arrival bypasses commercial queues into luxury Uluwatu and Nusa Dua resorts.',
    tier: 'international',
    fromCity: 'Mumbai',
    fromTerminal: 'VABB International GA Terminal',
    toCity: 'Bali (Denpasar)',
    toTerminal: 'Ngurah Rai Intl (WADD) Private Aviation VIP Gate',
    flightTime: '7h 15m',
    distanceKm: '5,700 km',
    recommendedCategory: 'Heavy / Long-Range Jet (Challenger 605 / Global 6000)',
    indicativeRange: 'INR 52L – 95L*',
    keywords: ['mumbai to bali private jet', 'india to bali charter flight'],
    aircraftOptions: [
      { category: '1-Stop Heavy Jet', models: 'Legacy 650 / Falcon 2000 (via MAA/CCU/BKK)', capacity: '10 – 13 Seats', flightTime: '8h 10m', indicativePrice: 'INR 52L – 66L' },
      { category: 'Nonstop Long-Range', models: 'Global 6000 / Gulfstream G650', capacity: '12 – 15 Seats', flightTime: '7h 15m', indicativePrice: 'INR 74L – 98L' },
    ],
    faqs: [
      { q: 'Can you bundle Bali private jet charters with private pool villas?', a: 'Yes, Trip Customizer designs complete jet-plus-villa itineraries across Ubud, Uluwatu, and Seminyak with VIP immigration assistance.' },
    ],
  },
  {
    slug: 'international-private-jet-hire-india',
    title: 'International Private Jet Hire from India | Global Heavy Jets',
    metaDescription:
      'Book international private jets from India to Dubai, London, Europe, Singapore, Maldives & USA. Global 7500, Gulfstream G650 & Legacy 650 24x7 desk.',
    h1: 'International Private Jet Hire from India',
    directAnswer:
      'Trip Customizer coordinates international private jet charters departing Delhi, Mumbai, Bengaluru, Hyderabad, and Ahmedabad to Dubai, London, Switzerland, Singapore, Maldives, Bali, and worldwide hubs using vetted heavy and ultra-long-range aircraft.',
    tier: 'international',
    fromCity: 'India International Gateways (DEL, BOM, BLR, HYD)',
    fromTerminal: 'International General Aviation Customs Terminals',
    toCity: 'Dubai, London, Geneva, Singapore, Maldives, Global',
    toTerminal: 'Dedicated Private FBO Terminals Worldwide',
    flightTime: '3h – 14h Nonstop',
    distanceKm: 'Global Range Capabilities',
    recommendedCategory: 'Heavy / Ultra-Long-Range Business Jet',
    indicativeRange: 'INR 18L – 1.5 Cr+ (Sector Dependent)',
    keywords: ['international private jet hire india', 'overseas charter jet india'],
    aircraftOptions: [
      { category: 'Short-Int’l (Dubai / Maldives)', models: 'Hawker 900XP / Citation XLS+', capacity: '8 Seats', flightTime: '2.5 – 4 hrs', indicativePrice: 'INR 16L – 30L' },
      { category: 'Medium-Int’l (Singapore / Bangkok / Europe 1-Stop)', models: 'Legacy 650 / Challenger 350 / Falcon 2000', capacity: '9 – 13 Seats', flightTime: '4 – 8 hrs', indicativePrice: 'INR 30L – 70L' },
      { category: 'Ultra-Long-Range (London / US / Switzerland Nonstop)', models: 'Global 6000 / 7500 / Gulfstream G650ER', capacity: '12 – 16 Seats', flightTime: '8 – 14+ hrs', indicativePrice: 'INR 75L – 1.5 Cr+' },
    ],
    faqs: [
      { q: 'Are overflight and landing permits included in international charter quotes?', a: 'Yes, our aviation desk handles international overflight permits, slot approvals, customs/immigration manifests, and international handling charges.' },
    ],
  },
];

export const FLEET_SPECS: FleetModelSpec[] = [
  {
    slug: 'king-air-350',
    name: 'Beechcraft King Air 350i',
    category: 'Turboprop',
    title: 'Beechcraft King Air 350i Charter India | Price, Range & Specs',
    metaDescription:
      'Hire King Air 350i / B200 twin-turboprop private aircraft in India. 8–9 VIP seats, short-runway landing for Ayodhya, Dehradun & regional hubs.',
    directAnswer:
      'The Beechcraft King Air 350i is India’s most trusted pressurized twin-engine executive turboprop seating 8 to 9 passengers. Cruising up to 578 km/h with short-runway capability, charter rates typically span INR 1.8 Lakh to 2.5 Lakh per flying hour (+18% GST).',
    seats: '8 – 9 Pax',
    cruiseSpeed: '578 km/h',
    range: '3,345 km',
    cabinHeight: '1.45 m',
    baggage: '55 cu ft (7–8 Soft Bags)',
    indicativeHourly: 'INR 1.8L – 2.5L / hr (+GST)',
    image: '/charters/kingair-b200-tarmac.jpg',
    bestRoutes: ['Delhi ↔ Dehradun', 'Mumbai ↔ Goa', 'Delhi ↔ Ayodhya', 'Ahmedabad ↔ Mumbai'],
    highlights: [
      'Lands cleanly on shorter regional, pilgrimage & hill-town runways',
      'Quiet double-club leather cabin with dual foldout executive tables',
      'Exceptional hourly efficiency for 1 to 2.5-hour domestic sectors',
    ],
    keywords: ['king air 350 charter price', 'king air b200 charter india'],
    faqs: [
      { q: 'What is the difference between King Air B200 and King Air 350i?', a: 'The King Air 350i offers a stretched cabin for 8–9 passengers with larger rectangular cabin windows, extra range, and double-club seating compared to the 6–7 seat B200.' },
    ],
  },
  {
    slug: 'pilatus-pc-12',
    name: 'Pilatus PC-12 NG',
    category: 'Turboprop',
    title: 'Pilatus PC-12 Charter India | Specs, Cabin & Hourly Cost',
    metaDescription:
      'Charter a Swiss Pilatus PC-12 executive turboprop in India. 8-seat club cabin, massive cargo door for golf & ski bags, ideal for Agra, Jaipur & Udaipur.',
    directAnswer:
      'The Swiss-engineered Pilatus PC-12 combines single-turboprop operating economics with a spacious flat-floor executive cabin seating 6 to 8 travelers. Known for short-field agility into Agra, Udaipur, and Dehradun, indicative hourly charters sit near INR 1.5 Lakh to 2.2 Lakh/hr (+GST).',
    seats: '6 – 8 Pax',
    cruiseSpeed: '528 km/h',
    range: '3,300 km',
    cabinHeight: '1.47 m',
    baggage: '40 cu ft + Large Aft Pallet Door',
    indicativeHourly: 'INR 1.5L – 2.2L / hr (+GST)',
    image: '/charters/turboprop-pc12.jpg',
    bestRoutes: ['Delhi ↔ Jaipur', 'Delhi ↔ Udaipur', 'Delhi ↔ Agra', 'Mumbai ↔ Shirdi'],
    highlights: [
      'Large pressurized aft luggage compartment ideal for wedding & golf trunks',
      'Whisper-quiet five-blade executive propeller configuration on NG models',
      'Frequent empty-leg repositioning slots on Delhi–Rajasthan circuits',
    ],
    keywords: ['pilatus pc 12 charter india', 'pilatus pc12 price per hour'],
    faqs: [
      { q: 'Does Pilatus PC-12 have an enclosed washroom?', a: 'Yes, the forward cabin includes an enclosed private lavatory separated by a privacy pocket door.' },
    ],
  },
  {
    slug: 'citation-cj2',
    name: 'Cessna Citation CJ2+',
    category: 'Light Jet',
    title: 'Cessna Citation CJ2+ Charter India | Light Jet Booking & Price',
    metaDescription:
      'Hire Cessna Citation CJ2+ 6-seater light business jet in India. High-speed domestic hops (Delhi–Goa, Mumbai–Udaipur) from INR 2.5L–3.5L/hr (+GST).',
    directAnswer:
      'The Cessna Citation CJ2+ is a benchmark 6-passenger light business jet widely based in Delhi and Mumbai. Cruising at 774 km/h with a nonstop range of 2,900 km, it connects most Indian metros inside 2 hours at INR 2.5 Lakh to 3.5 Lakh per hour (+18% GST).',
    seats: '6 Pax',
    cruiseSpeed: '774 km/h',
    range: '2,900 km',
    cabinHeight: '1.45 m',
    baggage: '65 cu ft',
    indicativeHourly: 'INR 2.5L – 3.5L / hr (+GST)',
    image: '/charters/cj2-tarmac.jpg',
    bestRoutes: ['Mumbai ↔ Goa', 'Delhi ↔ Jaipur', 'Delhi ↔ Udaipur', 'Ahmedabad ↔ Mumbai'],
    highlights: [
      'Cost-effective pure jet speeds significantly faster than turboprops',
      'Large external nose & tail luggage holds for weekend family suitcases',
      'Frequent empty-leg repositioning availability in North & West India',
    ],
    keywords: ['cessna citation cj2 charter', '6 seater private jet price india'],
    faqs: [
      { q: 'Can Citation CJ2+ fly Delhi to Mumbai nonstop?', a: 'Yes, Citation CJ2+ completes Delhi to Mumbai comfortably nonstop in roughly 2 hours 10 minutes with 5–6 passengers.' },
    ],
  },
  {
    slug: 'citation-xls-plus',
    name: 'Cessna Citation XLS+',
    category: 'Midsize Jet',
    title: 'Cessna Citation XLS+ Charter India | Stand-Up Midsize Jet',
    metaDescription:
      'Book Cessna Citation XLS+ 8-passenger midsize jet in India & Dubai. Stand-up cabin, hot galley, Delhi–Mumbai & India–Dubai charters. Enquire 24x7.',
    directAnswer:
      'The Cessna Citation XLS+ blends light-jet agility on shorter Indian runways with a 5-foot-8 stand-up midsize cabin for 8 to 9 passengers. Nonstop range reaches 3,889 km—spanning Delhi–Mumbai, Bengaluru–Delhi, and Mumbai–Dubai—at roughly INR 4.0 Lakh to 5.5 Lakh per hour (+GST).',
    seats: '8 – 9 Pax',
    cruiseSpeed: '815 km/h',
    range: '3,889 km',
    cabinHeight: '1.73 m (Stand-Up)',
    baggage: '80 cu ft',
    indicativeHourly: 'INR 4.0L – 5.5L / hr (+GST)',
    image: '/charters/citation-xls-mountains.jpg',
    bestRoutes: ['Delhi ↔ Mumbai', 'Bengaluru ↔ Madurai', 'New Delhi ↔ Jodhpur', 'Mumbai ↔ Dubai'],
    highlights: [
      'True stand-up cabin comfort with wide leather club seats',
      'Generous heated external luggage bay for multi-day international trips',
      'Smooth high-altitude cruise above weather turbulence',
    ],
    keywords: ['cessna citation xls+ charter', 'citation xls private jet india'],
    faqs: [
      { q: 'How many bags fit inside a Citation XLS+?', a: 'The XLS+ offers 80 cubic feet of external luggage space—comfortably holding 7–9 medium suitcases plus cabin briefcases.' },
    ],
  },
  {
    slug: 'phenom-300',
    name: 'Embraer Phenom 300E',
    category: 'Light Jet',
    title: 'Embraer Phenom 300E Private Jet Charter India | Specs & Rate',
    metaDescription:
      'Charter the sleek Embraer Phenom 300E light jet in India. Class-leading speed (859 km/h), BMW Designworks cabin, 6–7 seats for domestic & Maldives hops.',
    directAnswer:
      'The Embraer Phenom 300E is the world’s fastest single-pilot-certified light business jet, cruising at 859 km/h over a 3,723 km range. Seating 6 to 7 guests in sleek modern comfort, Indian charters price around INR 3.0 Lakh to 4.2 Lakh per flying hour (+18% GST).',
    seats: '6 – 7 Pax',
    cruiseSpeed: '859 km/h',
    range: '3,723 km',
    cabinHeight: '1.50 m',
    baggage: '84 cu ft',
    indicativeHourly: 'INR 3.0L – 4.2L / hr (+GST)',
    image: '/charters/citation-fbo-evening.jpg',
    bestRoutes: ['Mumbai ↔ Maldives', 'Delhi ↔ Goa', 'Mumbai ↔ Bengaluru', 'Delhi ↔ Dubai'],
    highlights: [
      'Fastest cruise speed in the light-jet category',
      'Largest panoramic cabin windows in its class & private aft lavatory',
      'Excellent runway performance for resorts and coastal hubs',
    ],
    keywords: ['embraer phenom 300 charter', 'phenom 300e india'],
    faqs: [
      { q: 'Can Phenom 300E reach Male (Maldives) nonstop from Mumbai?', a: 'Yes, its 3,723 km range flies Mumbai to Male nonstop in under 2 hours 45 minutes.' },
    ],
  },
  {
    slug: 'learjet-45',
    name: 'Bombardier Learjet 45XR',
    category: 'Midsize Jet',
    title: 'Bombardier Learjet 45XR Charter Cost India | Fast 8-Seater Jet',
    metaDescription:
      'Hire Bombardier Learjet 45XR private jet in India. High-speed double-club 8-seat cabin for Delhi–Mumbai, Hyderabad & Dubai executive travel.',
    directAnswer:
      'The Bombardier Learjet 45XR is a popular 8-passenger super-light/midsize jet across Indian metro hubs, featuring an authentic double-club eight-seat layout and flat cabin floor. Cruising at 857 km/h, charter benchmarks run from INR 3.8 Lakh to 5.2 Lakh per hour (+18% GST).',
    seats: '8 Pax',
    cruiseSpeed: '857 km/h',
    range: '3,650 km',
    cabinHeight: '1.50 m',
    baggage: '65 cu ft',
    indicativeHourly: 'INR 3.8L – 5.2L / hr (+GST)',
    image: '/charters/citation-xl-runway.jpg',
    bestRoutes: ['Delhi ↔ Mumbai', 'Hyderabad ↔ Delhi', 'Mumbai ↔ Udaipur', 'Delhi ↔ Bengaluru'],
    highlights: [
      'True 8-seat double-club floorplan ideal for 4-on-4 executive discussions',
      'High climb speed straight to FL450 above commercial airliner traffic',
      'Widely available across Mumbai, Delhi, and Hyderabad bases',
    ],
    keywords: ['learjet 45 charter cost india', '8 seater private jet price in india'],
    faqs: [
      { q: 'How long does Learjet 45 take from Delhi to Mumbai?', a: 'Because of its high 857 km/h cruise speed, the Learjet 45 completes Delhi–Mumbai in roughly 1 hour 55 minutes.' },
    ],
  },
  {
    slug: 'legacy-650',
    name: 'Embraer Legacy 650',
    category: 'Heavy Jet',
    title: 'Embraer Legacy 650 Charter Price India | 13-Seater Heavy Jet',
    metaDescription:
      'Book 13-seater Embraer Legacy 650 heavy private jet in India. 3 distinct cabin zones, huge walk-in baggage bay, India–Dubai, Singapore & Europe flights.',
    directAnswer:
      'The Embraer Legacy 650 is India’s favorite 13-passenger heavy corporate jet, offering three distinct cabin zones, flat-bed capability, and the largest walk-in luggage hold in its class (286 cu ft). Indian charter rates typically range from INR 7.0 Lakh to 9.5 Lakh per flying hour (+18% GST).',
    seats: '13 Pax',
    cruiseSpeed: '850 km/h',
    range: '7,223 km',
    cabinHeight: '1.83 m (Stand-Up)',
    baggage: '286 cu ft (Accessible In-Flight)',
    indicativeHourly: 'INR 7.0L – 9.5L / hr (+GST)',
    image: '/charters/jet-cabin.jpg',
    bestRoutes: ['Mumbai ↔ Dubai', 'Delhi ↔ Dubai', 'India ↔ Singapore', 'Delhi ↔ Bali (1 Stop)'],
    highlights: [
      'Three separate seating & dining/lounge cabin zones with private stateroom aft',
      '286 cu ft baggage hold—ideal for golf kits, bridal couture trunks & extended families',
      'Cabin hostess service, full hot galley & multiple sleeping berths',
    ],
    keywords: ['embraer legacy 650 charter india', '13 seater legacy 650 charter price'],
    faqs: [
      { q: 'Can Legacy 650 fly Mumbai to Dubai or Singapore nonstop?', a: 'Yes, its 7,223 km range flies India–Dubai and India–Singapore effortlessly nonstop with 13 passengers and heavy luggage.' },
    ],
  },
  {
    slug: 'challenger-350',
    name: 'Bombardier Challenger 350',
    category: 'Heavy Jet',
    title: 'Bombardier Challenger 350 Charter India | Super-Midsize Jet',
    metaDescription:
      'Charter Bombardier Challenger 350 in India. Wide flat-floor 9–10 seat cabin, 5,926 km range for Delhi–Dubai, Bangkok, Maldives & Singapore nonstop.',
    directAnswer:
      'The Bombardier Challenger 350 delivers heavy-jet cabin width (7 ft 2 in) and smooth flight acoustics for 9 to 10 executives at 5,926 km nonstop range. Connecting India nonstop with Dubai, Singapore, Bangkok, and Maldives, charters price near INR 6.5 Lakh to 9.0 Lakh/hr (+GST).',
    seats: '9 – 10 Pax',
    cruiseSpeed: '870 km/h',
    range: '5,926 km',
    cabinHeight: '1.85 m (Stand-Up)',
    baggage: '106 cu ft (In-Flight Accessible)',
    indicativeHourly: 'INR 6.5L – 9.0L / hr (+GST)',
    image: '/charters/jet-exterior.jpg',
    bestRoutes: ['Delhi ↔ Dubai', 'Mumbai ↔ Singapore', 'Delhi ↔ Bangkok', 'Mumbai ↔ Maldives'],
    highlights: [
      'Widest flat-floor cabin in the super-midsize class',
      'Quietest acoustic soundproofing engineered for focused board meetings',
      'Large heated luggage room accessible during flight',
    ],
    keywords: ['bombardier challenger 350 charter', 'challenger 350 india'],
    faqs: [
      { q: 'How does Challenger 350 compare to Legacy 650?', a: 'The Challenger 350 is slightly faster and more agile for 8–10 guests on regional-to-international routes, while the Legacy 650 offers 3 zones and 13 seats.' },
    ],
  },
  {
    slug: 'gulfstream-g650',
    name: 'Gulfstream G650ER',
    category: 'Heavy Jet',
    title: 'Gulfstream G650ER Private Jet Charter India | Nonstop London & US',
    metaDescription:
      'Charter the flagship Gulfstream G650ER ultra-long-range jet from Delhi & Mumbai to London, Geneva, New York & Tokyo nonstop. 16-seat private suites.',
    directAnswer:
      'The Gulfstream G650ER is the pinnacle of ultra-long-range private aviation in India—capable of flying Delhi or Mumbai nonstop to London, Zurich, Tokyo, or even US East Coast hubs (13,890 km range) with up to 16 passengers, 16 iconic oval windows, and full sleeping bedrooms.',
    seats: '13 – 16 Pax',
    cruiseSpeed: '956 km/h (Mach 0.90)',
    range: '13,890 km',
    cabinHeight: '1.95 m (Stand-Up)',
    baggage: '195 cu ft',
    indicativeHourly: 'INR 13.0L – 18.0L+ / hr (+GST)',
    image: '/charters/falcon-2000-flight.jpg',
    bestRoutes: ['Delhi ↔ London', 'Mumbai ↔ London', 'India ↔ Switzerland', 'India ↔ Global Nonstop'],
    highlights: [
      '100% fresh air cabin altitude kept low to prevent long-haul jet lag',
      'Four living zones converting into 6–8 lie-flat sleeping beds',
      'Direct nonstop reach across Europe, East Asia & North America',
    ],
    keywords: ['gulfstream g650 charter india', 'gulfstream g450 charter india'],
    faqs: [
      { q: 'Can Gulfstream G650ER fly nonstop from New Delhi to London or Zurich?', a: 'Easily—at Mach 0.85–0.90 it completes Delhi to London or Zurich in ~8 hours 20 minutes with zero fuel stops.' },
    ],
  },
  {
    slug: 'falcon-2000',
    name: 'Dassault Falcon 2000LXS',
    category: 'Heavy Jet',
    title: 'Dassault Falcon 2000 Charter India | Widebody Heavy Jet',
    metaDescription:
      'Hire Dassault Falcon 2000 heavy business jet in India. French widebody luxury for 10 passengers, short-runway efficiency & Delhi–Dubai–Europe flights.',
    directAnswer:
      'The Dassault Falcon 2000LXS combines French widebody cabin comfort (10 passengers) with remarkable short-runway landing performance—allowing heavy-jet luxury even into smaller Indian and Alpine resorts. Indicative charters sit around INR 6.5 Lakh to 9.5 Lakh per hour (+18% GST).',
    seats: '10 Pax',
    cruiseSpeed: '882 km/h',
    range: '7,410 km',
    cabinHeight: '1.88 m (Stand-Up)',
    baggage: '131 cu ft',
    indicativeHourly: 'INR 6.5L – 9.5L / hr (+GST)',
    image: '/charters/jet-exterior.jpg',
    bestRoutes: ['New Delhi ↔ Agra Empty-Leg', 'Mumbai ↔ Dubai', 'India ↔ Singapore', 'Delhi ↔ London (1 Stop)'],
    highlights: [
      'Signature steep-approach certification for challenging runways & resorts',
      'Wide double-club plus divan cabin floorplan with low cabin altitude',
      'Multiple Falcon 2000 fleet tails operating out of Delhi & Mumbai',
    ],
    keywords: ['dassault falcon 2000 charter india', 'falcon 2000 private jet price'],
    faqs: [
      { q: 'Are empty legs frequently available on Falcon 2000 in India?', a: 'Yes, Delhi–Agra, Jaipur–Delhi, and Mumbai–Delhi Falcon 2000 ferry slots open regularly throughout peak winter and wedding months.' },
    ],
  },
  {
    slug: 'bell-407',
    name: 'Bell 407 VIP Helicopter',
    category: 'Helicopter',
    title: 'Bell 407 Helicopter Hire India | Char Dham & Wedding Chopper',
    metaDescription:
      'Hire Bell 407 5–6 passenger helicopter in India for Kedarnath, Badrinath, Char Dham Yatra & dulha wedding arrivals. Enquire 24x7 with TC Aviation.',
    directAnswer:
      'The Bell 407 is India’s flagship single-engine mountain and VIP charter helicopter, accommodating 5 to 6 passengers with high-altitude agility ideal for Kedarnath, Badrinath, Char Dham Yatra, and wedding arrivals. Charters typically run INR 1.3 Lakh to 1.9 Lakh per flying hour (+18% GST).',
    seats: '5 – 6 Pax',
    cruiseSpeed: '246 km/h',
    range: '610 km',
    cabinHeight: 'Club 4-Blade Smooth Rotor',
    baggage: '16 cu ft',
    indicativeHourly: 'INR 1.3L – 1.9L / hr (+GST)',
    image: '/charters/vip-heli.jpg',
    bestRoutes: ['Dehradun ↔ Kedarnath / Badrinath', 'Full Char Dham Circuit', 'Jaipur & NCR Wedding Venues'],
    highlights: [
      'Four-blade soft-in-plane rotor system delivering smooth mountain stability',
      'High hot-and-high altitude performance proven across Uttarakhand Himalayas',
      'Panoramic wrap-around cabin windows ideal for darshan & aerial sightseeing',
    ],
    keywords: ['bell 407 helicopter hire india', 'bell 407 charter rate'],
    faqs: [
      { q: 'How many travelers fly together on a Bell 407 charter?', a: 'Up to 5–6 passengers plus pilots depending on total combined passenger body-weight limits required at high-altitude Himalayan helipads.' },
    ],
  },
  {
    slug: 'airbus-h125',
    name: 'Airbus H125 (AS350 B3e)',
    category: 'Helicopter',
    title: 'Airbus H125 Helicopter Charter India | High-Altitude & Resort Ops',
    metaDescription:
      'Charter Airbus H125 VIP helicopter across Himalayas, Ladakh, Char Dham & North-East resorts. Record-setting altitude performance for 5–6 guests.',
    directAnswer:
      'The Airbus H125 (formerly AS350 B3e) holds the world record for high-altitude Everest landings and operates as India’s premier single-engine helicopter for 5 to 6 guests across Char Dham, Ladakh scenic charters, and remote resort pads at INR 1.3 Lakh to 2.0 Lakh per hour (+18% GST).',
    seats: '5 – 6 Pax',
    cruiseSpeed: '250 km/h',
    range: '630 km',
    cabinHeight: 'Flat-Floor Panoramic',
    baggage: 'External Ski/Cargo Pods Available',
    indicativeHourly: 'INR 1.3L – 2.0L / hr (+GST)',
    image: '/charters/vip-heli.jpg',
    bestRoutes: ['Char Dham VIP Yatra', 'Leh ↔ Nubra / Pangong Scenic', 'Vaishno Devi / Katra Region'],
    highlights: [
      'Unmatched power-to-weight reserve at 11,000+ ft Himalayan helipads',
      'Energy-absorbing crashworthy seats & wide side luggage compartments',
      'Spacious flat-floor cabin layout without obtrusive bulkheads',
    ],
    keywords: ['airbus h125 helicopter charter', 'h125 booking india'],
    faqs: [
      { q: 'Why do pilots favor the Airbus H125 in Kedarnath & Ladakh?', a: 'Its high-powered Arriel 2D turbine and dual-channel FADEC deliver superior climb margin in thin mountain air.' },
    ],
  },
];

export const AVIATION_GUIDES: AviationGuideSpec[] = [
  {
    slug: 'how-to-book-private-jet-india',
    title: 'How to Book a Private Jet in India (2026 Step-by-Step Guide)',
    metaDescription:
      'Learn the exact 4-step process to book a private jet or helicopter in India: advance notice, DGCA operator checks, ID requirements, terminal rules & GST.',
    h1: 'How to Book a Private Jet in India',
    directAnswer:
      'Booking a private jet in India involves 4 simple steps: share your route, date, and passenger count; select from 2–3 vetted DGCA NSOP aircraft options; verify manifests with government photo ID (or passport for international hops); and board 15 minutes before takeoff via the General Aviation Terminal.',
    updatedAt: 'December 2026',
    readTime: '4 min read',
    keywords: ['how to book a private jet in india', 'what is the process for booking a private jet'],
    comparisonRows: [
      { factor: 'Step 1 — Sector & Date Brief', detail: 'Share Origin, Destination, Date & Guest Count', insight: 'Completed in 60 seconds via quote desk' },
      { factor: 'Step 2 — Tail & Operator Matching', detail: 'Compare 2–3 DGCA-approved NSOP aircraft photos', insight: 'Transparent breakdown excl./incl. 18% GST' },
      { factor: 'Step 3 — Contract & Passenger ID', detail: 'Aadhaar/Passport copy + Air Charter Confirmation', insight: 'Zero commercial 2-hour check-in lines' },
      { factor: 'Step 4 — FBO / GAT Boarding', detail: 'Arrive 15–20 mins pre-departure at private terminal', insight: 'Direct car-to-aircraft tarmac boarding' },
    ],
    sections: [
      {
        heading: 'How much advance notice do you need?',
        body: 'On-demand domestic departures between major cities (Delhi, Mumbai, Bengaluru, Hyderabad) can often dispatch in 3 to 6 hours. Defence-controlled airports require 48+ hours watch-hour clearances, and international charters generally need 24 to 72 hours for overflight permits.',
      },
      {
        heading: 'No Hidden Costs: Understanding Your Proposal',
        body: 'A trustworthy charter quote clearly itemizes flying-hour charges, repositioning (zero if aircraft is already based in your departure city), airport landing/parking, crew overnight halt (for multi-day stops), and 18% GST.',
      },
    ],
    faqs: [
      { q: 'Can foreign nationals fly on domestic private jets in India?', a: 'Yes, foreign passport holders fly effortlessly across civil domestic airports; defense airfields require standard prior Ministry/AOC permissions.' },
    ],
  },
  {
    slug: 'how-do-empty-leg-flights-work-india',
    title: 'How Do Empty Leg Flights Work in India? Save 40%–75% Guide',
    metaDescription:
      'Complete guide to empty-leg private jet flights in India: how ferry repositioning drops charter fares by up to 75%, key routes & booking rules.',
    h1: 'How Empty-Leg Private Jet Flights Work in India',
    directAnswer:
      'When a private jet flies passengers one way—say Mumbai to Udaipur—and must return empty to its Mumbai base, that unbooked ferry sector becomes an Empty Leg. Smart travelers can charter the whole aircraft on that specific route and date window at 40% to 75% below standard round-trip pricing.',
    updatedAt: 'December 2026',
    readTime: '4 min read',
    keywords: ['how do empty leg flights work in india', 'empty leg flights guide'],
    comparisonRows: [
      { factor: 'Pricing Model', detail: '40% – 75% lower vs round-trip full charter', insight: 'Book whole cabin, not individual tickets' },
      { factor: 'Top Active Indian Sectors', detail: 'Delhi–Agra/Jaipur/Udaipur, Mumbai–Goa/Pune', insight: 'Surges during wedding & holiday seasons' },
      { factor: 'Time Window', detail: 'Aligned to aircraft owner/primary charter', insight: 'Typically confirmed 24–72 hrs ahead' },
    ],
    sections: [
      {
        heading: 'Whole Aircraft vs Per-Seat Buying',
        body: 'Unlike scheduled airline seats, Indian DGCA charter rules reserve empty legs as whole-aircraft private charters: if an 8-seat Citation XLS is ferrying empty, you charter the entire jet for up to 8 friends, family members, or colleagues at one single discounted price.',
      },
    ],
    faqs: [
      { q: 'Are empty leg schedules guaranteed?', a: 'Because an empty leg depends on a primary client’s routing, dates can occasionally shift. Our desk proactively locks backup options in case the primary leg adjusts.' },
    ],
  },
  {
    slug: 'private-jet-vs-business-class-cost-india',
    title: 'Private Jet vs Business Class Cost India | Executive ROI Breakdown',
    metaDescription:
      'Compare chartering a private jet vs buying 6–10 commercial business class tickets in India on Delhi–Mumbai, Dubai & multi-city corporate roadshows.',
    h1: 'Private Jet vs Business Class Cost in India',
    directAnswer:
      'For solo travelers, commercial Business Class is cheaper per seat; however, once 6 to 10 executives or family members fly multi-city sectors in 24 to 48 hours, whole-aircraft charter rates approach per-capita Business Class spends while eliminating missed connections, airport delays, and extra hotel nights.',
    updatedAt: 'December 2026',
    readTime: '3 min read',
    keywords: ['private jet vs business class cost india', 'private jet ROI corporate'],
    comparisonRows: [
      { factor: 'Airport Arrival Time', detail: '15 mins (Private GAT)', insight: 'vs 120–180 mins Commercial Terminal' },
      { factor: 'Group Break-Even (8–12 Pax)', detail: 'Single whole-plane rate shared by group', insight: 'High efficiency on multi-city hops' },
      { factor: 'Airfield Access', detail: '100+ Civil & Regional Airstrips', insight: 'Direct into Ayodhya, Shirdi, Kutch, Khajuraho' },
    ],
    sections: [
      {
        heading: 'The True Time Value for Multi-City Trips',
        body: 'Commercial schedules rarely allow visiting Mumbai, Surat, and Udaipur in a single day. A private jet lands at smaller tier-2 airfields, holds at the ramp during your 3-hour meeting, and gets everyone home for dinner.',
      },
    ],
    faqs: [
      { q: 'Can companies claim 18% GST input on private jet charters?', a: 'Yes, corporate charters used for legitimate business travel receive GST-compliant invoices per prevailing Indian tax norms.' },
    ],
  },
  {
    slug: 'can-private-jets-fly-to-any-airport-india',
    title: 'Can Private Jets Fly to Any Airport in India? Runway & Permit Rules',
    metaDescription:
      'Discover how 100+ Indian commercial airports, tier-2 airstrips, and temporary helipads handle private jets & turboprops vs narrowbody airliners.',
    h1: 'Can Private Jets Fly to Any Airport in India?',
    directAnswer:
      'Private jets and turboprops access over 100 licensed airports and private airstrips across India—far beyond the ~35 hubs served heavily by commercial jets. Short-runway aircraft like the King Air 350 and Pilatus PC-12 land on strips under 4,000 feet, while helicopters land at approved resort and palace helipads.',
    updatedAt: 'December 2026',
    readTime: '3 min read',
    keywords: ['can private jets fly to any airport in india', 'short runway charter aircraft india'],
    comparisonRows: [
      { factor: 'International Airports (DEL, BOM, BLR, HYD)', detail: '24x7 Operations & Private FBOs', insight: 'Any jet size up to Global 7500 / BBJ' },
      { factor: 'Short Regional & Pilgrimage Airfields', detail: 'Jamshedpur, Shimla, Kullu, Mithapur', insight: 'Best served by King Air 350 / Pilatus PC-12' },
      { factor: 'Defence & Joint-User Airfields', detail: 'Agra, Pune, Srinagar, Jodhpur, Leh', insight: '48+ hrs prior AOC & ATC watch-hour clearance' },
    ],
    sections: [
      {
        heading: 'Runway Length Matters',
        body: 'Heavy jets (Gulfstream G650, Global 6000) require longer paved runways (~5,500+ ft), whereas turboprops (PC-12, King Air) open doorstep access to remote hill airfields, temple towns, and industrial parks.',
      },
    ],
    faqs: [
      { q: 'What is watch-hour extension at smaller airports?', a: 'Smaller AAI airports operate fixed daytime hours; keeping runway fire/ATC crew open late incurs optional Airport Watch-Hour Extension fees itemized clearly beforehand.' },
    ],
  },
  {
    slug: 'private-jet-terminal-delhi-mumbai-fbo',
    title: 'Private Jet Terminal Delhi (VIDP) & Mumbai (VABB) Guide',
    metaDescription:
      'Inside Delhi Airport General Aviation Terminal (GAT) & Mumbai Kalina Private Jet Lounge: FBO boarding process, luxury car ramp drops & VIP customs.',
    h1: 'Private Jet Terminals at Delhi & Mumbai Airports',
    directAnswer:
      'Private jet travelers in New Delhi board through the dedicated General Aviation Terminal (GAT) near Terminal 3 at VIDP, featuring private lounges, discreet security screening, and VIP immigration. In Mumbai (VABB), flyers arrive at the Kalina General Aviation Terminal for direct tarmac transfers in under 15 minutes.',
    updatedAt: 'December 2026',
    readTime: '3 min read',
    keywords: ['private jet terminal delhi mumbai airport', 'delhi airport gat fbo'],
    comparisonRows: [
      { factor: 'Delhi Terminal (VIDP GAT)', detail: 'Dedicated VIP Private Jet Building', insight: 'Handles up to 50+ movements/day + Customs' },
      { factor: 'Mumbai Terminal (VABB GA)', detail: 'Santacruz / Kalina GA Wing', insight: 'Direct apron cars + VIP security bay' },
      { factor: 'Recommended Arrival', detail: '15–20 mins Domestic / 30 mins Int’l', insight: 'Zero commercial bag-drop queues' },
    ],
    sections: [
      {
        heading: 'How Tarmac Boarding Works',
        body: 'Once your vehicle arrives at the FBO gate, concierge staff transfer luggage straight into the aircraft hold while passengers relax in private suites during quick security/ID checks before stepping directly onto the airstair.',
      },
    ],
    faqs: [
      { q: 'Can my personal luxury car drive inside the Delhi or Mumbai airport apron?', a: 'Tarmac entry uses pre-authorized FBO follow-me/VIP ramp vehicles; personal chauffeurs drop and pick up directly at the FBO VIP portico.' },
    ],
  },
  {
    slug: 'dgca-approved-charter-operators-india',
    title: 'DGCA Approved Charter Operators in India | Safety & NSOP Guide',
    metaDescription:
      'Understand DGCA Non-Scheduled Operator Permit (NSOP) safety standards, twin-pilot rules, maintenance checks & how to book vetted charters in India.',
    h1: 'DGCA Approved Private Charter Operators in India',
    directAnswer:
      'All legal commercial private charters in India must be operated by holders of a valid DGCA Non-Scheduled Operator’s Permit (NSOP). Every Trip Customizer flight coordinates exclusively with audited NSOP fleets adhering to mandatory dual-pilot SOPs, DGCA CAR maintenance audits, and full third-party passenger insurance.',
    updatedAt: 'December 2026',
    readTime: '4 min read',
    keywords: ['dgca approved charter operators in india', 'is flying private safe in india', 'best private jet company in india'],
    comparisonRows: [
      { factor: 'DGCA NSOP License', detail: 'Mandatory for legal paid charter flights', insight: 'Never fly grey/illegal private-use aircraft' },
      { factor: 'Pilot & Flight Duty Rules', detail: 'Strict FDTL rest compliance & twin-crew jets', insight: 'Audited simulator proficiency every 6 months' },
      { factor: 'Transparent Dispatch', detail: 'Air Operator Certificate (AOC) details shared', insight: 'Verified tail registration & year prior to payment' },
    ],
    sections: [
      {
        heading: 'How to Verify Charter Safety Before Flying',
        body: 'Always insist on receiving the specific aircraft tail number (VT-XXX), active NSOP operator name, and crew confirmation before wiring charter funds. Trip Customizer shares complete tail provenance alongside transparent operator invoices.',
      },
    ],
    faqs: [
      { q: 'Are helicopters in Char Dham checked by DGCA before every flying season?', a: 'Yes, DGCA conducts strict pre-season hill-flying audits, pilot mountain endorsement checks, and weather minimums enforcement across all Uttarakhand Yatra operators.' },
    ],
  },
];

export const ALL_ROUTE_SLUGS = CHARTER_ROUTES.map((r) => r.slug);
export const ALL_FLEET_SLUGS = FLEET_SPECS.map((f) => f.slug);
export const ALL_GUIDE_SLUGS = AVIATION_GUIDES.map((g) => g.slug);
