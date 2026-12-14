export interface AirportOption {
  code: string;
  city: string;
  name: string;
}

export interface FleetModel {
  name: string;
  seats: string;
  speed: string;
  range: string;
  crew: string;
  desc: string;
}

export interface FleetCategory {
  id: 'business-jet' | 'turboprop' | 'helicopter' | 'airliner';
  label: string;
  heading: string;
  description: string;
  exteriorImage: string;
  cabinImage: string;
  models: FleetModel[];
}

export interface EmptyLegSector {
  id: string;
  fromCity: string;
  fromAirport: string;
  toCity: string;
  toAirport: string;
  aircraft: string;
  seats: string;
  windowLabel: string;
  image: string;
  wasEstimate: string;
  nowEstimate: string;
}

export const AIRPORTS: AirportOption[] = [
  { code: 'VIDP / DEL', city: 'New Delhi', name: 'Indira Gandhi International Airport' },
  { code: 'VABB / BOM', city: 'Mumbai', name: 'Chhatrapati Shivaji Maharaj Intl Airport' },
  { code: 'OMDB / DXB', city: 'Dubai', name: 'Dubai International / Al Maktoum FBO' },
  { code: 'VEAY / AYJ', city: 'Ayodhya', name: 'Maharishi Valmiki International Airport' },
  { code: 'VIDN / DED', city: 'Dehradun', name: 'Jolly Grant Airport (Char Dham Hub)' },
  { code: 'VOBL / VOBG', city: 'Bengaluru', name: 'Kempegowda Intl / HAL Airport' },
  { code: 'VIAG / AGR', city: 'Agra', name: 'Agra Air Force Station / Civil Enclave' },
  { code: 'VIJP / JAI', city: 'Jaipur', name: 'Jaipur International Airport' },
  { code: 'VAUD / UDR', city: 'Udaipur', name: 'Maharana Pratap Airport' },
  { code: 'VIJO / JDH', city: 'Jodhpur', name: 'Jodhpur Airport' },
  { code: 'VERP / RPR', city: 'Raipur', name: 'Swami Vivekananda Airport' },
  { code: 'VANP / NAG', city: 'Nagpur', name: 'Dr. Babasaheb Ambedkar International Airport' },
  { code: 'VOCB / CJB', city: 'Coimbatore', name: 'Coimbatore International Airport' },
  { code: 'VOMD / IXM', city: 'Madurai', name: 'Madurai Airport' },
  { code: 'VOGO / GOI', city: 'Goa', name: 'Dabolim / Mopa Private Terminal' },
  { code: 'VABP / BHO', city: 'Varanasi / Kashi', name: 'Lal Bahadur Shastri Airport (VEBN)' },
  { code: 'VRMM / MLE', city: 'Male (Maldives)', name: 'Velana International Jet Terminal' },
  { code: 'EGGW / LTN', city: 'London', name: 'London Luton Private FBO' },
];

export const REALTIME_HUBS = [
  {
    hub: 'New Delhi (VIDP)',
    aircraft: 'Hawker 850XP • Citation CJ2+ • Bell 407',
    readiness: 'Typical 2–4 hr positioning notice',
    routes: 'Mumbai, Ayodhya, Dubai, Dehradun',
  },
  {
    hub: 'Mumbai (VABB)',
    aircraft: 'Challenger 604 • Legacy 650 • AW109',
    readiness: 'Private FBO lounge & rapid customs clearance',
    routes: 'Goa, Udaipur, Dubai, Maldives',
  },
  {
    hub: 'Dehradun / Ayodhya (VIDN / VEAY)',
    aircraft: 'Airbus H125 / H130 • Twin-Engine Helicopters',
    readiness: 'VIP Darshan & Char Dham helipad coordination',
    routes: 'Kedarnath, Badrinath, Varanasi, Lucknow',
  },
  {
    hub: 'Dubai (DWC / DXB)',
    aircraft: 'Falcon 2000LX • Gulfstream G550 • Phenom 300',
    readiness: 'Executive Jet Terminal transfers',
    routes: 'Delhi, Mumbai, London, Zurich',
  },
];

export const EXCLUSIVES = [
  {
    id: 'wedding',
    badge: 'TC Wedding',
    headline: 'Experience Romance at New Heights',
    desc: 'Bride & groom private arrivals, baraat helicopter showers, and 50–180 pax wedding guest aircraft charters.',
    image: '/charters/wedding-jet.jpg',
    prefill: 'Wedding Private Jet / Baraat Helicopter Charter',
  },
  {
    id: 'vacations',
    badge: 'TC Vacations',
    headline: 'Curated Jet-Set Vacations Worldwide',
    desc: 'Bespoke private jet holidays bundled with 5★ villas in Maldives, Dubai, Switzerland & Goa.',
    image: '/charters/holidays-jet.jpg',
    prefill: 'Luxury Private Jet Vacation Package (Jet + 5-Star Stay)',
  },
  {
    id: 'yatra',
    badge: 'TC Yatra',
    headline: 'Journey to the Heart of Devotion',
    desc: 'VIP Char Dham (Kedarnath, Badrinath) & Ayodhya / Kashi helicopter yatra charters.',
    image: '/destinations/char-dham.jpg',
    prefill: 'VIP Char Dham / Ayodhya Helicopter Yatra Charter',
  },
];

export const EMPTY_LEGS: EmptyLegSector[] = [
  {
    id: 'del-agr-falcon-dec30',
    fromCity: 'New Delhi',
    fromAirport: 'Indira Gandhi International Airport (ICAO: VIDP)',
    toCity: 'Agra',
    toAirport: 'Agra Air Force Station (ICAO: VIAG)',
    aircraft: 'Dassault Falcon 2000',
    seats: '08 – 10',
    windowLabel: '30 Dec 2026, 09:00:00',
    image: '/charters/jet-exterior.jpg',
    wasEstimate: 'Empty-Leg Advantage',
    nowEstimate: 'Price on Enquiry',
  },
  {
    id: 'jai-del-falcon-dec30',
    fromCity: 'Jaipur',
    fromAirport: 'Jaipur International Airport (ICAO: VIJP)',
    toCity: 'New Delhi',
    toAirport: 'Indira Gandhi International Airport (ICAO: VIDP)',
    aircraft: 'Dassault Falcon 2000',
    seats: '08 – 10',
    windowLabel: '30 Dec 2026, 09:30:00',
    image: '/charters/falcon-2000-flight.jpg',
    wasEstimate: 'Empty-Leg Advantage',
    nowEstimate: 'Price on Enquiry',
  },
  {
    id: 'del-jdh-xls-jan1',
    fromCity: 'New Delhi',
    fromAirport: 'Indira Gandhi International Airport (ICAO: VIDP)',
    toCity: 'Jodhpur',
    toAirport: 'Jodhpur Airport (ICAO: VIJO)',
    aircraft: 'Cessna Citation XLS',
    seats: '07 – 08',
    windowLabel: '1 Jan 2027, 11:00:00',
    image: '/charters/citation-xls-mountains.jpg',
    wasEstimate: 'Empty-Leg Advantage',
    nowEstimate: 'Price on Enquiry',
  },
  {
    id: 'nag-cjb-xls-jan1',
    fromCity: 'Nagpur',
    fromAirport: 'Dr. Babasaheb Ambedkar International Airport (ICAO: VANP)',
    toCity: 'Coimbatore',
    toAirport: 'Coimbatore International Airport (ICAO: VOCB)',
    aircraft: 'Cessna Citation XLS',
    seats: '07 – 08',
    windowLabel: '1 Jan 2027, 11:00:00',
    image: '/charters/citation-xls-tarmac.jpg',
    wasEstimate: 'Empty-Leg Advantage',
    nowEstimate: 'Price on Enquiry',
  },
  {
    id: 'blr-ixm-xls-jan2',
    fromCity: 'Bengaluru',
    fromAirport: 'HAL Airport (ICAO: VOBG)',
    toCity: 'Madurai',
    toAirport: 'Madurai Airport (ICAO: VOMD)',
    aircraft: 'Cessna Citation XLS',
    seats: '07 – 08',
    windowLabel: '2 Jan 2027, 11:00:00',
    image: '/charters/cj2-tarmac.jpg',
    wasEstimate: 'Empty-Leg Advantage',
    nowEstimate: 'Price on Enquiry',
  },
  {
    id: 'rpr-del-xl-jan2',
    fromCity: 'Raipur',
    fromAirport: 'Swami Vivekananda Airport (ICAO: VERP)',
    toCity: 'New Delhi',
    toAirport: 'Indira Gandhi International Airport (ICAO: VIDP)',
    aircraft: 'Cessna Citation XL',
    seats: '07 – 08',
    windowLabel: '2 Jan 2027, 10:30:00',
    image: '/charters/citation-xl-runway.jpg',
    wasEstimate: 'Empty-Leg Advantage',
    nowEstimate: 'Price on Enquiry',
  },
  {
    id: 'del-agr-pc12-jan25',
    fromCity: 'New Delhi',
    fromAirport: 'Indira Gandhi International Airport (ICAO: VIDP)',
    toCity: 'Agra',
    toAirport: 'Agra Air Force Station (ICAO: VIAG)',
    aircraft: 'Pilatus PC12',
    seats: '06 – 08',
    windowLabel: '25 Jan 2027, 10:00:00',
    image: '/charters/turboprop-pc12.jpg',
    wasEstimate: 'Empty-Leg Advantage',
    nowEstimate: 'Price on Enquiry',
  },
  {
    id: 'jai-del-pc12-jan25',
    fromCity: 'Jaipur',
    fromAirport: 'Jaipur International Airport (ICAO: VIJP)',
    toCity: 'New Delhi',
    toAirport: 'Indira Gandhi International Airport (ICAO: VIDP)',
    aircraft: 'Pilatus PC12',
    seats: '06 – 08',
    windowLabel: '25 Jan 2027, 11:00:00',
    image: '/charters/pc12-flight.jpg',
    wasEstimate: 'Empty-Leg Advantage',
    nowEstimate: 'Price on Enquiry',
  },
  {
    id: 'del-jai-pc12-jan28',
    fromCity: 'New Delhi',
    fromAirport: 'Indira Gandhi International Airport (ICAO: VIDP)',
    toCity: 'Jaipur',
    toAirport: 'Jaipur International Airport (ICAO: VIJP)',
    aircraft: 'Pilatus PC12',
    seats: '06 – 08',
    windowLabel: '28 Jan 2027, 09:30:00',
    image: '/charters/pc12-cabin.jpg',
    wasEstimate: 'Empty-Leg Advantage',
    nowEstimate: 'Price on Enquiry',
  },
  {
    id: 'udr-del-pc12-jan28',
    fromCity: 'Udaipur',
    fromAirport: 'Maharana Pratap Airport (ICAO: VAUD)',
    toCity: 'New Delhi',
    toAirport: 'Indira Gandhi International Airport (ICAO: VIDP)',
    aircraft: 'Pilatus PC12',
    seats: '06 – 08',
    windowLabel: '28 Jan 2027, 10:30:00',
    image: '/charters/turboprop-pc12.jpg',
    wasEstimate: 'Empty-Leg Advantage',
    nowEstimate: 'Price on Enquiry',
  },
  {
    id: 'del-udr-pc12-jan31',
    fromCity: 'New Delhi',
    fromAirport: 'Indira Gandhi International Airport (ICAO: VIDP)',
    toCity: 'Udaipur',
    toAirport: 'Maharana Pratap Airport (ICAO: VAUD)',
    aircraft: 'Pilatus PC12',
    seats: '06 – 08',
    windowLabel: '31 Jan 2027, 10:00:00',
    image: '/charters/pc12-flight.jpg',
    wasEstimate: 'Empty-Leg Advantage',
    nowEstimate: 'Price on Enquiry',
  },
  {
    id: 'del-agr-cj2-feb4',
    fromCity: 'New Delhi',
    fromAirport: 'Indira Gandhi International Airport (ICAO: VIDP)',
    toCity: 'Agra',
    toAirport: 'Agra Air Force Station (ICAO: VIAG)',
    aircraft: 'Cessna Citation CJ2+',
    seats: '06 – 07',
    windowLabel: '4 Feb 2027, 09:30:00',
    image: '/charters/citation-fbo-evening.jpg',
    wasEstimate: 'Empty-Leg Advantage',
    nowEstimate: 'Price on Enquiry',
  },
  {
    id: 'jai-del-cj2-feb4',
    fromCity: 'Jaipur',
    fromAirport: 'Jaipur International Airport (ICAO: VIJP)',
    toCity: 'New Delhi',
    toAirport: 'Indira Gandhi International Airport (ICAO: VIDP)',
    aircraft: 'Cessna Citation CJ2+',
    seats: '06 – 07',
    windowLabel: '4 Feb 2027, 10:30:00',
    image: '/charters/citation-xls-mountains.jpg',
    wasEstimate: 'Empty-Leg Advantage',
    nowEstimate: 'Price on Enquiry',
  },
  {
    id: 'agr-del-b200-mar2',
    fromCity: 'Agra',
    fromAirport: 'Agra Air Force Station (ICAO: VIAG)',
    toCity: 'New Delhi',
    toAirport: 'Indira Gandhi International Airport (ICAO: VIDP)',
    aircraft: 'Super King Air B200',
    seats: '06 – 07',
    windowLabel: '2 Mar 2027, 10:00:00',
    image: '/charters/jet-cabin.jpg',
    wasEstimate: 'Empty-Leg Advantage',
    nowEstimate: 'Price on Enquiry',
  },
  {
    id: 'del-agr-b200-mar4',
    fromCity: 'New Delhi',
    fromAirport: 'Indira Gandhi International Airport (ICAO: VIDP)',
    toCity: 'Agra',
    toAirport: 'Agra Air Force Station (ICAO: VIAG)',
    aircraft: 'Super King Air B200',
    seats: '06 – 07',
    windowLabel: '4 Mar 2027, 10:00:00',
    image: '/charters/kingair-b200-tarmac.jpg',
    wasEstimate: 'Empty-Leg Advantage',
    nowEstimate: 'Price on Enquiry',
  },
];

export const FLEET_CATEGORIES: FleetCategory[] = [
  {
    id: 'business-jet',
    label: 'Business Jet',
    heading: 'Business Jets',
    description:
      'Engineered for time-critical executives and private families — fly direct into secondary airports with stand-up cabins, Wi-Fi, bespoke catering, and private FBO terminal clearance.',
    exteriorImage: '/charters/jet-exterior.jpg',
    cabinImage: '/charters/jet-cabin.jpg',
    models: [
      {
        name: 'Cessna Citation CJ2+ / XLS',
        seats: '6–8 Seats',
        speed: '775–815 km/h',
        range: '3,400 km',
        crew: '2 Pilots',
        desc: 'Agile light/mid-size jet ideal for Delhi–Mumbai, Ayodhya, Udaipur & Goa hops.',
      },
      {
        name: 'Hawker 850XP / 900XP',
        seats: '8–9 Seats',
        speed: '830 km/h',
        range: '4,800 km',
        crew: '2 Pilots + Cabin Host',
        desc: 'Most popular Indian stand-up mid-size cabin for domestic & non-stop Dubai charters.',
      },
      {
        name: 'Challenger 604 / Falcon 2000',
        seats: '10–14 Seats',
        speed: '870 km/h',
        range: '7,400 km',
        crew: '2 Pilots + Flight Attendant',
        desc: 'Widebody heavy jet with divan seating for Dubai, Maldives, Europe & Singapore.',
      },
    ],
  },
  {
    id: 'turboprop',
    label: 'Turboprop',
    heading: 'Turboprops',
    description:
      'Rugged short-runway performance to reach hill towns, pilgrimage airfields, and tier-2 cities where heavy jets cannot land — at unmatched hourly efficiency.',
    exteriorImage: '/charters/turboprop-pc12.jpg',
    cabinImage: '/charters/pc12-cabin.jpg',
    models: [
      {
        name: 'Beechcraft King Air B200 / C90',
        seats: '6–8 Seats',
        speed: '535 km/h',
        range: '2,800 km',
        crew: '2 Pilots',
        desc: 'Reliable pressurized twin-turboprop for Ayodhya, Khajuraho, Shirdi & Dharamshala.',
      },
      {
        name: 'Pilatus PC-12 NG',
        seats: '8–9 Seats',
        speed: '528 km/h',
        range: '3,300 km',
        crew: '2 Pilots',
        desc: 'Swiss executive cabin with large aft luggage door for golf, ski & family bags.',
      },
      {
        name: 'Super King Air 350i',
        seats: '9–10 Seats',
        speed: '578 km/h',
        range: '3,345 km',
        crew: '2 Pilots',
        desc: 'Quiet double-club cabin suited for multi-city corporate inspections.',
      },
    ],
  },
  {
    id: 'helicopter',
    label: 'Helicopter',
    heading: 'Helicopters',
    description:
      'Point-to-point rooftop, resort, and high-altitude helipad transfers — purpose-built for Char Dham VIP yatras, Ayodhya drops, luxury resort landings, and baraat flower showers.',
    exteriorImage: '/charters/vip-heli.jpg',
    cabinImage: '/destinations/char-dham.jpg',
    models: [
      {
        name: 'Airbus H125 / Bell 407',
        seats: '5–6 Pax',
        speed: '245 km/h',
        range: '600 km',
        crew: 'Certified Mountain Pilot',
        desc: 'Workhorse of Himalayan Char Dham VIP yatras & scenic aerial transfers.',
      },
      {
        name: 'Airbus H130 VIP',
        seats: '6–7 Pax',
        speed: '240 km/h',
        range: '610 km',
        crew: '1–2 Pilots',
        desc: 'Extra-wide panoramic cabin with Fenestron quiet tail rotor for luxury resorts.',
      },
      {
        name: 'AgustaWestland AW109 Grand',
        seats: '6 VIP Pax',
        speed: '285 km/h',
        range: '930 km',
        crew: '2 Pilots (Twin-Engine)',
        desc: 'Twin-engine executive comfort for night IFR capable routes, Mumbai–Pune & weddings.',
      },
    ],
  },
  {
    id: 'airliner',
    label: 'Airliner',
    heading: 'Group Airliners',
    description:
      'Move an entire destination wedding party, MICE corporate delegation, or pilgrimage sangha together on a single customized aircraft charter schedule.',
    exteriorImage: '/charters/jet-exterior.jpg',
    cabinImage: '/charters/wedding-jet.jpg',
    models: [
      {
        name: 'ATR 72 / Bombardier Q400',
        seats: '68–78 Seats',
        speed: '510–660 km/h',
        range: '1,500 km',
        crew: 'Full Airline Crew',
        desc: 'Ideal for destination wedding groups flying straight into Udaipur, Jodhpur, Goa or Ayodhya.',
      },
      {
        name: 'Embraer ERJ 145 / 175',
        seats: '50–76 Seats',
        speed: '830 km/h',
        range: '3,000 km',
        crew: 'Full Airline Crew',
        desc: 'Fast regional jet charter for corporate annual offsites and incentive delegations.',
      },
      {
        name: 'Airbus A320 / Boeing 737-800',
        seats: '150–186 Seats',
        speed: '840 km/h',
        range: '5,400 km',
        crew: 'Full Airline Crew',
        desc: 'Full commercial narrowbody charter with custom headrest branding & curated catering.',
      },
    ],
  },
];

export const HOURLY_RATES = [
  {
    category: 'Turboprop Aircraft (6–10 Pax)',
    models: 'King Air C90 / B200, Pilatus PC-12',
    hourlyRate: 'Enquire Now',
    idealFor: 'Short regional runways, Ayodhya, Shirdi & hill airfields',
  },
  {
    category: 'Light Business Jets (6–8 Pax)',
    models: 'Citation CJ2+, Phenom 300',
    hourlyRate: 'Enquire Now',
    idealFor: 'Delhi ↔ Mumbai, Udaipur, Goa, Bengaluru executive hops',
  },
  {
    category: 'Mid-Size Jets (8–10 Pax)',
    models: 'Hawker 850XP, Citation XLS, Learjet 60',
    hourlyRate: 'Enquire Now',
    idealFor: 'Stand-up corporate cabins & India ↔ Dubai flights',
  },
  {
    category: 'Heavy & Long-Range Jets (10–16 Pax)',
    models: 'Challenger 604, Falcon 2000, Global 6000',
    hourlyRate: 'Enquire Now',
    idealFor: 'Non-stop international charters (Dubai, Europe, Maldives)',
  },
  {
    category: 'Single & Twin-Engine Helicopters (5–7 Pax)',
    models: 'Bell 407, Airbus H125 / H130, AW109',
    hourlyRate: 'Enquire Now',
    idealFor: 'Char Dham VIP yatras, wedding arrivals & point-to-point drops',
  },
  {
    category: 'Group & Wedding Airliners (50–186 Pax)',
    models: 'ATR 72, Embraer ERJ 145, Airbus A320',
    hourlyRate: 'Enquire Now',
    idealFor: 'Destination wedding guests, corporate offsites & MICE delegations',
  },
];

export interface CharterTestimonial {
  quote: string;
  author: string;
  routeTag: string;
  image: string;
  alt: string;
}

export const CHARTER_TESTIMONIALS: CharterTestimonial[] = [
  {
    quote:
      '"Rishabh ji and the Trip Customizer desk took care of our senior family members as if taking their own parents on yatra — doorstep pickups, VIP darshan assistance, and seamless ground coordination from start to finish."',
    author: 'Nirmal Mehta & Delhi Family Group',
    routeTag: 'Ayodhya & VIP Spiritual Concierge',
    image: '/charters/vip-heli.jpg',
    alt: 'VIP Himalayan & Pilgrimage Helicopter Charter Concierge',
  },
  {
    quote:
      '"From Delhi FBO boarding to hotel villa transfers in Dubai, every leg was coordinated on our exact schedule with transparent itemized billing, zero airport wait time, and 24x7 WhatsApp responsiveness."',
    author: 'Corporate Executive Travel Desk',
    routeTag: 'Delhi ↔ Dubai Business Aviation Desk',
    image: '/charters/jet-exterior.jpg',
    alt: 'Executive Business Jet Climbing After FBO Takeoff',
  },
  {
    quote:
      '"Coordinating family arrivals and bespoke resort stays across Udaipur and Goa required tight timing. Trip Customizer synced flight schedules, ground fleet, and hospitality smoothly for every guest."',
    author: 'Destination Wedding & Family Concierge',
    routeTag: 'Custom Wedding & Luxury Holiday Desk',
    image: '/charters/jet-cabin.jpg',
    alt: 'Luxury Executive Private Jet Leather Cabin Interior',
  },
];

export const CHARTER_FAQS = [
  {
    q: 'How is private jet or helicopter charter pricing calculated in India?',
    a: 'Every charter proposal is tailored around your exact sector, passenger count, aircraft category, flying hours, repositioning leg (if applicable), airport landing/handling charges, crew halt, and 18% GST. Enquire with your route and travel dates to receive an instant custom quote.',
  },
  {
    q: 'When can private jets and helicopters fly (day vs night operations)?',
    a: 'Single-engine helicopters generally operate from sunrise to sunset under visual flight rules, while fixed-wing private business jets and twin-engine IFR helicopters can fly at night if both origin and destination airports support night-landing facilities.',
  },
  {
    q: 'How many days in advance should I book a charter or wedding helicopter?',
    a: 'Domestic on-demand jets can often be positioned with 3–6 hours notice subject to slot availability. Defence airfields with foreign nationals require 48+ hours clearance, and wedding helipads require 2–4 weeks lead time for District Collector, fire, and police NOCs.',
  },
  {
    q: 'What are Empty-Leg flights and how much can travelers save?',
    a: 'An empty leg is a one-way repositioning sector when an aircraft returns empty after dropping another client or moves between bases. Flexible travelers can save 30%–50% or more compared to full two-way charter rates.',
  },
  {
    q: 'What is the baggage allowance and pet policy on a private jet charter?',
    a: 'Luggage capacity depends on aircraft hold size and passenger count (typically 10–15 kg soft bags per guest on light jets/helicopters and generous cabin/hold space on heavy jets). Pet-friendly charters are available on select aircraft upon prior declaration.',
  },
  {
    q: 'What is the difference between Single-Engine and Twin-Engine helicopters?',
    a: 'Single-engine helicopters (Bell 407, Airbus H125) are ideal for daytime high-altitude hill & Char Dham yatras with 5–6 passengers, while twin-engine helicopters (AW109) add redundant power, higher weight margins, and IFR/night-capable routing for VIP corporate transfers.',
  },
  {
    q: 'Can Trip Customizer bundle private jet flights with 5★ hotels and chauffeur transfers?',
    a: 'Yes. Unlike standalone aircraft brokers, Trip Customizer builds end-to-end luxury jet-set holidays — combining private jet or helicopter charters with handpicked 5★ resorts, Udaipur palaces, VIP darshan assistance, visas, and executive ground fleet under one dedicated concierge.',
  },
  {
    q: 'Are GST invoices, VIP FBO terminal access, and NDA confidentiality included?',
    a: 'Yes. Every formal charter proposal itemizes flying hours, positioning legs, handling/watch-hour extension charges, and GST compliance, alongside private FBO terminal boarding and strict NDAs on request.',
  },
];
