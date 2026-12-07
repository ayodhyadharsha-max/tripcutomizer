export type OfferCategory = 'all' | 'festive' | 'holidays' | 'flights';

export interface TravelOffer {
  id: string;
  category: Exclude<OfferCategory, 'all'>;
  title: string;
  code: string;
  validity: string;
  image: string;
  product: string;
  badgeTone: string;
  terms: string;
  href: string;
}

export const FESTIVE_OFFERS: TravelOffer[] = [
  {
    id: 'off-xmas-1',
    category: 'festive',
    title: 'Christmas Special: Flat ₹10,000 Off Kashmir, Shimla & Snow Tours',
    code: 'XMAS10K',
    validity: 'Valid till 28 Dec 2026',
    image: '/destinations/kashmir.jpg',
    product: 'Christmas Special',
    badgeTone: 'bg-rose-600 text-white',
    terms: 'Valid on select Winter Wonderland & Christmas Eve departure packages.',
    href: '/holidays/kashmir',
  },
  {
    id: 'off-nye-2',
    category: 'festive',
    title: 'New Year 2027 Gala: Up to 20% Off Dubai & Bali Countdown Trips',
    code: 'NYE2027',
    validity: 'Valid till 05 Jan 2027',
    image: '/destinations/dubai.jpg',
    product: 'New Year 2027',
    badgeTone: 'bg-amber-500 text-slate-950',
    terms: 'Includes festive gala transfers & priority attraction slots on select stays.',
    href: '/holidays/dubai',
  },
  {
    id: 'off-xmas-3',
    category: 'festive',
    title: 'Goa & Udaipur New Year Escape: Extra ₹5,000 Instant Savings',
    code: 'CHEERS27',
    validity: 'Valid till 03 Jan 2027',
    image: '/destinations/goa.jpg',
    product: 'Year-End Getaways',
    badgeTone: 'bg-emerald-600 text-white',
    terms: 'Valid on 3-night+ beach & heritage resort bookings across India.',
    href: '/holidays/goa',
  },
  {
    id: 'off-hol-4',
    category: 'holidays',
    title: 'Flat ₹15,000 Off Europe & Switzerland Winter Guided Tours',
    code: 'WINTER15K',
    validity: 'Valid till 31 Jan 2027',
    image: '/destinations/switzerland.jpg',
    product: 'Winter Holidays',
    badgeTone: 'bg-brand-600 text-white',
    terms: 'Minimum booking value ₹1,50,000 on select group & FIT departures.',
    href: '/holidays/europe',
  },
  {
    id: 'off-hol-5',
    category: 'holidays',
    title: 'Save ₹8,000 on Bali, Phuket & Maldives Holiday Packages',
    code: 'ISLAND27',
    validity: 'Valid till 15 Jan 2027',
    image: '/destinations/bali.jpg',
    product: 'Island Deals',
    badgeTone: 'bg-sky-600 text-white',
    terms: 'Complimentary airport transfers and daily breakfast on resort packages.',
    href: '/holidays/bali',
  },
  {
    id: 'off-flt-6',
    category: 'flights',
    title: 'Flat 12% Off Christmas & New Year International Return Flights',
    code: 'FLY2027',
    validity: 'Valid till 10 Jan 2027',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=600&auto=format&fit=crop',
    product: 'Festive Flights',
    badgeTone: 'bg-indigo-600 text-white',
    terms: 'Applicable on round-trip international flights departing from India.',
    href: '/flights',
  },
];

export const OFFER_FILTER_TABS: Array<{ id: OfferCategory; label: string }> = [
  { id: 'all', label: 'All Offers' },
  { id: 'festive', label: 'Christmas & New Year' },
  { id: 'holidays', label: 'Holiday Packages' },
  { id: 'flights', label: 'Flight Deals' },
];
