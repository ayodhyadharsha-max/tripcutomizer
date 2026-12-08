'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Instagram, Play, ArrowLeft, ArrowRight } from 'lucide-react';
import { Container } from '../ui/Container';

interface InstaReel {
  id: string;
  title: string;
  badge?: string;
  location: string;
  image: string;
  href: string;
}

const INSTA_REELS: InstaReel[] = [
  {
    id: 'reel-1',
    title: 'Fjords & Nordic Glaciers',
    location: 'Norway Fjords Cruise',
    image: '/destinations/europe.jpg',
    href: '/holidays/europe',
  },
  {
    id: 'reel-2',
    title: 'Helicopter Darshan Yatra',
    badge: '5 रातें / 6 दिन',
    location: 'Kedarnath Temple, Uttarakhand',
    image: '/destinations/char-dham.jpg',
    href: '/holidays/kedarnath',
  },
  {
    id: 'reel-3',
    title: 'Backwaters & Colonial Heritage',
    location: 'Kochi & Alleppey, Kerala',
    image: '/destinations/kerala.jpg',
    href: '/holidays/kerala',
  },
  {
    id: 'reel-4',
    title: 'Royal Hawa Mahal Heritage',
    badge: '3 रातें / 4 दिन',
    location: 'Jaipur, Rajasthan',
    image: '/destinations/rajasthan.jpg',
    href: '/holidays/rajasthan',
  },
  {
    id: 'reel-5',
    title: 'Crystal Waters & Private Villas',
    location: 'Maldives Island Lagoon',
    image: '/destinations/maldives.jpg',
    href: '/holidays/maldives',
  },
];

export const TravelInsights: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [settledAnnouncement, setSettledAnnouncement] = useState('');
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const lastSettledRef = useRef<number>(0);
  const rafRef = useRef<number | null>(null);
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
    const el = scrollContainerRef.current;
    if (!el) return 280;
    const firstChild = el.firstElementChild as HTMLElement | null;
    if (!firstChild) return 280;
    const style = window.getComputedStyle(el);
    const gap = parseFloat(style.columnGap || style.gap || '16') || 16;
    return firstChild.offsetWidth + gap;
  }, []);

  const syncFromScroll = useCallback(
    (announce: boolean) => {
      const el = scrollContainerRef.current;
      if (!el) return;
      const step = getStepSize();
      const idx = Math.max(
        0,
        Math.min(Math.round(el.scrollLeft / step), INSTA_REELS.length - 1)
      );
      setActiveIndex((prev) => (prev === idx ? prev : idx));
      if (announce && lastSettledRef.current !== idx) {
        lastSettledRef.current = idx;
        setSettledAnnouncement(
          `Reel ${idx + 1} of ${INSTA_REELS.length}: ${INSTA_REELS[idx].title}`
        );
      }
    },
    [getStepSize]
  );

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const supportsScrollEnd = 'onscrollend' in window;

    const onScroll = () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => syncFromScroll(false));
      if (!supportsScrollEnd) {
        if (settleTimerRef.current) clearTimeout(settleTimerRef.current);
        settleTimerRef.current = setTimeout(() => syncFromScroll(true), 160);
      }
    };

    const onScrollEnd = () => syncFromScroll(true);

    el.addEventListener('scroll', onScroll, { passive: true });
    if (supportsScrollEnd) {
      el.addEventListener('scrollend', onScrollEnd);
    }

    return () => {
      el.removeEventListener('scroll', onScroll);
      if (supportsScrollEnd) {
        el.removeEventListener('scrollend', onScrollEnd);
      }
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      if (settleTimerRef.current) clearTimeout(settleTimerRef.current);
    };
  }, [syncFromScroll]);

  const scroll = (direction: 'left' | 'right') => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const step = getStepSize();
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);

    if (direction === 'right') {
      if (el.scrollLeft >= maxScroll - 20) {
        el.scrollTo({ left: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        setActiveIndex(0);
      } else {
        el.scrollBy({ left: step, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }
    } else {
      if (el.scrollLeft <= 12) {
        el.scrollTo({ left: maxScroll, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        setActiveIndex(INSTA_REELS.length - 1);
      } else {
        el.scrollBy({ left: -step, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }
    }
  };

  const scrollToSlide = (idx: number) => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const step = getStepSize();
    el.scrollTo({
      left: idx * step,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
    setActiveIndex(idx);
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Insta Moments That Tell a Story"
      className="py-12 sm:py-16 bg-gradient-to-b from-amber-50/30 to-white border-b border-slate-200 relative overflow-x-clip"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8 items-center">
          {/* Left Title & Controls Column */}
          <div className="space-y-3 sm:space-y-4">
            <div className="flex items-center justify-between lg:block">
              <a
                href="https://www.instagram.com/tripcustomizer/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 border border-rose-400/60 text-rose-600 bg-rose-50 px-4 py-1.5 rounded-full text-xs font-bold hover:bg-rose-100 transition-colors"
              >
                <Instagram className="w-4 h-4" />
                <span>Follow us</span>
              </a>

              {/* Mobile Arrow Controls */}
              <div className="flex lg:hidden items-center space-x-2">
                <button
                  type="button"
                  onClick={() => scroll('left')}
                  aria-label="Previous Insta Moment"
                  className="w-9 h-9 rounded-full border border-slate-300 bg-white flex items-center justify-center text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer active:scale-95 shadow-sm touch-manipulation focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-600"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scroll('right')}
                  aria-label="Next Insta Moment"
                  className="w-9 h-9 rounded-full bg-brand-600 text-white flex items-center justify-center shadow-md hover:bg-brand-700 transition-colors cursor-pointer active:scale-95 touch-manipulation focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-600"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif text-slate-900 tracking-tight leading-tight">
              Insta Moments That Tell a Story
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Catch real travel reels, sacred temple yatra moments and exotic holiday vistas shared by our travelers.
            </p>

            {/* Desktop Arrow Controls */}
            <div className="hidden lg:flex items-center space-x-2 pt-2">
              <button
                type="button"
                onClick={() => scroll('left')}
                aria-label="Previous Insta Moment"
                className="w-10 h-10 rounded-full border border-slate-300 flex items-center justify-center text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer active:scale-95 touch-manipulation focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-600"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scroll('right')}
                aria-label="Next Insta Moment"
                className="w-10 h-10 rounded-full bg-brand-600 text-white flex items-center justify-center shadow-md hover:bg-brand-700 transition-colors cursor-pointer active:scale-95 touch-manipulation focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-600"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Reel Cards Track (Fixed height on mobile: h-[350px] replaces invalid h-84!) */}
          <div className="lg:col-span-3 min-w-0">
            <div
              ref={scrollContainerRef}
              tabIndex={0}
              role="group"
              aria-label="Travel story reels"
              className={`flex overflow-x-auto snap-x snap-mandatory overscroll-x-contain gap-4 sm:gap-5 pb-3 sm:pb-1 px-1 sm:px-0 scroll-pl-1 sm:scroll-pl-0 no-scrollbar touch-manipulation ${
                prefersReducedMotion ? '' : 'scroll-smooth'
              }`}
            >
              {INSTA_REELS.map((reel, idx) => (
                <article
                  key={reel.id}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${idx + 1} of ${INSTA_REELS.length}`}
                  className="w-[74vw] max-w-[270px] sm:w-[calc(50%-10px)] sm:max-w-none lg:w-[calc(33.333%-14px)] shrink-0 snap-start group relative h-[350px] sm:h-96 rounded-3xl overflow-hidden bg-slate-900 shadow-md hover:shadow-2xl transition-all duration-300 border-4 border-white focus-within:ring-2 focus-within:ring-brand-600"
                >
                  <Image
                    src={reel.image}
                    alt={reel.title}
                    fill
                    sizes="(max-width: 640px) 75vw, (max-width: 1024px) 48vw, 300px"
                    loading="lazy"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-slate-950/40" />

                  {/* Top Badge */}
                  {reel.badge && (
                    <div className="absolute top-4 inset-x-0 text-center z-10 pointer-events-none">
                      <span className="bg-sky-600 text-white font-extrabold text-xs px-3.5 py-1 rounded-md shadow-md uppercase">
                        {reel.badge}
                      </span>
                    </div>
                  )}

                  {/* Central Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                    <div className="w-14 h-14 rounded-full bg-slate-900/60 backdrop-blur-md text-white flex items-center justify-center shadow-xl group-hover:scale-110 group-hover:bg-brand-600 transition-all">
                      <Play className="w-6 h-6 fill-white ml-1" />
                    </div>
                  </div>

                  {/* Bottom Location & Title Label */}
                  <div className="absolute bottom-5 inset-x-4 text-center space-y-1 z-10">
                    <h3 className="font-bold text-white text-sm drop-shadow line-clamp-1">
                      <Link
                        href={reel.href}
                        className="after:absolute after:inset-0 focus-visible:outline-none"
                      >
                        {reel.title}
                      </Link>
                    </h3>
                    <p className="font-extrabold text-amber-300 text-xs tracking-tight drop-shadow truncate">
                      {reel.location}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            {/* Accessible Carousel Marker Dots (>= 24x24px target size) */}
            <nav
              aria-label="Choose an Insta Moment slide"
              className="flex lg:hidden justify-center items-center gap-1 mt-3"
            >
              {INSTA_REELS.map((reel, idx) => {
                const isCurrent = activeIndex === idx;
                return (
                  <button
                    key={reel.id}
                    type="button"
                    onClick={() => scrollToSlide(idx)}
                    aria-label={`Go to reel ${idx + 1}: ${reel.title}`}
                    aria-current={isCurrent ? 'true' : undefined}
                    className="min-w-[24px] min-h-[24px] px-0.5 inline-flex items-center justify-center cursor-pointer touch-manipulation focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-600 rounded-full"
                  >
                    <span
                      aria-hidden="true"
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        isCurrent ? 'w-5 bg-brand-600' : 'w-1.5 bg-slate-300'
                      }`}
                    />
                  </button>
                );
              })}
            </nav>

            <p className="sr-only" role="status" aria-live="polite">
              {settledAnnouncement}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
};
