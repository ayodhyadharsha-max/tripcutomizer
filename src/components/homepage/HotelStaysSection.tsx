'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Container } from '../ui/Container';
import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

interface HotelStayCard {
  city: string;
  tag: string;
  stayLabel: string;
  pricePerNight: string;
  image: string;
}

const HOTEL_STAYS: HotelStayCard[] = [
  {
    city: 'Dubai',
    tag: '5★ Skyline & Palm',
    stayLabel: 'Downtown, Palm Jumeirah & Marina',
    pricePerNight: '₹ 8,500',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=800&auto=format&fit=crop',
  },
  {
    city: 'Goa',
    tag: 'Beachfront Resorts',
    stayLabel: 'North & South Goa Ocean Villas',
    pricePerNight: '₹ 6,200',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=800&auto=format&fit=crop',
  },
  {
    city: 'Agra',
    tag: 'Taj-View Heritage',
    stayLabel: 'Oberoi & Mughal-Style Suites',
    pricePerNight: '₹ 5,400',
    image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?q=80&w=800&auto=format&fit=crop',
  },
  {
    city: 'Bangkok',
    tag: 'Riverside & City',
    stayLabel: 'Sukhumvit & Chao Phraya Stays',
    pricePerNight: '₹ 4,800',
    image: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?q=80&w=800&auto=format&fit=crop',
  },
  {
    city: 'Bali',
    tag: 'Private Pool Villas',
    stayLabel: 'Ubud Jungles & Nusa Dua Beaches',
    pricePerNight: '₹ 6,900',
    image: '/destinations/bali.jpg',
  },
  {
    city: 'Maldives',
    tag: 'Overwater Villas',
    stayLabel: 'All-Inclusive Lagoon & Reef Stays',
    pricePerNight: '₹ 18,500',
    image: '/destinations/maldives.jpg',
  },
  {
    city: 'Singapore',
    tag: '5★ Luxury Icons',
    stayLabel: 'Marina Bay, Sentosa & Orchard',
    pricePerNight: '₹ 14,500',
    image: '/destinations/singapore.jpg',
  },
  {
    city: 'Ayodhya',
    tag: 'Temple Proximity',
    stayLabel: 'Suites Near Ram Janmabhoomi',
    pricePerNight: '₹ 4,500',
    image: '/destinations/ayodhya-varanasi.jpg',
  },
  {
    city: 'Switzerland',
    tag: 'Alpine Chalets',
    stayLabel: 'Zurich, Lucerne & Zermatt Peaks',
    pricePerNight: '₹ 16,500',
    image: '/destinations/switzerland.jpg',
  },
  {
    city: 'Paris',
    tag: 'Boutique Haussmann',
    stayLabel: 'Eiffel Tower & Champs-Elysees',
    pricePerNight: '₹ 15,200',
    image: '/destinations/france.jpg',
  },
  {
    city: 'Kashmir',
    tag: 'Houseboats & Snow',
    stayLabel: 'Dal Lake & Gulmarg Gondola Stays',
    pricePerNight: '₹ 5,800',
    image: '/destinations/kashmir.jpg',
  },
  {
    city: 'Udaipur',
    tag: 'Royal Havelis',
    stayLabel: 'Lake Pichola & Palace Resorts',
    pricePerNight: '₹ 8,900',
    image: '/destinations/rajasthan.jpg',
  },
  {
    city: 'Kerala',
    tag: 'Backwater Estates',
    stayLabel: 'Munnar Tea Hills & Alleppey',
    pricePerNight: '₹ 5,200',
    image: '/destinations/kerala.jpg',
  },
  {
    city: 'London',
    tag: 'Central & Mayfair',
    stayLabel: 'Hyde Park, Soho & Thames Views',
    pricePerNight: '₹ 14,800',
    image: '/destinations/uk.jpg',
  },
  {
    city: 'Tokyo',
    tag: 'Skyline & Ryokans',
    stayLabel: 'Shinjuku, Shibuya & Ginza Stays',
    pricePerNight: '₹ 11,500',
    image: '/destinations/japan.jpg',
  },
];

export const HotelStaysSection: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [settledAnnouncement, setSettledAnnouncement] = useState('');
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const settleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  const getStepSize = useCallback(() => {
    const el = trackRef.current;
    if (!el) return 300;
    const firstCard = el.firstElementChild as HTMLElement | null;
    if (!firstCard) return 300;
    const style = window.getComputedStyle(el);
    const gap = parseFloat(style.columnGap || style.gap || '16') || 16;
    return firstCard.offsetWidth + gap;
  }, []);

  const scrollToIndex = useCallback(
    (idx: number) => {
      const el = trackRef.current;
      if (!el) return;
      const bounded = ((idx % HOTEL_STAYS.length) + HOTEL_STAYS.length) % HOTEL_STAYS.length;
      const step = getStepSize();
      el.scrollTo({
        left: bounded * step,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
      setActiveIndex(bounded);
    },
    [getStepSize, prefersReducedMotion]
  );

  const handleStep = useCallback(
    (direction: 'prev' | 'next') => {
      const el = trackRef.current;
      if (!el) return;
      const step = getStepSize();
      const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);

      if (direction === 'next') {
        if (el.scrollLeft >= maxScroll - 24) {
          el.scrollTo({ left: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
          setActiveIndex(0);
        } else {
          el.scrollBy({ left: step, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        }
      } else {
        if (el.scrollLeft <= 12) {
          el.scrollTo({ left: maxScroll, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
          setActiveIndex(HOTEL_STAYS.length - 1);
        } else {
          el.scrollBy({ left: -step, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        }
      }
    },
    [getStepSize, prefersReducedMotion]
  );

  // Sync active indicator & polite live announcement once scroll settles
  const syncFromScroll = useCallback(
    (announce: boolean) => {
      const el = trackRef.current;
      if (!el) return;
      const step = getStepSize();
      const idx = Math.max(0, Math.min(Math.round(el.scrollLeft / step), HOTEL_STAYS.length - 1));
      setActiveIndex(idx);
      if (announce) {
        setSettledAnnouncement(`Showing hotel stay ${idx + 1} of ${HOTEL_STAYS.length}: ${HOTEL_STAYS[idx].city}`);
      }
    },
    [getStepSize]
  );

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    let rafId: number | null = null;

    const onScroll = () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => syncFromScroll(false));
      if (settleTimerRef.current) clearTimeout(settleTimerRef.current);
      settleTimerRef.current = setTimeout(() => syncFromScroll(true), 160);
    };

    el.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      el.removeEventListener('scroll', onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
      if (settleTimerRef.current) clearTimeout(settleTimerRef.current);
    };
  }, [syncFromScroll]);

  // Auto-glide slider when active and not paused / reduced-motion
  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const timer = setInterval(() => {
      handleStep('next');
    }, 3200);
    return () => clearInterval(timer);
  }, [isPaused, prefersReducedMotion, handleStep]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Explore Hotel Stays Across India and World Destinations"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      className="py-12 sm:py-16 bg-amber-50/40 border-b border-amber-100/70 relative overflow-x-clip"
    >
      <Container>
        {/* Header + Controls on ALL viewports */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
          <div>
            <span className="inline-block text-[11px] font-black uppercase tracking-wider text-amber-800 bg-amber-200/70 px-3 py-1 rounded-full mb-2">
              {HOTEL_STAYS.length} Handpicked Cities • Worldwide Stays
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Explore Hotel Stays
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Luxury beachfront resorts, heritage havelis, overwater villas &amp; city-center hotels across India &amp; 90+ countries
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0 self-start sm:self-end">
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? 'Resume hotel slider auto-play' : 'Pause hotel slider auto-play'}
              className="w-9 h-9 rounded-full border border-amber-200 bg-white hover:bg-amber-100 text-slate-700 flex items-center justify-center transition shadow-xs cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
            >
              {isPaused ? <Play className="w-3.5 h-3.5 fill-current" /> : <Pause className="w-3.5 h-3.5" />}
            </button>
            <button
              type="button"
              onClick={() => handleStep('prev')}
              aria-label="Previous Hotel Stay"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-amber-200 bg-white hover:bg-amber-400 hover:border-amber-400 hover:text-slate-950 text-slate-800 flex items-center justify-center transition shadow-xs cursor-pointer active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
            >
              <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />
            </button>
            <button
              type="button"
              onClick={() => handleStep('next')}
              aria-label="Next Hotel Stay"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-amber-200 bg-white hover:bg-amber-400 hover:border-amber-400 hover:text-slate-950 text-slate-800 flex items-center justify-center transition shadow-xs cursor-pointer active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
            >
              <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />
            </button>
            <Link
              href="/hotels"
              className="ml-1 inline-flex items-center gap-1 bg-slate-900 hover:bg-brand-700 text-white text-xs font-extrabold px-4 py-2.5 rounded-full shadow-xs transition-colors"
            >
              <span>All Hotels</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Continuous Horizontal Slider Track (Mobile + Desktop) */}
        <div
          ref={trackRef}
          tabIndex={0}
          role="group"
          aria-label="Hotel Stay Slides"
          className="flex gap-4 sm:gap-5 overflow-x-auto pb-4 px-4 sm:px-0 -mx-4 sm:mx-0 no-scrollbar snap-x snap-mandatory overscroll-x-contain scroll-smooth touch-manipulation focus-visible:outline-2 focus-visible:outline-brand-600 rounded-2xl"
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          }}
        >
          {HOTEL_STAYS.map((stay, idx) => (
            <div
              key={stay.city}
              role="group"
              aria-roledescription="slide"
              aria-label={`${idx + 1} of ${HOTEL_STAYS.length}: ${stay.city}`}
              className="shrink-0 w-[76vw] sm:w-[270px] lg:w-[285px] snap-start"
            >
              <Link
                href={`/hotels?location=${encodeURIComponent(stay.city)}`}
                className="group relative block h-80 sm:h-96 rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 sm:hover:-translate-y-1 border-4 border-white bg-slate-900"
              >
                <Image
                  src={stay.image}
                  alt={`${stay.city} Luxury Hotels & Resorts`}
                  fill
                  sizes="(max-width: 640px) 76vw, 285px"
                  loading="lazy"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-slate-950/35" />

                {/* Top Stay Category Tag */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="bg-white/90 backdrop-blur-xs text-slate-950 font-extrabold text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full shadow-xs">
                    {stay.tag}
                  </span>
                  <span className="bg-slate-950/75 text-amber-300 font-black text-[11px] px-2.5 py-1 rounded-full border border-white/15">
                    {stay.pricePerNight}/nt
                  </span>
                </div>

                {/* Bottom Details: City Name, Subtitle & Yellow CTA Pill */}
                <div className="absolute bottom-5 inset-x-5 space-y-2">
                  <div className="flex items-end justify-between gap-2">
                    <div>
                      <span className="font-black text-white text-xl sm:text-2xl tracking-tight drop-shadow-md block">
                        {stay.city}
                      </span>
                      <span className="text-[11px] text-slate-200 font-medium line-clamp-1">
                        {stay.stayLabel}
                      </span>
                    </div>

                    <div className="bg-amber-400 group-hover:bg-amber-300 text-slate-950 px-3 py-1.5 rounded-full font-extrabold text-xs flex items-center gap-1 shadow-lg transition-all transform group-hover:scale-105 shrink-0">
                      <span>Explore</span>
                      <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>

        {/* Accessible Polite Status Region */}
        <p className="sr-only" role="status" aria-live="polite">
          {settledAnnouncement}
        </p>

        {/* Pagination Marker Dots (Accessible >=24px target via padding) */}
        <nav aria-label="Choose a hotel destination slide" className="flex justify-center items-center flex-wrap gap-1 mt-2">
          {HOTEL_STAYS.map((stay, idx) => {
            const isCurrent = activeIndex === idx;
            return (
              <button
                key={stay.city}
                type="button"
                onClick={() => scrollToIndex(idx)}
                aria-current={isCurrent ? 'true' : undefined}
                aria-label={`Slide ${idx + 1}: ${stay.city}`}
                className="p-2 flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-600 rounded-full"
              >
                <span
                  className={`block h-2 rounded-full transition-all duration-300 ${
                    isCurrent ? 'w-7 bg-amber-500 ring-2 ring-amber-300/60' : 'w-2 bg-amber-300/60 hover:bg-amber-400'
                  }`}
                />
              </button>
            );
          })}
        </nav>
      </Container>
    </section>
  );
};
