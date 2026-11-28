import { HolidayPackage, ItineraryDay } from './packagesData';
import bundledPackagesRaw from './allCustomPackages.json';

const BUNDLED_PACKAGES: HolidayPackage[] = (bundledPackagesRaw as any) || [];

export interface SectorDefinition {
  region: string;
  destinationSlug: string;
  country: string;
  regionCategory: string;
  isInternational: boolean;
  cities: string[];
  count: number;
  minPrice: number;
  maxPrice: number;
  heroImage: string;
}

export const OTA_DOMESTIC_SECTORS: SectorDefinition[] = [];
export const OTA_INTERNATIONAL_SECTORS: SectorDefinition[] = [];

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9s-]/g, '')
    .replace(/[s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

let _memoizedAllCatalog: HolidayPackage[] | null = null;
let _memoizedLookupMap: Map<string, HolidayPackage> | null = null;

export const HYDERABAD_PREMIUM_PACKAGE: HolidayPackage = {
  id: 'pkg-mmt-andhra-pradesh-premium-hyderabad-getaway-3n4d-4d3n-mmt-5',
  slug: 'andhra-pradesh-premium-hyderabad-getaway-3n4d-4d3n-mmt-5',
  name: 'Premium Hyderabad Getaway (3N/4D)',
  destination: 'Andhra Pradesh',
  destinationSlug: 'andhra-pradesh',
  state: 'Andhra Pradesh & Telangana',
  stateSlug: 'andhra-pradesh',
  country: 'India',
  region: 'South India',
  isInternational: false,
  durationDays: 4,
  durationNights: 3,
  startingPrice: 27999,
  discountPrice: 35999,
  rating: 4.9,
  reviewsCount: 168,
  heroImage: '/destinations/andhra-pradesh.jpg',
  gallery: [
    'https://images.unsplash.com/photo-1605007493699-ce65834f8a00?w=1200&q=80&fm=webp&fit=crop',
    'https://images.unsplash.com/photo-1572455857811-045fb4255b5d?w=1200&q=80&fm=webp&fit=crop',
    'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?w=1200&q=80&fm=webp&fit=crop',
  ],
  highlights: [
    'Handpicked 5-Star Luxury Accommodations at Courtyard by Marriott Hyderabad',
    'Exclusive VIP Guided Charminar, Mecca Masjid & Chowmahalla Palace Heritage Walk',
    'Full-Day Ramoji Film City Grand Studio Experience with Express Passes',
    'Golconda Fort Sound & Light Show & Royal Qutb Shahi Tombs Tour',
    'Private AC Sedan Cab reserved exclusively for your travel group',
    'Daily Lavish Buffet Breakfast & Chef-Crafted Multi-Cuisine Dinners',
  ],
  inclusions: [
    '3 Nights accommodation in 5-Star Luxury Hotel (Courtyard by Marriott Hyderabad)',
    'Daily Lavish Buffet Breakfast and Chef-Crafted Dinners (MAP Plan)',
    'Private AC Sedan vehicle for all airport/station transfers and scheduled sightseeing',
    'Full-day excursion to Ramoji Film City with entry tickets included',
    'Evening heritage boat cruise at Hussain Sagar Lake with Buddha statue views',
    'All toll taxes, parking charges, interstate permits, fuel, and driver allowances',
    'Dedicated 24x7 Trip Customizer on-trip concierge assistance',
  ],
  exclusions: [
    'Airfare or train tickets (available upon request at actual flight rates)',
    'Monument camera fees, joy rides, and personal adventure activities',
    'Personal expenses such as laundry, room service, alcoholic beverages, and tips',
    'Any services or meals not explicitly mentioned in the inclusions list',
  ],
  itinerary: [
    {
      dayNumber: 1,
      title: 'Arrival in Hyderabad & Iconic Charminar & Chowmahalla Palace Heritage Tour',
      description: 'Arrive at Rajiv Gandhi International Airport (HYD) or Hyderabad / Secunderabad Railway Station. Meet our private chauffeur and transfer to your luxury hotel. After refreshment, proceed on an enchanting heritage tour covering the world-famous Charminar, historic Mecca Masjid, the perfume and bangle lanes of Laad Bazaar, and the royal Chowmahalla Palace of the Nizams. In the evening, savor authentic Hyderabadi cuisine.',
      meals: ['Dinner'],
      activities: [
        'Private Airport / Railway Station Pickup & Luxury Hotel Check-in',
        'Charminar & Historic Mecca Masjid Heritage Walk',
        'Chowmahalla Palace Nizam State Rooms & Vintage Car Gallery',
        'Laad Bazaar Traditional Choodi & Ittar Shopping Walk',
      ],
      hotel: 'Courtyard by Marriott Hyderabad',
      transfers: 'Private AC Cab Airport / Station Pickup & City Sightseeing',
    },
    {
      dayNumber: 2,
      title: 'Full-Day Ramoji Film City Grand Studio Tour & Thematic Shows',
      description: 'Begin the day with an indulgent buffet breakfast at the hotel. Board your private vehicle for a full-day excursion to Ramoji Film City—the Guinness World Record holder as the world’s largest integrated film studio complex. Explore magnificent film sets, the Japanese Garden, action stunt shows, live dance performances at Eureka, the Action Studio, and cinematic illusions. Return to the hotel by evening for dinner and leisure.',
      meals: ['Breakfast', 'Dinner'],
      activities: [
        'Full-Day Excursion to Ramoji Film City with Guided Studio Tour',
        'Live Action Stunt Shows & Eureka Cultural Performances',
        'Film Set Explorations (Bahubali Sets, London Street & Mughal Gardens)',
        'Eco-Zone Bird Park & Butterfly Garden Exploration',
      ],
      hotel: 'Courtyard by Marriott Hyderabad',
      transfers: 'Private AC Cab for Full-Day Ramoji Film City Excursion',
    },
    {
      dayNumber: 3,
      title: 'Golconda Fort, Royal Qutb Shahi Tombs, Salar Jung Museum & Hussain Sagar Sunset',
      description: 'After morning breakfast, head to the majestic Golconda Fort—a legendary medieval citadel renowned for its acoustic engineering and diamond vaults (once home to the Koh-i-Noor). Continue to the nearby Qutb Shahi Tombs with their grand domed architecture. Next, visit the world-famous Salar Jung Museum, housing extraordinary rare artifacts and the Veiled Rebecca statue. Finish the day with a serene boat ride on Hussain Sagar Lake offering panoramic sunset views of the monolithic Buddha Statue and Birla Mandir on Naubat Pahad.',
      meals: ['Breakfast', 'Dinner'],
      activities: [
        'Golconda Fort Citadel Tour with Acoustic Clapping Portico & Royal Pavilions',
        'Qutb Shahi Royal Tombs & Garden Monuments Tour',
        'Salar Jung Museum Artifacts & Musical Clock Viewing',
        'Hussain Sagar Lake Scenic Sunset Boat Cruise to Buddha Statue',
        'Birla Mandir White Marble Temple Visit on Naubat Pahad',
      ],
      hotel: 'Courtyard by Marriott Hyderabad',
      transfers: 'Private AC Cab for Full-Day Heritage & Lake Sightseeing',
    },
    {
      dayNumber: 4,
      title: 'Shilparamam Cultural Village & Airport / Station Departure Transfer',
      description: 'Savor a leisurely buffet breakfast at your hotel. Complete hotel check-out formalities. Depending on your flight or train schedule, visit Shilparamam Arts & Crafts Village to shop for authentic handlooms, pearls, and brass artifacts, or explore Hitec City Cyber Towers. Your chauffeur will provide a smooth transfer to Rajiv Gandhi International Airport (HYD) or Railway Station for your onward journey with unforgettable memories.',
      meals: ['Breakfast'],
      activities: [
        'Morning Buffet Breakfast & Smooth Luxury Hotel Check-out',
        'Shilparamam Cultural Arts & Crafts Village Handloom Shopping',
        'Private AC Vehicle Drop to Airport / Railway Station',
      ],
      hotel: 'Check-out completed (Departure Day)',
      transfers: 'Private AC Cab Departure Airport / Railway Station Drop',
    },
  ],
  hotels: [
    {
      name: 'Courtyard by Marriott Hyderabad',
      city: 'Hyderabad',
      rating: '4.9',
      nights: 3,
    },
  ],
  faqs: [
    {
      question: 'Is Premium Hyderabad Getaway 100% customizable?',
      answer: 'Yes! You can customize your hotel tier between 4-Star Deluxe and 5-Star Luxury, adjust night stays, add extra sightseeing (like Snow World or Wonderla), or include flight bookings.',
    },
    {
      question: 'Which hotels are provided in 4-Star Deluxe and 5-Star Luxury tiers?',
      answer: 'For 5-Star Luxury, accommodations are provided at Courtyard by Marriott Hyderabad with complimentary lavish buffet breakfast. For 4-Star Deluxe, stays are arranged at Grand Continent Premier Banjara Hills.',
    },
    {
      question: 'Are Ramoji Film City entry tickets included in this tour package?',
      answer: 'Yes, full-day Ramoji Film City entry tickets with studio tours and live entertainment shows are included in this package along with private round-trip vehicle transfers.',
    },
    {
      question: 'Is airport pickup and drop included in the package?',
      answer: 'Yes, dedicated round-trip private AC cab transfers from Rajiv Gandhi International Airport (HYD) or Secunderabad/Hyderabad Railway Station are fully included.',
    },
  ],
  theme: 'Luxury Getaway',
  hotelCategory: '5-Star Luxury',
  mealPlan: 'Daily Buffet Breakfast & Dinner',
  flightsIncluded: false,
  transfersIncluded: true,
  departureCity: 'Flexible Origin / Hyderabad Pickup',
  batch_source: 'mmt_sync',
};

export const HYDERABAD_CITYSCAPE_PACKAGE: HolidayPackage = {
  id: 'pkg-mmt-andhra-pradesh-hyderabad-cityscape-escape-4n5d-5d4n-mmt-1',
  slug: 'andhra-pradesh-hyderabad-cityscape-escape-4n5d-5d4n-mmt-1',
  name: 'Hyderabad Cityscape Escape (4N/5D)',
  destination: 'Andhra Pradesh',
  destinationSlug: 'andhra-pradesh',
  state: 'Andhra Pradesh & Telangana',
  stateSlug: 'andhra-pradesh',
  country: 'India',
  region: 'South India',
  isInternational: false,
  durationDays: 5,
  durationNights: 4,
  startingPrice: 19999,
  discountPrice: 24999,
  rating: 4.8,
  reviewsCount: 142,
  heroImage: 'https://images.unsplash.com/photo-1572455857811-045fb4255b5d?w=1200&q=80&fm=webp&fit=crop',
  gallery: [
    'https://images.unsplash.com/photo-1572455857811-045fb4255b5d?w=1200&q=80&fm=webp&fit=crop',
    'https://images.unsplash.com/photo-1605007493699-ce65834f8a00?w=1200&q=80&fm=webp&fit=crop',
    'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?w=1200&q=80&fm=webp&fit=crop',
  ],
  highlights: [
    'Full-Day Ramoji Film City studio tour & Snow World indoor snow park',
    'Nizam Heritage Trail: Charminar, Mecca Masjid & Chowmohalla Palace',
    'World-famous Salarjung Museum & Hyderabadi pearl shopping',
    'Hussain Sagar Lake boat cruise to monolithic Buddha statue',
    'Verified Stay at The Cent Hotel Hyderabad (3★ Standard)',
    'Private AC Sedan Cab reserved exclusively for your travel group',
  ],
  inclusions: [
    '4 Nights stay in verified 3-Star Standard hotel (The Cent Hotel Hyderabad)',
    'Daily Breakfast & Dinner Included (MAP Plan)',
    'Private AC Sedan vehicle for all airport/station transfers and scheduled sightseeing',
    'Full-day Ramoji Film City tour excursion with entry passes included',
    'Hussain Sagar Lake boat cruise ticket to monolithic Buddha statue',
    'All toll taxes, parking fees, driver allowance, and 5% GST included',
    '24x7 Trip Customizer on-trip phone assistance',
  ],
  exclusions: [
    'Airfare or train tickets (available upon request at live rates)',
    'Monument camera tickets, joy rides, and personal adventure activities',
    'Personal expenses like laundry, room service, alcoholic drinks, and driver tips',
    'Any meals or beverages not explicitly listed in package inclusions',
  ],
  itinerary: [
    {
      dayNumber: 1,
      title: 'Arrival in Hyderabad & Historic Charminar & Laad Bazaar Walk',
      description: 'Arrive at Rajiv Gandhi International Airport (HYD) or Hyderabad / Secunderabad Railway Station. Meet our private chauffeur and transfer to your verified 3-Star hotel. After check-in and leisure, proceed to the iconic Charminar, Mecca Masjid, Chowmahalla Palace, and Laad Bazaar famous for lacquer bangles and pearls.',
      meals: ['Breakfast'],
      activities: [
        'Private Airport / Railway Station Pickup & Hotel Check-in',
        'Charminar & Mecca Masjid Heritage Walk',
        'Chowmahalla Palace Nizami Architecture Visit',
        'Laad Bazaar Traditional Choodi & Pearl Shopping',
      ],
      hotel: 'The Cent Hotel Hyderabad',
      transfers: 'Private AC Cab Airport / Station Pickup & City Sightseeing',
    },
    {
      dayNumber: 2,
      title: 'Full-Day Ramoji Film City Cinematic Tour & Studio Shows',
      description: 'Enjoy delicious morning breakfast at hotel. Embark on a full-day private excursion to the world-famous Ramoji Film City. Discover the magical film sets, live stunt shows, Action Studio, Eureka cultural performances, and thematic Mughal & Japanese gardens. Return to hotel in the evening.',
      meals: ['Breakfast'],
      activities: [
        'Full-Day Excursion to Ramoji Film City Studio Tour',
        'Live Action Stunt Shows & Eureka Dance Performances',
        'Film Set Explorations & Action Studio Illusions',
        'Eco-Zone Bird Park & Butterfly Garden Walk',
      ],
      hotel: 'The Cent Hotel Hyderabad',
      transfers: 'Private AC Cab Full-Day Ramoji Film City Sightseeing',
    },
    {
      dayNumber: 3,
      title: 'Golconda Fort, Royal Qutb Shahi Tombs & Salar Jung Museum',
      description: 'Morning breakfast at hotel. Head to the legendary medieval Golconda Fort, known for its acoustic clapping portico and royal palaces. Visit the nearby Qutb Shahi Tombs set within landscaped gardens. Continue to the renowned Salar Jung Museum housing rare antiquities and the Veiled Rebecca sculpture.',
      meals: ['Breakfast'],
      activities: [
        'Golconda Fort Citadel Tour with Clapping Portico & Royal Pavilions',
        'Qutb Shahi Royal Tombs & Garden Monuments Tour',
        'Salar Jung Museum Rare Antiquities & Musical Clock Viewing',
      ],
      hotel: 'The Cent Hotel Hyderabad',
      transfers: 'Private AC Cab for Full-Day Heritage Sightseeing',
    },
    {
      dayNumber: 4,
      title: 'Birla Mandir, Hussain Sagar Boat Cruise, Lumbini Park & NTR Gardens',
      description: 'After morning breakfast, visit the pristine white marble Birla Mandir perched atop Naubat Pahad overlooking the city. Take a scenic boat cruise on Hussain Sagar Lake to the monolithic Buddha Statue. In the evening, explore Lumbini Park with its musical dancing fountain and relax at NTR Gardens.',
      meals: ['Breakfast'],
      activities: [
        'Birla Mandir White Marble Temple Visit on Naubat Pahad',
        'Hussain Sagar Lake Scenic Boat Ride to Buddha Statue',
        'Lumbini Park Musical Dancing Fountain Show',
        'NTR Gardens Leisure Walk & Scenic Viewpoints',
      ],
      hotel: 'The Cent Hotel Hyderabad',
      transfers: 'Private AC Cab for Lake & Temple Sightseeing',
    },
    {
      dayNumber: 5,
      title: 'Shilparamam Arts & Crafts Village & Departure Transfer',
      description: 'Enjoy breakfast at hotel and complete check-out formalities. Depending on your departure flight or train timing, visit Shilparamam Arts & Crafts Village for traditional handloom textiles and handicrafts. Chauffeur transfer to Hyderabad Airport or Railway Station for your return journey.',
      meals: ['Breakfast'],
      activities: [
        'Morning Breakfast & Hotel Check-out',
        'Shilparamam Cultural Arts & Crafts Village Shopping',
        'Private AC Vehicle Drop to Airport / Railway Station',
      ],
      hotel: 'Check-out completed (Departure Day)',
      transfers: 'Private AC Cab Departure Airport / Railway Station Drop',
    },
  ],
  hotels: [
    {
      name: 'The Cent Hotel Hyderabad',
      city: 'Hyderabad',
      rating: '4.8',
      nights: 4,
    },
  ],
  faqs: [
    {
      question: 'What hotel category is provided in this package?',
      answer: 'This package includes verified 3-Star Standard accommodations (The Cent Hotel Hyderabad) with clean, hygienic AC rooms, attached bath, and daily breakfast. You can upgrade to 4-Star Deluxe or 5-Star Luxury anytime.',
    },
    {
      question: 'Is Ramoji Film City entry ticket included in this tour?',
      answer: 'Yes, full-day Ramoji Film City general entry tickets with studio tour and live entertainment shows are included with private cab transfers.',
    },
    {
      question: 'Can this Hyderabad tour package be customized?',
      answer: 'Yes! All travel dates, hotel choices (3★, 4★, or 5★), vehicle type, and sightseeing spots are 100% customizable.',
    },
  ],
  theme: 'Cityscape Escape',
  hotelCategory: '3-Star Standard',
  mealPlan: 'Breakfast & Dinner Included',
  flightsIncluded: false,
  transfersIncluded: true,
  departureCity: 'Flexible Origin / Hyderabad Pickup',
  batch_source: 'mmt_sync',
};

export const HYDERABAD_EXCITING_RAMOJI_PACKAGE: HolidayPackage = {
  id: 'pkg-mmt-andhra-pradesh-exciting-hyderabad-with-ramoji-film-city-3n4d-4d3n-mmt-3',
  slug: 'andhra-pradesh-exciting-hyderabad-with-ramoji-film-city-3n4d-4d3n-mmt-3',
  name: 'Exciting Hyderabad with Ramoji Film City (3N/4D)',
  destination: 'Andhra Pradesh',
  destinationSlug: 'andhra-pradesh',
  state: 'Andhra Pradesh & Telangana',
  stateSlug: 'andhra-pradesh',
  country: 'India',
  region: 'South India',
  isInternational: false,
  durationDays: 4,
  durationNights: 3,
  startingPrice: 13999,
  discountPrice: 16999,
  rating: 4.8,
  reviewsCount: 135,
  heroImage: 'https://images.unsplash.com/photo-1572455857811-045fb4255b5d?w=1200&q=80&fm=webp&fit=crop',
  gallery: [
    'https://images.unsplash.com/photo-1572455857811-045fb4255b5d?w=1200&q=80&fm=webp&fit=crop',
    'https://images.unsplash.com/photo-1605007493699-ce65834f8a00?w=1200&q=80&fm=webp&fit=crop',
    'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?w=1200&q=80&fm=webp&fit=crop',
  ],
  highlights: [
    'Verified Stay at The Cent Hotel Hyderabad (3★ Standard)',
    'Full-Day Excursion to Ramoji Film City with Guided Studio Passes Included',
    'Heritage Walk: Charminar, Mecca Masjid & Chowmahalla Palace',
    'Acoustic Golconda Fort & Royal Qutb Shahi Tombs Tour',
    'Evening Hussain Sagar Lake Boat Cruise with Monolithic Buddha Views',
    'Private AC Sedan Cab reserved exclusively for all transfers & sightseeing',
  ],
  inclusions: [
    '3 Nights accommodation at The Cent Hotel Hyderabad (3★ Standard)',
    'Daily Breakfast & Dinner Included (MAP Plan)',
    'Private AC Sedan vehicle for all airport/station transfers and scheduled sightseeing',
    'Full-day Ramoji Film City tour excursion with entry tickets included',
    'Hussain Sagar Lake boat cruise ticket to monolithic Buddha statue',
    'All toll taxes, parking fees, driver allowance, and 5% GST included',
    '24x7 Trip Customizer on-trip dedicated concierge support',
  ],
  exclusions: [
    'Airfare or train tickets (available upon request at live rates)',
    'Monument camera fees, joy rides, and personal adventure activities',
    'Personal expenses like laundry, room service, alcoholic drinks, and tips',
    'Any services or meals not explicitly mentioned in package inclusions',
  ],
  itinerary: [
    {
      dayNumber: 1,
      title: 'Arrival in Hyderabad & Historic Charminar & Laad Bazaar Walk',
      description: 'Arrive at Rajiv Gandhi International Airport (HYD) or Hyderabad / Secunderabad Railway Station. Meet our private chauffeur and transfer to The Cent Hotel Hyderabad. After check-in and leisure, proceed to the iconic Charminar, Mecca Masjid, Chowmahalla Palace, and Laad Bazaar famous for lacquer bangles and pearls.',
      meals: ['Dinner'],
      activities: [
        'Private Airport / Railway Station Pickup & Check-in at The Cent Hotel Hyderabad',
        'Charminar & Historic Mecca Masjid Heritage Walk',
        'Chowmahalla Palace Nizami Architecture Visit',
        'Laad Bazaar Traditional Choodi & Pearl Shopping Walk',
      ],
      hotel: 'The Cent Hotel Hyderabad',
      transfers: 'Private AC Cab Airport / Station Pickup & City Sightseeing',
    },
    {
      dayNumber: 2,
      title: 'Full-Day Ramoji Film City Studio Tour & Live Shows',
      description: 'Enjoy delicious morning breakfast at hotel. Embark on a full-day private excursion to the world-famous Ramoji Film City. Discover magical film sets, live stunt shows, Action Studio, Eureka cultural performances, and thematic gardens. Return to The Cent Hotel Hyderabad in the evening.',
      meals: ['Breakfast', 'Dinner'],
      activities: [
        'Full-Day Excursion to Ramoji Film City Studio Tour',
        'Live Action Stunt Shows & Eureka Dance Performances',
        'Film Set Explorations & Action Studio Illusions',
        'Eco-Zone Bird Park & Butterfly Garden Walk',
      ],
      hotel: 'The Cent Hotel Hyderabad',
      transfers: 'Private AC Cab Full-Day Ramoji Film City Sightseeing',
    },
    {
      dayNumber: 3,
      title: 'Golconda Fort, Qutb Shahi Tombs, Salar Jung Museum & Hussain Sagar Sunset',
      description: 'Morning breakfast at hotel. Head to the legendary medieval Golconda Fort, known for its acoustic clapping portico and royal palaces. Visit the nearby Qutb Shahi Tombs. Continue to Salar Jung Museum. Finish with a scenic sunset boat cruise on Hussain Sagar Lake.',
      meals: ['Breakfast', 'Dinner'],
      activities: [
        'Golconda Fort Citadel Tour with Clapping Portico & Royal Pavilions',
        'Qutb Shahi Royal Tombs & Garden Monuments Tour',
        'Salar Jung Museum Rare Antiquities & Musical Clock Viewing',
        'Hussain Sagar Lake Scenic Sunset Boat Cruise to Buddha Statue',
      ],
      hotel: 'The Cent Hotel Hyderabad',
      transfers: 'Private AC Cab for Full-Day Heritage & Lake Sightseeing',
    },
    {
      dayNumber: 4,
      title: 'Birla Mandir & Airport / Station Departure Transfer',
      description: 'After breakfast, check out of The Cent Hotel Hyderabad. Visit the serene white marble Birla Mandir atop Naubat Pahad offering panoramic vistas of the twin cities. Chauffeur transfer to Hyderabad Airport or Railway Station for your return journey.',
      meals: ['Breakfast'],
      activities: [
        'Birla Mandir White Marble Temple Visit on Naubat Pahad',
        'Leisure Pearl & Handicraft Shopping in Abids / Banjara Hills',
        'Private AC Vehicle Drop to Airport / Railway Station',
      ],
      hotel: 'Check-out completed (Departure Day)',
      transfers: 'Private AC Cab Departure Airport / Railway Station Drop',
    },
  ],
  hotels: [
    {
      name: 'The Cent Hotel Hyderabad',
      city: 'Hyderabad',
      rating: '4.8',
      nights: 3,
    },
  ],
  faqs: [
    {
      question: 'Which hotels are provided in this Ramoji Film City package?',
      answer: 'This package includes verified 3-Star accommodations at The Cent Hotel Hyderabad with attached bath, clean AC rooms, and daily meals. Upgrades to Grand Continent Premier Banjara Hills (4★ Deluxe) and Courtyard by Marriott Hyderabad (5★ Luxury) are available.',
    },
    {
      question: 'Are Ramoji Film City tickets included?',
      answer: 'Yes! Full-day general entry tickets with guided studio tours and live entertainment shows are included with private vehicle transfers.',
    },
  ],
  theme: 'Entertainment & Heritage',
  hotelCategory: '3-Star Standard',
  mealPlan: 'Breakfast & Dinner Included',
  flightsIncluded: false,
  transfersIncluded: true,
  departureCity: 'Flexible Origin / Hyderabad Pickup',
  batch_source: 'mmt_sync',
};

export const HYDERABAD_WEEKEND_SPECIAL_PACKAGE: HolidayPackage = {
  id: 'pkg-mmt-andhra-pradesh-hyderabad-getaway-weekend-special-2n3d-3d2n-mmt-4',
  slug: 'andhra-pradesh-hyderabad-getaway-weekend-special-2n3d-3d2n-mmt-4',
  name: 'Hyderabad Getaway Weekend Special (2N/3D)',
  destination: 'Andhra Pradesh',
  destinationSlug: 'andhra-pradesh',
  state: 'Andhra Pradesh & Telangana',
  stateSlug: 'andhra-pradesh',
  country: 'India',
  region: 'South India',
  isInternational: false,
  durationDays: 3,
  durationNights: 2,
  startingPrice: 10999,
  discountPrice: 12999,
  rating: 4.8,
  reviewsCount: 118,
  heroImage: '/destinations/andhra-pradesh.jpg',
  gallery: [
    'https://images.unsplash.com/photo-1605007493699-ce65834f8a00?w=1200&q=80&fm=webp&fit=crop',
    'https://images.unsplash.com/photo-1572455857811-045fb4255b5d?w=1200&q=80&fm=webp&fit=crop',
  ],
  highlights: [
    'Verified Stay at The Cent Hotel Hyderabad (3★ Standard)',
    'Charminar, Mecca Masjid, Laad Bazaar Pearl Market Heritage Tour',
    'Golconda Fort Sound & Light Evening Extravaganza',
    'Salar Jung Museum Antiquities & Veiled Rebecca Sculpture',
    'Hussain Sagar Lake Boat Ride & Lumbini Park Musical Fountain',
    'Private AC Sedan Cab for Station/Airport Transfers & Sightseeing',
  ],
  inclusions: [
    '2 Nights accommodation at The Cent Hotel Hyderabad (3★ Standard)',
    'Daily Breakfast & Dinner Included (MAP Plan)',
    'Private AC Sedan vehicle for all airport/station transfers and scheduled sightseeing',
    'Hussain Sagar Lake boat cruise ticket to monolithic Buddha statue',
    'All toll taxes, parking fees, driver allowance, and 5% GST included',
    '24x7 Trip Customizer on-trip dedicated concierge support',
  ],
  exclusions: [
    'Airfare or train tickets (available upon request at live rates)',
    'Monument camera fees, joy rides, and personal adventure activities',
    'Personal expenses like laundry, room service, alcoholic drinks, and tips',
    'Any services or meals not explicitly mentioned in package inclusions',
  ],
  itinerary: [
    {
      dayNumber: 1,
      title: 'Arrival in Hyderabad & Charminar Heritage Trail',
      description: 'Morning pickup from Hyderabad Airport or Railway Station. Check-in at The Cent Hotel Hyderabad. Visit the historic Charminar, Mecca Masjid, Chowmahalla Palace, and shop for pearls in Laad Bazaar. Evening visit to Golconda Fort for the Sound & Light show.',
      meals: ['Dinner'],
      activities: [
        'Private Pickup & Check-in at The Cent Hotel Hyderabad',
        'Charminar & Mecca Masjid Walk',
        'Chowmahalla Palace Nizam State Rooms',
        'Golconda Fort Sound & Light Evening Show',
      ],
      hotel: 'The Cent Hotel Hyderabad',
      transfers: 'Private AC Cab Station/Airport Pickup & Heritage Sightseeing',
    },
    {
      dayNumber: 2,
      title: 'Salar Jung Museum, Birla Mandir & Hussain Sagar Lake Cruise',
      description: 'Morning breakfast. Tour the legendary Salar Jung Museum. Afternoon visit to the hilltop white marble Birla Mandir. In the evening, enjoy a boat cruise on Hussain Sagar Lake with breathtaking views of the monolithic Buddha statue and Lumbini Park laser fountain.',
      meals: ['Breakfast', 'Dinner'],
      activities: [
        'Salar Jung Museum Artifacts & Musical Clock',
        'Birla Mandir Hilltop Views & Darshan',
        'Hussain Sagar Boat Ride to Buddha Statue',
        'Lumbini Park Musical Fountain Show',
      ],
      hotel: 'The Cent Hotel Hyderabad',
      transfers: 'Private AC Cab City Sightseeing',
    },
    {
      dayNumber: 3,
      title: 'Shilparamam Crafts Village & Airport / Station Departure Drop',
      description: 'Breakfast at hotel and check-out. Visit Shilparamam Arts & Crafts Village for traditional Hyderabadi souvenirs and handlooms. Chauffeur transfer to Hyderabad Airport or Railway Station for onward journey.',
      meals: ['Breakfast'],
      activities: [
        'Breakfast & Check-out Formalities',
        'Shilparamam Arts & Crafts Village Shopping',
        'Private AC Vehicle Drop to Airport / Railway Station',
      ],
      hotel: 'Check-out completed (Departure Day)',
      transfers: 'Private AC Cab Departure Airport / Railway Station Drop',
    },
  ],
  hotels: [
    {
      name: 'The Cent Hotel Hyderabad',
      city: 'Hyderabad',
      rating: '4.8',
      nights: 2,
    },
  ],
  faqs: [
    {
      question: 'Which hotels are included in this weekend getaway?',
      answer: 'This package includes verified 3-Star accommodations at The Cent Hotel Hyderabad. Upgrades to Grand Continent Premier Banjara Hills (4★ Deluxe) and Courtyard by Marriott Hyderabad (5★ Luxury) can be selected on request.',
    },
  ],
  theme: 'Weekend Getaway',
  hotelCategory: '3-Star Standard',
  mealPlan: 'Breakfast & Dinner Included',
  flightsIncluded: false,
  transfersIncluded: true,
  departureCity: 'Flexible Origin / Hyderabad Pickup',
  batch_source: 'mmt_sync',
};

export const HYDERABAD_SRISAILAM_PACKAGE: HolidayPackage = {
  id: 'pkg-mmt-andhra-pradesh-hyderabad-with-srisailam-temple-visit-3n4d-4d3n-mmt-1',
  slug: 'andhra-pradesh-hyderabad-with-srisailam-temple-visit-3n4d-4d3n-mmt-1',
  name: 'Hyderabad with Srisailam Temple Visit (3N/4D)',
  destination: 'Andhra Pradesh',
  destinationSlug: 'andhra-pradesh',
  state: 'Andhra Pradesh & Telangana',
  stateSlug: 'andhra-pradesh',
  country: 'India',
  region: 'South India',
  isInternational: false,
  durationDays: 4,
  durationNights: 3,
  startingPrice: 19969,
  discountPrice: 24999,
  rating: 4.9,
  reviewsCount: 145,
  heroImage: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?w=1200&q=80&fm=webp&fit=crop',
  gallery: [
    'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?w=1200&q=80&fm=webp&fit=crop',
    'https://images.unsplash.com/photo-1605007493699-ce65834f8a00?w=1200&q=80&fm=webp&fit=crop',
    'https://images.unsplash.com/photo-1572455857811-045fb4255b5d?w=1200&q=80&fm=webp&fit=crop',
  ],
  highlights: [
    'Verified Stay at The Cent Hotel Hyderabad (3★ Standard)',
    'Holy Srisailam Mallikarjuna Swamy Jyotirlinga Darshan & Bhramaramba Devi Shakti Peeth',
    'Scenic Nallamala Forest Drive & Srisailam Dam Krishna River Viewpoint',
    'Patala Ganga Ropeway & Pavanadhara Boat Ride Experience',
    'Hyderabad Nizam Heritage: Charminar & Salar Jung Museum',
    'Private Dedicated AC Sedan Cab from Hyderabad Pickup to Drop',
  ],
  inclusions: [
    '2 Nights stay at The Cent Hotel Hyderabad & 1 Night stay at Hotel Haritha Srisailam (3★ Standard)',
    'Daily Breakfast & Dinner Included (MAP Plan)',
    'Private AC Sedan vehicle from Hyderabad pickup to Srisailam and return with all sightseeing',
    'Assistance with special Srisailam temple darshan queues',
    'All toll taxes, forest entry permits, parking fees, driver allowance, and 5% GST included',
    '24x7 Trip Customizer on-trip dedicated concierge support',
  ],
  exclusions: [
    'Airfare or train tickets (available upon request at live rates)',
    'Special pooja/abhishekam tickets at Srisailam temple',
    'Camera tickets, ropeway rides, and personal adventure activities',
    'Personal expenses like room service, laundry, extra snacks, and tips',
    'Any services or meals not explicitly mentioned in package inclusions',
  ],
  itinerary: [
    {
      dayNumber: 1,
      title: 'Arrival in Hyderabad & City Heritage Exploration',
      description: 'Morning pickup from Hyderabad Airport or Railway Station. Check-in at The Cent Hotel Hyderabad. Visit Charminar, Mecca Masjid, Chowmahalla Palace, and Salar Jung Museum. Evening boat ride at Hussain Sagar Lake.',
      meals: ['Dinner'],
      activities: [
        'Private Pickup & Check-in at The Cent Hotel Hyderabad',
        'Charminar & Mecca Masjid Walk',
        'Salar Jung Museum Rare Antiquities Tour',
        'Hussain Sagar Lake Sunset Boat Cruise',
      ],
      hotel: 'The Cent Hotel Hyderabad',
      transfers: 'Private AC Cab Station/Airport Pickup & City Sightseeing',
    },
    {
      dayNumber: 2,
      title: 'Scenic Drive to Srisailam via Nallamala Hills & Mallikarjuna Darshan',
      description: 'Early morning breakfast and drive to Srisailam (approx. 215 km / 5 hrs) winding through scenic Nallamala Tiger Reserve forests. En route visit Srisailam Dam on the Krishna River. Check-in at Hotel Haritha Srisailam. Proceed for sacred darshan of Mallikarjuna Swamy (one of the 12 sacred Jyotirlingas) and Goddess Bhramaramba Devi (Shakti Peeth). Overnight stay in Srisailam.',
      meals: ['Breakfast', 'Dinner'],
      activities: [
        'Scenic Drive through Nallamala Forest Tiger Reserve',
        'Srisailam Krishna Dam Viewpoint Stopover',
        'Mallikarjuna Swamy Jyotirlinga Sacred Darshan',
        'Bhramaramba Devi Shakti Peeth Visit & Evening Aarti',
      ],
      hotel: 'Hotel Haritha Srisailam',
      transfers: 'Private AC Cab Hyderabad to Srisailam with En-route Sightseeing',
    },
    {
      dayNumber: 3,
      title: 'Patala Ganga, Sakshi Ganapathi & Return Drive to Hyderabad',
      description: 'Morning visit to Patala Ganga via scenic ropeway with a peaceful boat ride on Krishna River. Visit Sakshi Ganapathi temple where Lord Ganesha notes every pilgrim’s visit. After breakfast, embark on the picturesque drive back to Hyderabad. Check-in at The Cent Hotel Hyderabad for dinner and rest.',
      meals: ['Breakfast', 'Dinner'],
      activities: [
        'Patala Ganga Ropeway & Krishna River Boat Ride',
        'Sakshi Ganapathi & Paladhara Panchadhara Visit',
        'Picturesque Return Drive through Forest Hills to Hyderabad',
        'Evening Leisure at The Cent Hotel Hyderabad',
      ],
      hotel: 'The Cent Hotel Hyderabad',
      transfers: 'Private AC Cab Srisailam to Hyderabad Return Transfer',
    },
    {
      dayNumber: 4,
      title: 'Birla Mandir & Airport / Station Departure Transfer',
      description: 'Enjoy breakfast at hotel and complete check-out. Visit the hilltop white marble Birla Mandir for panoramic city views. Chauffeur drop to Hyderabad Airport or Railway Station for onward return journey.',
      meals: ['Breakfast'],
      activities: [
        'Birla Mandir White Marble Temple & Panoramic Viewpoint',
        'Hyderabad Pearl & Bangle Shopping Time',
        'Private AC Vehicle Drop to Airport / Railway Station',
      ],
      hotel: 'Check-out completed (Departure Day)',
      transfers: 'Private AC Cab Departure Airport / Railway Station Drop',
    },
  ],
  hotels: [
    {
      name: 'The Cent Hotel Hyderabad',
      city: 'Hyderabad',
      rating: '4.8',
      nights: 2,
    },
    {
      name: 'Hotel Haritha Srisailam',
      city: 'Srisailam',
      rating: '4.7',
      nights: 1,
    },
  ],
  faqs: [
    {
      question: 'Which hotels are included in this Hyderabad & Srisailam package?',
      answer: 'This package includes verified 3-Star accommodations at The Cent Hotel Hyderabad (2 nights) and Hotel Haritha Srisailam (1 night). Upgrades in Hyderabad to Grand Continent Premier Banjara Hills (4★ Deluxe) and Courtyard by Marriott Hyderabad (5★ Luxury) are available.',
    },
    {
      question: 'Is Srisailam temple darshan assistance included?',
      answer: 'Yes! Our chauffeur and local coordinators assist with temple protocol, timings, and queuing guidance for smooth Mallikarjuna Jyotirlinga darshan.',
    },
  ],
  theme: 'Pilgrimage & Heritage',
  hotelCategory: '3-Star Standard',
  mealPlan: 'Breakfast & Dinner Included',
  flightsIncluded: false,
  transfersIncluded: true,
  departureCity: 'Flexible Origin / Hyderabad Pickup',
  batch_source: 'mmt_sync',
};

export const VIZAG_ADVENTURE_ESCAPE_PACKAGE: HolidayPackage = {
  id: 'pkg-admin-andhra-pradesh-vizag-adventure-escape-2n-3d',
  slug: 'andhra-pradesh-vizag-adventure-escape-2n-3d',
  name: 'Vizag Adventure Escape (2N/3D)',
  destination: 'Andhra Pradesh',
  destinationSlug: 'andhra-pradesh',
  state: 'Andhra Pradesh',
  stateSlug: 'andhra-pradesh',
  country: 'India',
  region: 'South India',
  isInternational: false,
  durationDays: 3,
  durationNights: 2,
  startingPrice: 9499,
  discountPrice: 12999,
  rating: 4.8,
  reviewsCount: 128,
  heroImage: '/packages/araku/araku-valley-card.webp',
  gallery: [
    '/packages/araku/araku-valley-card.webp',
    '/packages/araku/ananthagiri-hills.avif',
    '/packages/araku/borra-caves.avif',
    '/packages/araku/katiki-waterfalls.avif',
    '/packages/araku/chaparai-waterfalls.avif',
    '/packages/araku/padmapuram-gardens.avif',
    '/packages/araku/coffee-museum.avif',
    '/packages/araku/tribal-museum.avif',
  ],
  highlights: [
    'Stay at verified scenic properties: Hotel Keys Select / Treebo Trend Vizag (1N) & At Home Prakruthi Resorts Araku (1N)',
    'Scenic drive from Visakhapatnam to Araku Valley through Eastern Ghats & Ananthagiri Hills',
    'Explore million-year-old Borra Caves with stalactite & stalagmite formations',
    'Visit Padmapuram Botanical Gardens, Chaparai Waterfalls & Tribal Museum',
    'Aromatic Organic Araku Coffee Plantation Tour & Coffee Museum Tasting',
    'Vizag City Tour: Submarine Museum, Kailasagiri & Rishikonda Beach',
    'Dedicated Private AC Sedan Cab from Vizag pickup to drop',
  ],
  inclusions: [
    '2 Nights verified hotel stay in Vizag & Araku Valley (Standard / Deluxe category)',
    'Daily Breakfast & Dinner Included (MAP Plan)',
    'Private AC Sedan vehicle for all transfers from Visakhapatnam and Araku sightseeing',
    'Entry tickets to Borra Caves, Padmapuram Botanical Gardens & Tribal Museum',
    'All toll taxes, parking fees, driver allowance, and 5% GST included',
    '24x7 Trip Customizer on-trip dedicated concierge support',
  ],
  exclusions: [
    'Train or flight tickets to / from Visakhapatnam (available on request)',
    'Camera fees, personal adventure sports, and joy rides',
    'Personal expenses like room service, laundry, extra snacks, and tips',
    'Any services or meals not explicitly mentioned in package inclusions',
  ],
  itinerary: [
    {
      dayNumber: 1,
      title: 'Arrival in Visakhapatnam & Coastal City Tour',
      description: 'Morning pickup from Visakhapatnam Airport or Railway Station by private chauffeur. Check-in at your hotel in Vizag. Afternoon visit to the famous INS Kursura Submarine Museum, TU 142 Aircraft Museum on RK Beach, and scenic cable car ride to Kailasagiri Hilltop offering panoramic Bay of Bengal ocean views. Evening at Rishikonda Beach. Dinner and overnight stay in Visakhapatnam.',
      meals: ['Dinner'],
      activities: [
        'Private Pickup from Visakhapatnam Airport / Railway Station',
        'Check-in at Hotel Keys Select / Treebo Trend Vizag (3★ Standard)',
        'INS Kursura Submarine Museum & RK Beach Promenade',
        'Kailasagiri Hilltop Ropeway & Bay of Bengal View',
        'Rishikonda Beach Sunset & Relaxing Coastal Evening',
      ],
      hotel: 'Hotel Keys Select / Treebo Trend Vizag',
      transfers: 'Private AC Cab Airport/Station Pickup & Vizag Sightseeing',
    },
    {
      dayNumber: 2,
      title: 'Visakhapatnam to Araku Valley via Borra Caves, Ananthagiri & Coffee Museum',
      description: 'Morning pickup from hotel after breakfast. Embark on a picturesque drive through the Eastern Ghats and Ananthagiri Hills. Explore the breathtaking 1-million-year-old Borra Caves and visit Katiki Waterfalls (subject to accessibility). Continue through scenic coffee plantations and visit the Araku Coffee Museum and Tribal Museum. Check-in at At Home Prakruthi Resorts Araku. Dinner and overnight stay in Araku Valley.',
      meals: ['Breakfast', 'Dinner'],
      activities: [
        'Scenic Eastern Ghats & Ananthagiri Hills Drive',
        'Guided Exploration of Borra Caves & Katiki Waterfalls',
        'Araku Coffee Museum & Organic Coffee Tasting',
        'Araku Tribal Museum Visit',
        'Check-in at Valley Resort & Campfire Evening',
      ],
      hotel: 'At Home Prakruthi Resorts Araku',
      transfers: 'Private AC Cab Vizag to Araku Valley with En-route Sightseeing',
    },
    {
      dayNumber: 3,
      title: 'Padmapuram Gardens, Chaparai Waterfalls & Drop to Visakhapatnam',
      description: 'Wake up to the refreshing misty hill breeze and enjoy breakfast at the resort. Check out and visit Padmapuram Botanical Gardens, famous for its hanging tree huts and rare flora. Next, explore Chaparai Waterfalls surrounded by lush forests. Begin your scenic descent through the hills and transfer to Visakhapatnam Airport or Railway Station for your onward journey with timeless memories.',
      meals: ['Breakfast'],
      activities: [
        'Resort Breakfast & Check-out Formalities',
        'Padmapuram Botanical Gardens & Tree Hut Tour',
        'Chaparai Water Cascade & Forest Stream Exploration',
        'Scenic Valley Descent toward Visakhapatnam',
        'Private AC Vehicle Drop to Vizag Airport / Railway Station',
      ],
      hotel: 'Check-out completed (Departure Day)',
      transfers: 'Private AC Cab Araku to Visakhapatnam Airport / Station Drop',
    },
  ],
  hotels: [
    {
      name: 'Hotel Keys Select Vizag',
      city: 'Visakhapatnam',
      rating: '4.8',
      nights: 1,
    },
    {
      name: 'At Home Prakruthi Resorts',
      city: 'Araku Valley',
      rating: '4.8',
      nights: 1,
    },
  ],
  faqs: [
    {
      question: 'Which hotels are included in Vizag Adventure Escape (2N/3D)?',
      answer: 'This package includes verified 3-Star Standard properties: 1 Night in Visakhapatnam at Hotel Keys Select / Treebo Trend Vizag, and 1 Night in Araku Valley at At Home Prakruthi Resorts with attached modern bath and daily breakfast & dinner included.',
    },
    {
      question: 'Is private transportation included throughout the tour?',
      answer: 'Yes! A dedicated private AC vehicle (Sedan for 2-3 guests, Ertiga/Innova for groups) is provided from Vizag pickup to Vizag drop, covering all transfers, ghat roads, and sightseeing.',
    },
    {
      question: 'Can this package be customized with Vistadome train tickets?',
      answer: 'Yes, 100%! We can arrange the scenic Vistadome train journey from Visakhapatnam to Araku on request, subject to IRCTC availability.',
    },
  ],
  theme: 'Nature & Hill Station',
  hotelCategory: '3-Star Standard',
  mealPlan: 'Breakfast & Dinner Included',
  flightsIncluded: false,
  transfersIncluded: true,
  departureCity: 'Visakhapatnam Pickup & Drop',
  batch_source: 'mmt_sync',
};

export const ARAKU_VALLEY_BLISS_PACKAGE: HolidayPackage = {
  id: 'pkg-mmt-andhra-pradesh-araku-valley-bliss-1n2d-2d1n-mmt-2',
  slug: 'andhra-pradesh-araku-valley-bliss-1n2d-2d1n-mmt-2',
  name: 'Araku Valley Bliss (1N/2D)',
  destination: 'Andhra Pradesh',
  destinationSlug: 'andhra-pradesh',
  state: 'Andhra Pradesh',
  stateSlug: 'andhra-pradesh',
  country: 'India',
  region: 'South India',
  isInternational: false,
  durationDays: 2,
  durationNights: 1,
  startingPrice: 9499,
  discountPrice: 12999,
  rating: 4.8,
  reviewsCount: 115,
  heroImage: '/packages/araku/araku-valley-card.webp',
  gallery: [
    '/packages/araku/araku-valley-card.webp',
    '/packages/araku/ananthagiri-hills.avif',
    '/packages/araku/borra-caves.avif',
    '/packages/araku/katiki-waterfalls.avif',
    '/packages/araku/chaparai-waterfalls.avif',
    '/packages/araku/padmapuram-gardens.avif',
    '/packages/araku/coffee-museum.avif',
    '/packages/araku/tribal-museum.avif',
  ],
  highlights: [
    'Stay at scenic Araku Valley verified resort with mountain views',
    'Scenic drive from Visakhapatnam to Araku Valley through Eastern Ghats & Ananthagiri Hills',
    'Explore million-year-old Borra Caves with stalactite & stalagmite formations',
    'Visit Padmapuram Botanical Gardens & traditional Tribal Museum',
    'Aromatic Organic Araku Coffee Plantation Tour & Coffee Museum Tasting',
    'Chaparai Water Cascade & Katiki Waterfalls Nature Stopover',
    'Dedicated Private AC Sedan Cab from Vizag pickup to drop',
  ],
  inclusions: [
    '1 Night verified hotel stay in Araku Valley (Standard / Deluxe category)',
    'Daily Breakfast & Dinner Included (MAP Plan)',
    'Private AC Sedan vehicle for all transfers from Visakhapatnam and Araku sightseeing',
    'Entry tickets to Borra Caves, Padmapuram Botanical Gardens & Tribal Museum',
    'All toll taxes, parking fees, driver allowance, and 5% GST included',
    '24x7 Trip Customizer on-trip dedicated concierge support',
  ],
  exclusions: [
    'Train or flight tickets to / from Visakhapatnam (available on request)',
    'Camera fees, personal adventure sports, and joy rides',
    'Personal expenses like room service, laundry, extra snacks, and tips',
    'Any services or meals not explicitly mentioned in package inclusions',
  ],
  itinerary: [
    {
      dayNumber: 1,
      title: 'Visakhapatnam to Araku Valley via Borra Caves, Ananthagiri & Coffee Museum',
      description: 'Morning pickup from Visakhapatnam Airport or Railway Station by our private chauffeur. Embark on a scenic drive climbing through the Eastern Ghats. Stop at the spectacular million-year-old Borra Caves and Katiki Waterfalls. Drive through lush green Ananthagiri hills and visit organic coffee plantations and the Araku Coffee Museum. Check-in to Vana Resort Araku. In the afternoon, visit the Araku Tribal Museum showcasing indigenous heritage. Savor delicious chef-cooked dinner and enjoy overnight stay at Vana Resort Araku.',
      meals: ['Dinner'],
      activities: [
        'Private Pickup from Visakhapatnam Airport / Railway Station',
        'Scenic Eastern Ghats & Ananthagiri Hills Drive',
        'Guided Exploration of Borra Caves & Katiki Waterfalls',
        'Araku Coffee Museum & Tribal Museum Visit',
        'Check-in at Vana Resort Araku & Relaxing Valley Evening',
      ],
      hotel: 'Vana Resort Araku (Standard Room)',
      transfers: 'Private AC Cab Vizag to Araku with En-route Sightseeing',
    },
    {
      dayNumber: 2,
      title: 'Padmapuram Gardens, Chaparai Waterfalls & Drop to Visakhapatnam',
      description: 'Wake up to the misty hill breeze and enjoy a wholesome breakfast at Vana Resort Araku. Check out and head to the historic Padmapuram Botanical Gardens, famous for its hanging tree cottages and rare orchids. Next, visit the picturesque Chaparai Water Cascade surrounded by dense forests. Begin your scenic descent toward Visakhapatnam. Transfer to Visakhapatnam Airport or Railway Station for your return journey.',
      meals: ['Breakfast'],
      activities: [
        'Resort Breakfast & Check-out Formalities',
        'Padmapuram Botanical Gardens & Tree Hut Tour',
        'Chaparai Water Cascade & Forest Stream Exploration',
        'Scenic Valley Descent toward Visakhapatnam',
        'Private AC Vehicle Drop to Vizag Airport / Railway Station',
      ],
      hotel: 'Check-out completed (Departure Day)',
      transfers: 'Private AC Cab Sightseeing & Visakhapatnam Drop',
    },
  ],
  hotels: [
    {
      name: 'Vana Resort Araku (Standard Room)',
      city: 'Araku Valley',
      rating: '4.8',
      nights: 1,
    },
  ],
  faqs: [
    {
      question: 'Which hotel is provided in this Araku Valley package?',
      answer: 'This package includes verified accommodations in Araku Valley with attached modern bath and daily meals as per selected plan. Upgrades to 4★ Deluxe are available on live rates.',
    },
    {
      question: 'Is transportation from Visakhapatnam included?',
      answer: 'Yes! A dedicated private AC Sedan cab is provided exclusively for your group, picking you up from Visakhapatnam Airport or Railway Station, handling all Araku sightseeing, and dropping you back.',
    },
    {
      question: 'Can this package be customized for Vistadome train tickets?',
      answer: 'Yes! We can arrange Vistadome train tickets between Vizag and Araku on request, subject to IRCTC availability.',
    },
  ],
  theme: 'Nature & Hill Station',
  hotelCategory: '3-Star Standard',
  mealPlan: 'Breakfast & Dinner Included',
  flightsIncluded: false,
  transfersIncluded: true,
  departureCity: 'Visakhapatnam Pickup & Drop',
  batch_source: 'mmt_sync',
};

export const SOULFUL_TIRUPATI_PILGRIMAGE_PACKAGE: HolidayPackage = {
  id: 'pkg-mmt-andhra-pradesh-sacred-tirupati-mahabalipuram-chennai-trip-4n5d-5d4n-mmt-2',
  slug: 'andhra-pradesh-sacred-tirupati-mahabalipuram-chennai-trip-4n5d-5d4n-mmt-2',
  name: 'Soulful Tirupati Pilgrimage (3N/4D)',
  destination: 'Tirupati',
  destinationSlug: 'tirupati',
  state: 'Andhra Pradesh',
  stateSlug: 'andhra-pradesh',
  country: 'India',
  region: 'South India',
  isInternational: false,
  durationDays: 4,
  durationNights: 3,
  startingPrice: 14999,
  discountPrice: 18999,
  rating: 4.9,
  reviewsCount: 164,
  heroImage: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200&q=80&fm=webp&fit=crop',
  gallery: [
    'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200&q=80&fm=webp&fit=crop',
    'https://images.unsplash.com/photo-1621682372775-533449e550ed?w=1200&q=80&fm=webp&fit=crop',
    'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?w=1200&q=80&fm=webp&fit=crop',
    'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=80&fm=webp&fit=crop',
  ],
  highlights: [
    'Handpicked 3★ Standard Stay: Hotel MountView Comforts (Tirupati, 3 Nights)',
    'Holy Sri Venkateswara Swamy Tirumala Balaji Darshan with Padmavathi Temple Visit',
    'Famous Sacred TTD Tirupati Laddu Prasadam collection assistance',
    'Excursion to revered Srikalahasti Temple (Rahu-Ketu Kshetra & Vayu Linga)',
    'Comfortable dedicated Private AC Cab from Tirupati/Renigunta arrival to departure',
    '4★ Deluxe & 5★ Luxury Upgrades Available on Request with Live Rates',
  ],
  inclusions: [
    '3 Nights verified hotel stay in Tirupati at Hotel MountView Comforts (3★ Standard)',
    'Daily Breakfast & Dinner Included across all days (MAP Plan)',
    'Dedicated Private AC vehicle for all transfers, Tirumala ghat road & sightseeing',
    'Assistance with Tirumala Balaji darshan guidelines and queue reporting',
    'En-route excursion to holy Srikalahasti Temple and Sri Padmavathi Temple',
    'All state border taxes, toll gates, parking charges, driver allowances & 5% GST included',
    '24x7 Trip Customizer on-trip dedicated concierge support',
  ],
  exclusions: [
    'Train or flight tickets to and from Tirupati / Renigunta (available upon request at live rates)',
    'Special TTD Darshan / Seva / Sheegra Darshan entry tickets',
    'Monument camera fees and personal pooja activity charges',
    'Personal expenses like room service, laundry, extra snacks, and tips',
    'Any services or meals not explicitly mentioned in inclusions',
  ],
  itinerary: [
    {
      dayNumber: 1,
      title: 'Arrival in Holy Tirupati & Sri Padmavathi Ammavari Temple Darshan',
      description: 'Arrive at Tirupati Railway Station or Renigunta Airport where your dedicated private chauffeur warmly greets you. Transfer and check in to Hotel MountView Comforts in Tirupati. After refreshing, proceed to the auspicious Sri Padmavathi Ammavari Temple at Tiruchanur to seek blessings before visiting Tirumala. Later in the evening, visit ISKCON Tirupati temple for soothing Vedic aarti and spiritual atmosphere. Relish authentic South Indian dinner and overnight stay in Tirupati.',
      meals: ['Dinner'],
      activities: [
        'Private Pickup from Tirupati Railway Station / Renigunta Airport',
        'Check-in at Hotel MountView Comforts (3★ Standard)',
        'Holy Sri Padmavathi Ammavari Temple at Tiruchanur Darshan',
        'Evening Aarti and Temple Visit at ISKCON Tirupati',
      ],
      hotel: 'Hotel MountView Comforts',
      transfers: 'Private AC Cab Station/Airport Pickup & Tiruchanur Sightseeing',
    },
    {
      dayNumber: 2,
      title: 'Tirumala Lord Venkateswara Balaji VIP Darshan & Seven Hills Excursion',
      description: 'Early morning breakfast at Hotel MountView Comforts followed by a scenic drive up the sacred Seven Hills of Tirumala along the picturesque ghat road. Experience the divine, soul-stirring darshan of Lord Sri Venkateswara Swamy (Balaji) in the sanctum sanctorum (Ananda Nilayam). Collect the holy and world-famous Tirupati Laddu Prasadam. Visit Swami Pushkarini holy water tank, Sri Varahaswamy Temple, and Akasa Ganga waterfall. Descend back to Tirupati in the evening. Dinner and overnight stay in Tirupati.',
      meals: ['Breakfast', 'Dinner'],
      activities: [
        'Scenic Morning Drive up the Seven Hills to Tirumala',
        'Divine Sanctum Darshan of Lord Venkateswara Swamy (Balaji)',
        'Holy Dip / Sprinkling at Swami Pushkarini & Sri Varahaswamy Darshan',
        'Collect Famous TTD Tirupati Laddu Prasadam',
        'Visit Natural Rock Arch (Silathoranam) and Akasa Ganga',
        'Evening return descent to Tirupati hotel',
      ],
      hotel: 'Hotel MountView Comforts',
      transfers: 'Private AC Cab Tirupati to Tirumala Ghat Road Round-Trip',
    },
    {
      dayNumber: 3,
      title: 'Sacred Srikalahasti Temple (Rahu-Ketu Kshetra) & Kanipakam Excursion',
      description: 'Relish a wholesome breakfast at the hotel. Today, embark on a sacred excursion to the world-renowned Srikalahasti Temple, dedicated to Lord Shiva as the Vayu Linga (Air Element of the Pancha Bhootas). Seek relief from astrological doshas with the revered Rahu-Ketu Sarpa Dosha Nivarana pooja. Continue to the historic Kanipakam Sri Varasiddhi Vinayaka Temple, known for the self-manifested (Swayambhu) Ganesha idol situated inside a holy well. Return to Tirupati by evening for a relaxed dinner and overnight stay in Tirupati.',
      meals: ['Breakfast', 'Dinner'],
      activities: [
        'Scenic Drive from Tirupati to Srikalahasti (approx. 38 km / 1 hr)',
        'Srikalahasti Temple (Vayu Linga & Rahu-Ketu Kshetra) Holy Darshan',
        'Kanipakam Sri Varasiddhi Vinayaka Swayambhu Temple Visit',
        'Evening Return to Tirupati Hotel & Relaxing Dinner',
      ],
      hotel: 'Hotel MountView Comforts',
      transfers: 'Private AC Cab Tirupati to Srikalahasti & Kanipakam Day Tour',
    },
    {
      dayNumber: 4,
      title: 'Morning Spiritual Walks, Souvenir Shopping & Departure Drop',
      description: 'Enjoy a leisurely breakfast at Hotel MountView Comforts. Spend your morning exploring the local Tirupati bazaar for authentic wooden carvings, temple brass idols, pure sandalwood products, and traditional sweets. Complete hotel check-out formalities. Your dedicated chauffeur will transfer you to Tirupati Railway Station or Renigunta Airport for your journey back home with the divine blessings of Lord Venkateswara Balaji and eternal peace in your heart.',
      meals: ['Breakfast'],
      activities: [
        'Morning Temple Bazaar Shopping for Spiritual Idols & Souvenirs',
        'Hotel Check-out Formalities',
        'Drop at Tirupati Railway Station or Renigunta Airport',
      ],
      hotel: 'Check-out completed (Departure Day)',
      transfers: 'Private AC Cab Hotel to Tirupati Railway Station / Airport Drop',
    },
  ],
  hotels: [
    {
      name: 'Hotel MountView Comforts',
      city: 'Tirupati',
      rating: '4.8',
      nights: 3,
    },
  ],
  faqs: [
    {
      question: 'Which hotels are provided in Soulful Tirupati Pilgrimage?',
      answer: 'This package includes verified 3-Star Standard accommodations at Hotel MountView Comforts in Tirupati (3 Nights) with private modern attached bath, air conditioning, and daily breakfast & dinner included. Upgrades to 4★ Deluxe (Fortune Select Grand Ridge) or 5★ Luxury (Minerva Grand / Taj Tirupati) are available on live rates.',
    },
    {
      question: 'Can I upgrade to 4-Star Deluxe or 5-Star Luxury hotels in Tirupati?',
      answer: 'Yes! You can choose 4★ Deluxe (Fortune Select Grand Ridge / Marasa Sarovar Premiere) or 5★ Luxury (Minerva Grand Tirupati / Taj Tirupati). Our travel desk checks live room inventory instantly and assists with smooth upgrades.',
    },
    {
      question: 'How does Tirumala Balaji Darshan assistance work?',
      answer: 'Our dedicated on-ground team assists with guidelines for booking TTD Special Entry Darshan (₹300) tickets or Virtual Seva slots, guiding you on reporting times, dress codes, and ghat road transit.',
    },
    {
      question: 'Is private transportation included throughout the 4 days?',
      answer: 'Yes! A dedicated private AC vehicle (Sedan for 2-3 guests, Ertiga / Innova for larger families) is provided throughout the entire tour for all transfers, Tirumala ghat road, and Srikalahasti excursions.',
    },
  ],
  theme: 'Pilgrimage & Heritage',
  hotelCategory: '3-Star Standard',
  mealPlan: 'Breakfast & Dinner Included',
  flightsIncluded: false,
  transfersIncluded: true,
  departureCity: 'Tirupati / Renigunta Pickup & Drop',
  batch_source: 'mmt_sync',
};

export const SACRED_TIRUPATI_MAHABALIPURAM_CHENNAI_PACKAGE: HolidayPackage = {
  id: "pkg-mmt-andhra-pradesh-sacred-tirupati-mahabalipuram-chennai-trip-4n5d-5d4n-mmt-2",
  slug: "andhra-pradesh-sacred-tirupati-mahabalipuram-chennai-trip-4n5d-5d4n-mmt-2",
  name: "Sacred Tirupati, Mahabalipuram & Chennai Trip (4N/5D)",
  destination: "Andhra Pradesh",
  destinationSlug: "andhra-pradesh",
  state: "Andhra Pradesh",
  stateSlug: "andhra-pradesh",
  country: "India",
  region: "South India",
  isInternational: false,
  durationDays: 5,
  durationNights: 4,
  startingPrice: 25000,
  discountPrice: 29999,
  rating: 4.8,
  reviewsCount: 125,
  heroImage: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200&q=80&fm=webp&fit=crop",
  gallery: [
    "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200&q=80&fm=webp&fit=crop",
    "https://images.unsplash.com/photo-1621682372775-533449e550ed?w=1200&q=80&fm=webp&fit=crop"
  ],
  highlights: [
    "Airport/Railway Station Pickup, Hotel Transfer & Check-in, Marina Beach Visit",
    "Hotel Breakfast, Hotel Check-out, Chennai to Tirupati Private Transfer, Sri Govindarajaswamy Temple",
    "Tirumala Temple Visit, Sri Venkateswara Swamy Darshan, Tirumala Sightseeing, Return Transfer",
    "Verified Stay: Chennai: Kansone Hotel And Banquets (1N) • Tirupati: Hotel MountView Comforts (3N)"
  ],
  inclusions: [
    "4 Nights handpicked standard accommodation",
    "Daily buffet breakfast at hotels",
    "Private AC Cab for all intercity transfers and sightseeing",
    "Tirupati Balaji Darshan assistance & laddu prasadam"
  ],
  exclusions: ["Airfare/train fare", "Personal expenses & temple VIP pass charges"],
  itinerary: [
    { dayNumber: 1, title: "Arrival in Chennai & Marina Beach", description: "Pickup and check-in to Kansone Hotel Chennai.", meals: ["None"], activities: ["Marina Beach", "Kapaleeshwarar Temple"], hotel: "Kansone Hotel And Banquets", transfers: "Private AC Cab" },
    { dayNumber: 2, title: "Mahabalipuram Heritage to Tirupati", description: "Shore Temple visit and transfer to Tirupati.", meals: ["Breakfast"], activities: ["Shore Temple", "Pancha Rathas"], hotel: "Hotel MountView Comforts", transfers: "Private AC Cab" },
    { dayNumber: 3, title: "Sacred Tirumala Balaji Darshan", description: "Holy Venkateswara Swamy temple darshan.", meals: ["Breakfast"], activities: ["Tirumala Darshan", "Padmavathi Temple"], hotel: "Hotel MountView Comforts", transfers: "Private AC Cab" },
    { dayNumber: 4, title: "Srikalahasti Temple Excursion", description: "Visit Rahu-Ketu Kshetra at Srikalahasti.", meals: ["Breakfast"], activities: ["Srikalahasti Temple", "Local Bazaar"], hotel: "Hotel MountView Comforts", transfers: "Private AC Cab" },
    { dayNumber: 5, title: "Departure with Divine Blessings", description: "Transfer to Chennai airport / railway station.", meals: ["Breakfast"], activities: ["Return Journey"], hotel: "Checkout", transfers: "Private AC Cab" }
  ],
  hotels: [
    { name: "Kansone Hotel And Banquets", city: "Chennai", rating: "3-Star Standard", nights: 1 },
    { name: "Hotel MountView Comforts", city: "Tirupati", rating: "3-Star Standard", nights: 3 }
  ],
  faqs: [],
  theme: "Pilgrimage & Heritage",
  hotelCategory: "3-Star Standard",
  mealPlan: "Breakfast Included (CP)",
  flightsIncluded: false,
  transfersIncluded: true,
  departureCity: "Flexible Origin",
  batch_source: "mmt_sync",
  updated_at: new Date().toISOString(),
  user_edited: true
};

export const CURATED_CUSTOM_PACKAGES: HolidayPackage[] = [
  HYDERABAD_PREMIUM_PACKAGE,
  HYDERABAD_CITYSCAPE_PACKAGE,
  HYDERABAD_EXCITING_RAMOJI_PACKAGE,
  HYDERABAD_WEEKEND_SPECIAL_PACKAGE,
  HYDERABAD_SRISAILAM_PACKAGE,
  VIZAG_ADVENTURE_ESCAPE_PACKAGE,
  ARAKU_VALLEY_BLISS_PACKAGE,
  SACRED_TIRUPATI_MAHABALIPURAM_CHENNAI_PACKAGE,
  SOULFUL_TIRUPATI_PILGRIMAGE_PACKAGE,
];

function initializeCatalog(): { all: HolidayPackage[]; lookup: Map<string, HolidayPackage> } {
  if (_memoizedAllCatalog && _memoizedLookupMap) {
    return { all: _memoizedAllCatalog, lookup: _memoizedLookupMap };
  }

  const lookup = new Map<string, HolidayPackage>();
  const all: HolidayPackage[] = [];
  const seenKeys = new Set<string>();

  // Helper to register package with aliases
  const registerPkg = (pkg: HolidayPackage) => {
    const key = (pkg.slug || pkg.id).toLowerCase().trim();
    if (!key || seenKeys.has(key)) return;
    seenKeys.add(key);
    seenKeys.add(pkg.id.toLowerCase().trim());
    all.push(pkg);

    lookup.set(pkg.id.toLowerCase(), pkg);
    lookup.set(pkg.slug.toLowerCase(), pkg);
    lookup.set('pkg-' + pkg.slug.toLowerCase(), pkg);
    lookup.set(pkg.id.toLowerCase().replace(/^pkg-/, ''), pkg);

    // Register Tirupati aliases so both old and new slugs resolve instantly
    if (pkg.name.toLowerCase().includes('tirupati') || pkg.slug.toLowerCase().includes('tirupati')) {
      lookup.set('andhra-pradesh-soulful-tirupati-pilgrimage-3n4d-4d3n-mmt-2', pkg);
      lookup.set('tirupati-soulful-tirupati-pilgrimage-3n4d-4d3n-mmt-2', pkg);
      lookup.set('soulful-tirupati-pilgrimage-3n4d-4d3n-mmt-2', pkg);
      lookup.set('soulful-tirupati-pilgrimage-3n-4d', pkg);
      lookup.set('andhra-pradesh-sacred-tirupati-mahabalipuram-chennai-trip-4n5d-5d4n-mmt-2', pkg);
    }

    // Register Vizag / Araku aliases so URL variants match seamlessly
    if (pkg.name.toLowerCase().includes('vizag') || pkg.slug.toLowerCase().includes('vizag')) {
      lookup.set('andhra-pradesh-vizag-adventure-escape-2n-3d', pkg);
      lookup.set('andhra-pradesh-vizag-adventure-escape-2n3d', pkg);
      lookup.set('vizag-adventure-escape-2n-3d', pkg);
      lookup.set('vizag-adventure-escape-2n3d', pkg);
    }

    if (pkg.name.toLowerCase().includes('araku') || pkg.slug.toLowerCase().includes('araku')) {
      lookup.set('andhra-pradesh-araku-valley-bliss-1n-2d', pkg);
      lookup.set('andhra-pradesh-araku-valley-bliss-1n2d-2d1n-mmt-2', pkg);
      lookup.set('araku-valley-bliss-1n-2d', pkg);
      lookup.set('araku-valley-bliss-1n2d', pkg);
    }
  };

  // 1. Register Bundled Packages First (Contains all user edits directly from backup JSON)
  BUNDLED_PACKAGES.forEach(registerPkg);

  // 2. Register Curated Custom Packages as additional fallback
  CURATED_CUSTOM_PACKAGES.forEach(registerPkg);

  _memoizedAllCatalog = all;
  _memoizedLookupMap = lookup;

  return { all, lookup };
}

export function getAllCatalogPackages(): HolidayPackage[] {
  const baseCatalog = initializeCatalog().all;
  // In browser runtime, seamlessly use user uploaded MMT Sync packages and ensure legacy is permanently deleted
  if (typeof window !== 'undefined') {
    try {
      const rawLegacyDeleted = localStorage.getItem('tc_cloud_legacy_deleted_v1');
      // Default to TRUE because user permanently deleted legacy packages
      const isLegacyDeleted = rawLegacyDeleted ? JSON.parse(rawLegacyDeleted) : true;

      const rawDeleted = localStorage.getItem('tc_cloud_deleted_packages_v1');
      const deletedIds = new Set<string>(
        rawDeleted ? (JSON.parse(rawDeleted) as string[]).map((s) => s.toLowerCase().trim()) : []
      );

      const rawCustom = localStorage.getItem('tc_cloud_custom_packages_v1');
      const customPackages: HolidayPackage[] = rawCustom ? JSON.parse(rawCustom) : [];

      if (customPackages.length > 0) {
        // Return ONLY the user's custom packages, filtered by deleted IDs (No 1000+ legacy, No 343 duplicates)
        const dedupMap = new Map<string, HolidayPackage>();
        customPackages.forEach((cp) => {
          const key = (cp.slug || cp.id).toLowerCase().trim();
          if (!deletedIds.has((cp.id || '').toLowerCase().trim()) && !deletedIds.has((cp.slug || '').toLowerCase().trim())) {
            dedupMap.set(key, cp);
          }
        });
        return Array.from(dedupMap.values());
      }

      // Fallback to bundled packages filtered by deleted IDs
      return baseCatalog.filter(
        (cp) => !deletedIds.has(cp.id.toLowerCase().trim()) && !deletedIds.has(cp.slug.toLowerCase().trim())
      );
    } catch (e) {
      return baseCatalog;
    }
  }

  // Server runtime: Return clean bundled packages (No 1000+ legacy, No duplicate loops)
  return baseCatalog;
}

export function getCatalogPackageCount(): number {
  return getAllCatalogPackages().length;
}

export function findCatalogPackage(
  param1?: string,
  param2?: string
): HolidayPackage | undefined {
  const all = getAllCatalogPackages();
  const { lookup } = initializeCatalog();
  const p1 = decodeURIComponent(param1 || '').toLowerCase().trim();
  const p2 = decodeURIComponent(param2 || '').toLowerCase().trim();

  if (!p1 && !p2) return all[0];

  // If p2 (package slug/id) is provided, ONLY search for that specific package.
  // NEVER fall back to p1 (destination) as a package slug/id!
  if (p2) {
    const stripped = p2.replace(/^pkg-/, '');

    // Direct lookup map match
    const direct = lookup.get(p2) || lookup.get(stripped) || lookup.get('pkg-' + p2);
    if (direct) return direct;

    // Exact match across all packages (including custom MMT Sync packages)
    const exactMatch = all.find(
      (p) =>
        p.slug.toLowerCase() === p2 ||
        p.id.toLowerCase() === p2 ||
        p.slug.toLowerCase().replace(/^pkg-/, '') === stripped ||
        p.id.toLowerCase().replace(/^pkg-/, '') === stripped
    );
    if (exactMatch) return exactMatch;

    // Specific slug was requested but not found in catalog; DO NOT fall back to destination!
    return undefined;
  }

  // Destination match fallback: ONLY performed if no specific package slug (p2) was requested
  if (p1) {
    const destMatch = all.find(
      (p) =>
        p.destinationSlug.toLowerCase() === p1 ||
        (p.citySlugs && p.citySlugs.includes(p1)) ||
        (p.stateSlug && p.stateSlug.toLowerCase() === p1) ||
        p.destination.toLowerCase() === p1
    );
    if (destMatch) return destMatch;
  }

  return undefined;
}

export function getCatalogPackagesByDestination(destinationSlug: string): HolidayPackage[] {
  const all = getAllCatalogPackages();
  const target = destinationSlug.toLowerCase().trim();
  return all.filter(
    (p) =>
      p.destinationSlug.toLowerCase() === target ||
      (p.stateSlug && p.stateSlug.toLowerCase() === target) ||
      (p.citySlugs && p.citySlugs.includes(target)) ||
      (p.coveredCities && p.coveredCities.some((c) => slugify(c) === target || c.toLowerCase().includes(target))) ||
      p.destination.toLowerCase().includes(target)
  );
}
