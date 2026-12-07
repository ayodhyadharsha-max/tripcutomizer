'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Container } from '../ui/Container';
import { ArrowUpRight } from 'lucide-react';

interface SpecialCardData {
  id: string;
  title: string;
  subtitle: string;
  secondaryLine?: string;
  price?: string;
  ctaLabel?: string;
  href: string;
  image: string;
  alt: string;
  scrimClass: string;
}

const BHAKTI_CARD: SpecialCardData = {
  id: 'bhakti',
  title: 'Your Bhakti Special Journey Starts Here',
  subtitle: 'Explore divine destinations in India',
  price: 'Starting at ₹ 18,999.00',
  ctaLabel: 'View More',
  href: '/char-dham',
  image: '/destinations/ayodhya-varanasi.jpg',
  alt: 'Bhakti Special Spiritual Tour Packages in India',
  scrimClass: 'bg-gradient-to-b from-emerald-950/90 via-slate-950/45 to-slate-950/20',
};

const FEATURED_DESTINATION_SLIDES: SpecialCardData[] = [
  {
    id: 'andaman',
    title: 'Andaman & Nicobar',
    subtitle: 'Discover Your Island Story',
    price: 'Starting at ₹ 17,300.00',
    ctaLabel: 'View More',
    href: '/holidays/andaman',
    image: '/destinations/andaman.jpg',
    alt: 'Andaman & Nicobar Island Holiday Packages',
    scrimClass: 'bg-gradient-to-b from-slate-950/80 via-slate-950/35 to-slate-950/20',
  },
  {
    id: 'australia',
    title: 'Australia & New Zealand',
    subtitle: 'Wonder Without Limits',
    price: 'Starting at ₹ 61,499.00',
    ctaLabel: 'View More',
    href: '/holidays/australia',
    image: '/destinations/australia.jpg',
    alt: 'Australia & New Zealand Tour Packages',
    scrimClass: 'bg-gradient-to-b from-slate-950/80 via-slate-950/35 to-slate-950/20',
  },
  {
    id: 'switzerland',
    title: 'Switzerland & Europe',
    subtitle: 'Alpine Peaks & Scenic Rail Tours',
    price: 'Starting at ₹ 63,499.00',
    ctaLabel: 'View More',
    href: '/holidays/switzerland',
    image: '/destinations/switzerland.jpg',
    alt: 'Switzerland & Europe Alpine Rail Tours',
    scrimClass: 'bg-gradient-to-b from-slate-950/80 via-slate-950/35 to-slate-950/20',
  },
  {
    id: 'vietnam',
    title: 'Vietnam',
    subtitle: 'Where Culture Breathes Landscape',
    price: 'Starting at ₹ 17,999.00',
    ctaLabel: 'View More',
    href: '/holidays/vietnam',
    image: '/destinations/vietnam.jpg',
    alt: 'Vietnam Tour Packages',
    scrimClass: 'bg-gradient-to-b from-slate-950/80 via-slate-950/35 to-slate-950/20',
  },
];

const MOBILE_TOP_SLIDES: SpecialCardData[] = [
  BHAKTI_CARD,
  ...FEATURED_DESTINATION_SLIDES,
];

const BOTTOM_ROW_CARDS: SpecialCardData[] = [
  {
    id: 'flights',
    title: 'Looking for Flights?',
    subtitle: 'Find Your Best Fare Here!',
    secondaryLine: 'Fly More, Pay Less – Book Your Flight Now ✈️',
    ctaLabel: 'View More',
    href: '/flights',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=900&auto=format&fit=crop',
    alt: 'Book International & Domestic Flights',
    scrimClass: 'bg-gradient-to-b from-blue-950/90 via-blue-950/55 to-blue-950/20',
  },
  {
    id: 'custom-trip',
    title: 'Plan Your Custom Trip Online',
    subtitle: 'Tailored Hotels, Flights & Visa Desk in 60 Seconds',
    ctaLabel: 'Customize Now',
    href: '/customize-trip',
    image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=900&auto=format&fit=crop',
    alt: 'Custom Trip Planner & Express Visa Desk',
    scrimClass: 'bg-gradient-to-b from-stone-900/85 via-stone-900/45 to-stone-900/20',
  },
  {
    id: 'singapore',
    title: 'Singapore',
    subtitle: 'Feel the Magic, Live the Adventure.',
    price: 'Starting at ₹ 29,999.00',
    ctaLabel: 'View More',
    href: '/holidays/singapore',
    image: '/destinations/singapore.jpg',
    alt: 'Singapore Marina Bay Tour Packages',
    scrimClass: 'bg-gradient-to-b from-blue-950/88 via-blue-950/45 to-slate-950/20',
  },
];

interface DarkBannerCardProps {
  card: SpecialCardData;
  sizes: string;
  className?: string;
}

const DarkBannerCard: React.FC<DarkBannerCardProps> = ({ card, sizes, className = '' }) => (
  <article
    className={`relative min-h-[215px] sm:min-h-[280px] rounded-2xl overflow-hidden bg-slate-900 shadow-sm hover:shadow-xl transition-all duration-300 group focus-within:ring-2 focus-within:ring-brand-600 ${className}`}
  >
    <Image
      src={card.image}
      alt={card.alt}
      fill
      sizes={sizes}
      className="object-cover group-hover:scale-105 transition-transform duration-500"
    />
    <div className={`absolute inset-0 ${card.scrimClass}`} />
    <div className="relative z-10 p-5 sm:p-7 max-w-md space-y-1.5 sm:space-y-2">
      <h3 className="text-lg sm:text-2xl font-extrabold text-white leading-tight tracking-tight">
        <Link href={card.href} className="after:absolute after:inset-0 focus-visible:outline-none">
          {card.title}
        </Link>
      </h3>
      <p className="text-xs sm:text-sm text-white/90 font-medium leading-relaxed">
        {card.subtitle}
        {card.secondaryLine && (
          <>
            <br />
            {card.secondaryLine}
          </>
        )}
      </p>
      {card.price && (
        <p className="text-xs sm:text-sm text-white font-bold pt-0.5">{card.price}</p>
      )}
      {card.ctaLabel && (
        <div className="pt-2">
          <span className="inline-flex items-center gap-1.5 bg-white text-slate-950 font-extrabold text-xs px-4 py-1.5 sm:py-2 rounded-full shadow-sm group-hover:bg-amber-400 transition-colors">
            <span>{card.ctaLabel}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </div>
      )}
    </div>
  </article>
);

interface CarouselBannerCardProps {
  slides: SpecialCardData[];
  activeIndex: number;
  onSelect: (index: number) => void;
  ariaLabel: string;
  sizes: string;
  className?: string;
}

const CarouselBannerCard: React.FC<CarouselBannerCardProps> = ({
  slides,
  activeIndex,
  onSelect,
  ariaLabel,
  sizes,
  className = '',
}) => {
  const touchStartX = React.useRef<number | null>(null);

  return (
    <article
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const endX = e.changedTouches[0]?.clientX;
        if (typeof endX === 'number') {
          const deltaX = touchStartX.current - endX;
          if (Math.abs(deltaX) > 40) {
            const nextIdx =
              deltaX > 0
                ? (activeIndex + 1) % slides.length
                : (activeIndex - 1 + slides.length) % slides.length;
            onSelect(nextIdx);
          }
        }
        touchStartX.current = null;
      }}
      className={`relative min-h-[215px] sm:min-h-[280px] rounded-2xl overflow-hidden bg-slate-900 shadow-sm hover:shadow-xl transition-all duration-300 group focus-within:ring-2 focus-within:ring-brand-600 ${className}`}
    >
    {slides.map((slide, idx) => {
      const isActive = idx === activeIndex;
      return (
        <div
          key={slide.id}
          role="group"
          aria-roledescription="slide"
          aria-label={`${idx + 1} of ${slides.length}`}
          aria-hidden={!isActive}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
            isActive ? 'opacity-100 z-10 pointer-events-auto' : 'opacity-0 z-0 pointer-events-none'
          }`}
        >
          <Image
            src={slide.image}
            alt={slide.alt}
            fill
            sizes={sizes}
            className="object-cover group-hover:scale-[1.03] transition-transform duration-700"
          />
          <div className={`absolute inset-0 ${slide.scrimClass}`} />
          <div className="relative z-10 p-5 sm:p-7 max-w-md space-y-1.5 sm:space-y-2 pb-12">
            <h3 className="text-lg sm:text-2xl font-extrabold text-white leading-tight tracking-tight">
              <Link
                href={slide.href}
                tabIndex={isActive ? 0 : -1}
                className="after:absolute after:inset-0 focus-visible:outline-none"
              >
                {slide.title}
              </Link>
            </h3>
            <p className="text-xs sm:text-sm text-white/95 font-medium leading-relaxed">
              {slide.subtitle}
              {slide.secondaryLine && (
                <>
                  <br />
                  {slide.secondaryLine}
                </>
              )}
            </p>
            {slide.price && (
              <p className="text-xs sm:text-sm text-white font-bold pt-0.5">{slide.price}</p>
            )}
            {slide.ctaLabel && (
              <div className="pt-2">
                <span className="inline-flex items-center gap-1.5 bg-white text-slate-950 font-extrabold text-xs px-4 py-1.5 sm:py-2 rounded-full shadow-sm group-hover:bg-amber-400 transition-colors">
                  <span>{slide.ctaLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            )}
          </div>
        </div>
      );
    })}

    {/* Slider dots kept above stretched slide link with >=24px hit area */}
    <div className="absolute bottom-3.5 left-4 sm:bottom-4 sm:left-6 z-20 flex items-center gap-0.5">
      {slides.map((slide, idx) => {
        const isCurrent = idx === activeIndex;
        return (
          <button
            key={slide.id}
            type="button"
            onClick={() => onSelect(idx)}
            aria-label={`Show ${slide.title}`}
            aria-current={isCurrent ? 'true' : undefined}
            className="min-w-[24px] min-h-[24px] px-0.5 inline-flex items-center justify-center cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-white rounded-full"
          >
            <span
              aria-hidden="true"
              className={`h-1.5 sm:h-2 rounded-full transition-all ${
                isCurrent ? 'w-5 sm:w-6 bg-amber-400' : 'w-1.5 sm:w-2 bg-white/80 hover:bg-white'
              }`}
            />
          </button>
        );
      })}
      </div>
    </article>
  );
};

export const SpecialsSection: React.FC = () => {
  const [desktopTopSlide, setDesktopTopSlide] = useState(0);
  const [mobileTopSlide, setMobileTopSlide] = useState(0);
  const [mobileBottomSlide, setMobileBottomSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const timer = setInterval(() => {
      setDesktopTopSlide((prev) => (prev + 1) % FEATURED_DESTINATION_SLIDES.length);
      setMobileTopSlide((prev) => (prev + 1) % MOBILE_TOP_SLIDES.length);
      setMobileBottomSlide((prev) => (prev + 1) % BOTTOM_ROW_CARDS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused, prefersReducedMotion]);

  return (
    <section
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      className="py-8 sm:py-14 bg-white border-b border-slate-200"
    >
      <Container className="space-y-4 sm:space-y-7">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Trip Customizer Specials
          </h2>
          <Link
            href="/holidays"
            className="text-xs sm:text-sm font-bold text-brand-700 hover:text-brand-800 inline-flex items-center gap-1 shrink-0"
          >
            <span>All Packages</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile: 2-column Bento matching phone screenshot (Full -> Full -> Twin Half Cards -> Full Carousel)
            Desktop: 12-column Bento Grid (Row 1: 4+8 | Row 2: 6+3+3 | Row 3: 4+4+4) */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-3 sm:gap-5">
          {/* MOBILE ROW 1 (Full Width Carousel starting on Spiritual Journey) */}
          <CarouselBannerCard
            slides={MOBILE_TOP_SLIDES}
            activeIndex={mobileTopSlide}
            onSelect={setMobileTopSlide}
            ariaLabel="Featured spiritual and destination specials"
            sizes="100vw"
            className="col-span-2 md:hidden"
          />

          {/* DESKTOP ROW 1 — LEFT (4 cols): Bhakti / Spiritual Special */}
          <DarkBannerCard
            card={BHAKTI_CARD}
            sizes="33vw"
            className="hidden md:block md:col-span-4 md:min-h-[296px]"
          />

          {/* DESKTOP ROW 1 — RIGHT (8 cols): Wide Featured Destination Carousel */}
          <CarouselBannerCard
            slides={FEATURED_DESTINATION_SLIDES}
            activeIndex={desktopTopSlide}
            onSelect={setDesktopTopSlide}
            ariaLabel="Featured holiday destination specials"
            sizes="66vw"
            className="hidden md:block md:col-span-8 md:min-h-[296px]"
          />

          {/* ROW 2 — FULL ON MOBILE (col-span-2), HALF ON DESKTOP (md:col-span-6): Escorted Tour By Partners */}
          <article className="col-span-2 md:col-span-6 relative min-h-[205px] sm:min-h-[296px] rounded-2xl overflow-hidden bg-sky-50 border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 group focus-within:ring-2 focus-within:ring-brand-600">
            <Image
              src="/destinations/europe.jpg"
              alt="Escorted Europe Group Tours"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-bottom group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-white via-white/80 to-transparent" />
            <div className="relative z-10 p-5 sm:p-7 max-w-md space-y-1.5 sm:space-y-2">
              <h3 className="text-lg sm:text-2xl font-extrabold text-slate-950 leading-tight tracking-tight">
                <Link
                  href="/holidays/europe"
                  className="after:absolute after:inset-0 focus-visible:outline-none"
                >
                  Escorted Tour By Partners
                </Link>
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 font-semibold">
                Europamundo | Cosmos | Globus | Trafalgar &amp; More..
              </p>
              <div className="pt-2">
                <span className="inline-flex items-center gap-1.5 bg-white text-slate-950 border border-slate-200 font-extrabold text-xs px-4 py-1.5 sm:py-2 rounded-full shadow-sm group-hover:bg-brand-600 group-hover:text-white group-hover:border-brand-600 transition-colors">
                  <span>View More</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </article>

          {/* ROW 2 — TWIN HALF-WIDTH CARDS ON MOBILE (col-span-1 + col-span-1), 3+3 ON DESKTOP */}
          <article className="col-span-1 md:col-span-3 relative min-h-[235px] sm:min-h-[296px] rounded-2xl overflow-hidden bg-amber-50 border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 group focus-within:ring-2 focus-within:ring-brand-600">
            <Image
              src="/destinations/kutch.jpg"
              alt="Rann of Kutch Desert Packages"
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover object-bottom group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-amber-50/95 via-amber-50/75 to-transparent" />
            <div className="relative z-10 p-3.5 sm:p-6 space-y-1 sm:space-y-1.5">
              <h3 className="text-sm sm:text-xl font-extrabold text-slate-950 leading-snug">
                <Link
                  href="/holidays/kutch"
                  className="after:absolute after:inset-0 focus-visible:outline-none"
                >
                  Rann Of Kutch
                </Link>
              </h3>
              <p className="text-[11px] sm:text-xs text-slate-700 font-medium leading-snug">
                White Sands, Vibrant Souls
              </p>
              <p className="text-[11px] sm:text-xs text-slate-900 font-bold leading-snug">
                Packages Starting @ ₹ 13,499
              </p>
              <div className="pt-1.5 sm:pt-2">
                <span className="inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-brand-700 text-white shadow-sm group-hover:bg-brand-800 group-hover:scale-105 transition-all">
                  <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                </span>
              </div>
            </div>
          </article>

          <article className="col-span-1 md:col-span-3 relative min-h-[235px] sm:min-h-[296px] rounded-2xl overflow-hidden bg-sky-50 border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 group focus-within:ring-2 focus-within:ring-brand-600">
            <Image
              src="/destinations/luxury.jpg"
              alt="Trip Customizer Travel Deals & Loyalty Rewards"
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover object-bottom group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-sky-50/95 via-sky-50/80 to-transparent" />
            <div className="relative z-10 p-3.5 sm:p-6 space-y-1 sm:space-y-1.5">
              <h3 className="text-sm sm:text-xl font-extrabold text-slate-950 leading-snug">
                <Link
                  href="/offers"
                  className="after:absolute after:inset-0 focus-visible:outline-none"
                >
                  Unlock Deals &amp; Earn Travel Rewards
                </Link>
              </h3>
              <p className="text-[11px] sm:text-xs text-slate-700 font-medium leading-snug">
                Up to ₹ 15,000 Off on Holiday Bookings
              </p>
              <div className="pt-1.5 sm:pt-2">
                <span className="inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-brand-700 text-white shadow-sm group-hover:bg-brand-800 group-hover:scale-105 transition-all">
                  <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                </span>
              </div>
            </div>
          </article>

          {/* MOBILE ROW 4 (Full Width Bottom Carousel starting on Looking for Flights?) */}
          <CarouselBannerCard
            slides={BOTTOM_ROW_CARDS}
            activeIndex={mobileBottomSlide}
            onSelect={setMobileBottomSlide}
            ariaLabel="Flights, custom trip planner, and Singapore specials"
            sizes="100vw"
            className="col-span-2 md:hidden"
          />

          {/* DESKTOP ROW 3 (4 + 4 + 4): Flights, Custom Trip Planner, Singapore */}
          {BOTTOM_ROW_CARDS.map((card) => (
            <DarkBannerCard
              key={card.id}
              card={card}
              sizes="33vw"
              className="hidden md:block md:col-span-4"
            />
          ))}
        </div>
      </Container>
    </section>
  );
};
