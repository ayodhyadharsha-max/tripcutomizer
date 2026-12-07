export interface HotelSearchParams {
  location: string;
  checkIn: string;
  checkOut: string;
  rooms: number;
  adults: number;
  children: number;
}

export interface HotelResult {
  id: string;
  name: string;
  location: string;
  city: string;
  country: string;
  starRating: number;
  userRating: number;
  reviewsCount: number;
  image: string;
  amenities: string[];
  roomType: string;
  mealPlan: string;
  pricePerNight: number;
  taxesPerNight: number;
  totalPrice: number;
  propertyType: 'Hotel' | 'Resort' | 'Villa' | 'Apartment';
  distanceFromCenter: string;
}

export interface IHotelProvider {
  searchHotels(params: HotelSearchParams): Promise<HotelResult[]>;
}

export class MockHotelProvider implements IHotelProvider {
  private hotels: HotelResult[] = [
    {
      id: 'ht-1',
      name: 'Atlantis The Palm Dubai',
      location: 'Dubai Healthcare City, Dubai',
      city: 'Dubai',
      country: 'UAE',
      starRating: 5,
      userRating: 4.8,
      reviewsCount: 420,
      image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=800&auto=format&fit=crop',
      amenities: ['Free WiFi', 'Infinity Pool', 'Spa & Wellness', 'Airport Shuttle', '4 Restaurants'],
      roomType: 'Deluxe City View Room',
      mealPlan: 'Free Breakfast Included',
      pricePerNight: 8500,
      taxesPerNight: 1200,
      totalPrice: 9700,
      propertyType: 'Hotel',
      distanceFromCenter: '2.5 km from Downtown',
    },
    {
      id: 'ht-2',
      name: 'Taj Exotica Resort & Spa Goa',
      location: 'Benaulim Beach, South Goa',
      city: 'Goa',
      country: 'India',
      starRating: 5,
      userRating: 4.9,
      reviewsCount: 310,
      image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=800&auto=format&fit=crop',
      amenities: ['Private Beach', 'Outdoor Pool', 'Ayurvedic Spa', 'Golf Course', 'Kids Club'],
      roomType: 'Garden Villa with Balcony',
      mealPlan: 'Breakfast & Dinner Included',
      pricePerNight: 12500,
      taxesPerNight: 2250,
      totalPrice: 14750,
      propertyType: 'Resort',
      distanceFromCenter: 'Direct Beachfront',
    },
    {
      id: 'ht-3',
      name: 'Marina Bay Sands Hotel Singapore',
      location: '10 Bayfront Avenue, Singapore',
      city: 'Singapore',
      country: 'Singapore',
      starRating: 5,
      userRating: 4.9,
      reviewsCount: 890,
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=800&auto=format&fit=crop',
      amenities: ['Rooftop Infinity Pool', 'Casino', 'Observation Deck', 'Michelin Dining', 'Luxury Mall'],
      roomType: 'Premier Sands Sky Room',
      mealPlan: 'Breakfast Included',
      pricePerNight: 28000,
      taxesPerNight: 4200,
      totalPrice: 32200,
      propertyType: 'Hotel',
      distanceFromCenter: '0.5 km from City Center',
    },
    {
      id: 'ht-4',
      name: 'Grand Hyatt Bali Beach Resort',
      location: 'Nusa Dua, Bali',
      city: 'Bali',
      country: 'Indonesia',
      starRating: 5,
      userRating: 4.9,
      reviewsCount: 520,
      image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=800&auto=format&fit=crop',
      amenities: ['Private Beach', 'Lagoon Pool', 'Water Sports', 'Spa & Wellness', 'Balinese Spa'],
      roomType: 'Ocean Front Suite',
      mealPlan: 'Free Breakfast Included',
      pricePerNight: 9800,
      taxesPerNight: 1400,
      totalPrice: 11200,
      propertyType: 'Resort',
      distanceFromCenter: 'Direct Beach Access',
    },
    {
      id: 'ht-5',
      name: 'Ramayana Heritage Hotel & Suites',
      location: 'Near Ram Janmabhoomi, Ayodhya',
      city: 'Ayodhya',
      country: 'India',
      starRating: 4,
      userRating: 4.8,
      reviewsCount: 290,
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=800&auto=format&fit=crop',
      amenities: ['Free WiFi', 'Vegetarian Restaurant', 'Temple Transfers', 'Travel Desk', 'AC Rooms'],
      roomType: 'Royal Heritage Deluxe Room',
      mealPlan: 'Breakfast & Dinner Included',
      pricePerNight: 4500,
      taxesPerNight: 550,
      totalPrice: 5050,
      propertyType: 'Hotel',
      distanceFromCenter: '1.0 km from Ram Mandir',
    },
    {
      id: 'ht-6',
      name: 'The Oberoi Amarvilas Agra',
      location: 'Taj East Gate Road, Agra',
      city: 'Agra',
      country: 'India',
      starRating: 5,
      userRating: 4.9,
      reviewsCount: 640,
      image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?q=80&w=800&auto=format&fit=crop',
      amenities: ['Taj Mahal View Balcony', 'Pool', 'Heritage Spa', 'Fine Dining', 'Butler Service'],
      roomType: 'Premier Taj View Room',
      mealPlan: 'Breakfast Included',
      pricePerNight: 5400,
      taxesPerNight: 850,
      totalPrice: 6250,
      propertyType: 'Hotel',
      distanceFromCenter: '0.6 km from Taj Mahal',
    },
    {
      id: 'ht-7',
      name: 'Banyan Tree Bangkok Skyline',
      location: 'South Sathorn Road, Bangkok',
      city: 'Bangkok',
      country: 'Thailand',
      starRating: 5,
      userRating: 4.8,
      reviewsCount: 510,
      image: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?q=80&w=800&auto=format&fit=crop',
      amenities: ['Vertigo Rooftop Dining', 'Infinity Pool', 'Thai Spa', 'BTS Shuttle'],
      roomType: 'Horizon City View Suite',
      mealPlan: 'Daily Breakfast Included',
      pricePerNight: 4800,
      taxesPerNight: 700,
      totalPrice: 5500,
      propertyType: 'Hotel',
      distanceFromCenter: 'Downtown Sathorn',
    },
    {
      id: 'ht-8',
      name: 'Soneva Jani Overwater Villa',
      location: 'Noonu Atoll Lagoon, Maldives',
      city: 'Maldives',
      country: 'Maldives',
      starRating: 5,
      userRating: 5.0,
      reviewsCount: 410,
      image: '/destinations/maldives.jpg',
      amenities: ['Private Water Slide', 'Lagoon Snorkeling', 'All-Inclusive Dining', 'Seaplane Transfer'],
      roomType: 'Water Retreat Villa',
      mealPlan: 'All-Inclusive Meals',
      pricePerNight: 18500,
      taxesPerNight: 2900,
      totalPrice: 21400,
      propertyType: 'Villa',
      distanceFromCenter: 'Private Island Lagoon',
    },
    {
      id: 'ht-9',
      name: 'Hotel Schweizerhof Lucerne',
      location: 'Schweizerhofquai, Lucerne',
      city: 'Switzerland',
      country: 'Switzerland',
      starRating: 5,
      userRating: 4.9,
      reviewsCount: 380,
      image: '/destinations/switzerland.jpg',
      amenities: ['Lake Lucerne Panorama', 'Alpine Spa', 'Swiss Breakfast', 'Station Transfer'],
      roomType: 'Alpine Lakefront Suite',
      mealPlan: 'Swiss Breakfast Included',
      pricePerNight: 16500,
      taxesPerNight: 1800,
      totalPrice: 18300,
      propertyType: 'Hotel',
      distanceFromCenter: 'Lakefront City Center',
    },
    {
      id: 'ht-10',
      name: 'Pullman Paris Tour Eiffel',
      location: '18 Avenue De Suffren, Paris',
      city: 'Paris',
      country: 'France',
      starRating: 4,
      userRating: 4.8,
      reviewsCount: 720,
      image: '/destinations/france.jpg',
      amenities: ['Eiffel Tower View', 'Bistro Lounge', 'Metro Access', 'Fitness Center'],
      roomType: 'Deluxe Eiffel View Room',
      mealPlan: 'Continental Breakfast',
      pricePerNight: 15200,
      taxesPerNight: 1650,
      totalPrice: 16850,
      propertyType: 'Hotel',
      distanceFromCenter: '300m from Eiffel Tower',
    },
    {
      id: 'ht-11',
      name: 'The Khyber Himalayan Resort & Spa',
      location: 'Gulmarg & Dal Lake, Kashmir',
      city: 'Kashmir',
      country: 'India',
      starRating: 5,
      userRating: 4.9,
      reviewsCount: 460,
      image: '/destinations/kashmir.jpg',
      amenities: ['Gondola Proximity', 'Heated Indoor Pool', 'Shikara Transfers', 'Kashmiri Wazwan'],
      roomType: 'Premier Mountain & Snow Room',
      mealPlan: 'Breakfast & Dinner Included',
      pricePerNight: 5800,
      taxesPerNight: 800,
      totalPrice: 6600,
      propertyType: 'Resort',
      distanceFromCenter: 'Gulmarg Bowl',
    },
    {
      id: 'ht-12',
      name: 'Taj Lake Palace Udaipur',
      location: 'Lake Pichola Island, Udaipur',
      city: 'Udaipur',
      country: 'India',
      starRating: 5,
      userRating: 4.9,
      reviewsCount: 530,
      image: '/destinations/rajasthan.jpg',
      amenities: ['Royal Boat Transfer', 'Lakefront Courtyard', 'Jiva Spa', 'Heritage Walk'],
      roomType: 'Palace Lake View Room',
      mealPlan: 'Royal Breakfast Included',
      pricePerNight: 8900,
      taxesPerNight: 1450,
      totalPrice: 10350,
      propertyType: 'Resort',
      distanceFromCenter: 'Lake Pichola Center',
    },
    {
      id: 'ht-13',
      name: 'Kumarakom Lake & Munnar Tea Resort',
      location: 'Alleppey Backwaters & Munnar, Kerala',
      city: 'Kerala',
      country: 'India',
      starRating: 5,
      userRating: 4.8,
      reviewsCount: 390,
      image: '/destinations/kerala.jpg',
      amenities: ['Private Houseboat Cruise', 'Ayurveda Spa', 'Infinity Backwater Pool'],
      roomType: 'Meandering Pool Villa',
      mealPlan: 'Breakfast & Sadya Lunch',
      pricePerNight: 5200,
      taxesPerNight: 720,
      totalPrice: 5920,
      propertyType: 'Resort',
      distanceFromCenter: 'Vembanad Lakefront',
    },
    {
      id: 'ht-14',
      name: 'The Langham London West End',
      location: '1C Portland Place, London',
      city: 'London',
      country: 'United Kingdom',
      starRating: 5,
      userRating: 4.8,
      reviewsCount: 615,
      image: '/destinations/uk.jpg',
      amenities: ['Chuan Spa', 'Oxford Circus Access', 'Concierge Desk', 'Family Suites'],
      roomType: 'Executive Mayfair Room',
      mealPlan: 'English Breakfast Included',
      pricePerNight: 14800,
      taxesPerNight: 1900,
      totalPrice: 16700,
      propertyType: 'Hotel',
      distanceFromCenter: 'Central West End',
    },
    {
      id: 'ht-15',
      name: 'Keio Plaza Hotel Tokyo Shinjuku',
      location: 'Nishi-Shinjuku, Tokyo',
      city: 'Tokyo',
      country: 'Japan',
      starRating: 5,
      userRating: 4.8,
      reviewsCount: 495,
      image: '/destinations/japan.jpg',
      amenities: ['Sky Lounge', 'Disneyland Shuttle', 'Shinjuku Station Walk', 'Japanese Breakfast'],
      roomType: 'Premier Grand Skyline Room',
      mealPlan: 'Daily Breakfast Included',
      pricePerNight: 11500,
      taxesPerNight: 1350,
      totalPrice: 12850,
      propertyType: 'Hotel',
      distanceFromCenter: 'Shinjuku Business & Shopping Hub',
    },
  ];

  async searchHotels(params: HotelSearchParams): Promise<HotelResult[]> {
    if (!params.location) return this.hotels;
    const query = params.location.toLowerCase().trim();
    const matched = this.hotels.filter(
      (h) =>
        h.city.toLowerCase().includes(query) ||
        h.location.toLowerCase().includes(query) ||
        h.name.toLowerCase().includes(query) ||
        h.country.toLowerCase().includes(query)
    );
    return matched.length > 0 ? matched : this.hotels;
  }
}

export const hotelService = new MockHotelProvider();
