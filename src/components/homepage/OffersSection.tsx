'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Sparkles,
  Copy,
  Check,
  Clock,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  ArrowUpRight,
} from 'lucide-react';
import { Container } from '../ui/Container';
import { Card } from '../ui/Card';
import { FESTIVE_OFFERS, OFFER_FILTER_TABS, OfferCategory } from '@/data/offers';

export const OffersSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<OfferCategory>('all');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [settledAnnouncement, setSettledAnnouncement] = useState('');
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const trackRef = useRef<HTMLDivElement>(null);
  const lastSettledRef = useRef<number>(0);
  const settleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const rafRef = useRef<number | null>(null);

  const filteredOffers =
    activeCategory === 'all'
      ? FESTIVE_OFFERS
      : FESTIVE_OFFERS.filter((o) => o.category === activeCategory);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  // Reset slider cleanly when category changes
  useEffect(() => {
    setActiveIndex(0);
    lastSettledRef.current = 0;
    setSettledAnnouncement('');
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: 'auto' });
    }
  }, [activeCategory]);

  const getStepSize = useCallback(() => {
    const el = trackRef.current;
    if (!el) return 320;
    const firstSlide = el.firstElementChild as HTMLElement | null;
    if (!firstSlide) return 320;
    const style = window.getComputedStyle(el);
    const gap = parseFloat(style.columnGap || style.gap || '16') || 16;
    return firstSlide.offsetWidth + gap;
  }, []);

  const scrollToSlide = useCallback(
    (idx: number) => {
      const el = trackRef.current;
      if (!el || filteredOffers.length === 0) return;
      const bounded = ((idx % filteredOffers.length) + filteredOffers.length) % filteredOffers.length;
      const step = getStepSize();
      el.scrollTo({
        left: bounded * step,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
      setActiveIndex(bounded);
    },
    [filteredOffers.length, getStepSize, prefersReducedMotion]
  );

  const handleStep = useCallback(
    (direction: 'prev' | 'next') => {
      const el = trackRef.current;
      if (!el || filteredOffers.length <= 1) return;
      const step = getStepSize();
      const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);

      if (direction === 'next') {
        if (el.scrollLeft >= maxScroll - 20) {
          el.scrollTo({ left: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
          setActiveIndex(0);
        } else {
          el.scrollBy({ left: step, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        }
      } else {
        if (el.scrollLeft <= 12) {
          el.scrollTo({ left: maxScroll, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
          setActiveIndex(filteredOffers.length - 1);
        } else {
          el.scrollBy({ left: -step, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        }
      }
    },
    [filteredOffers.length, getStepSize, prefersReducedMotion]
  );

  const syncFromScroll = useCallback(
    (announce: boolean) => {
      const el = trackRef.current;
      if (!el || filteredOffers.length === 0) return;
      const step = getStepSize();
      const idx = Math.max(0, Math.min(Math.round(el.scrollLeft / step), filteredOffers.length - 1));
      setActiveIndex((prev) => (prev === idx ? prev : idx));
      if (announce && lastSettledRef.current !== idx) {
        lastSettledRef.current = idx;
        setSettledAnnouncement(
          `Slide ${idx + 1} of ${filteredOffers.length}: ${filteredOffers[idx].title}`
        );
      }
    },
    [filteredOffers, getStepSize]
  );

  useEffect(() => {
    const el = trackRef.current;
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

  // Gentle auto-glide across offers on phone & desktop (paused on touch/hover/focus/toggle)
  useEffect(() => {
    if (isPaused || prefersReducedMotion || filteredOffers.length <= 1) return;
    const timer = setInterval(() => {
      handleStep('next');
    }, 4200);
    return () => clearInterval(timer);
  }, [isPaused, prefersReducedMotion, filteredOffers.length, handleStep]);

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard?.writeText(code);
    } catch {
      // Clipboard write may be blocked in non-HTTPS previews; still confirm code highlight
    }
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Handcrafted Christmas and New Year Offers"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      className="py-12 sm:py-14 bg-slate-50 border-b border-slate-200 relative overflow-x-clip"
    >
      <Container>
        {/* Header + Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center space-x-1.5 text-rose-600 font-bold text-xs uppercase tracking-wider mb-1">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>Christmas &amp; New Year Specials</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Handcrafted Offers &amp; Festive Deals
            </h2>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            {filteredOffers.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => handleStep('prev')}
                  aria-label="Previous offer slide"
                  className="w-9 h-9 rounded-full bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 flex items-center justify-center shadow-sm transition-colors cursor-pointer touch-manipulation focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-600"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleStep('next')}
                  aria-label="Next offer slide"
                  className="w-9 h-9 rounded-full bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 flex items-center justify-center shadow-sm transition-colors cursor-pointer touch-manipulation focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-600"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsPaused((p) => !p)}
                  aria-label={isPaused ? 'Resume offers auto-slide' : 'Pause offers auto-slide'}
                  className="w-9 h-9 rounded-full bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 flex items-center justify-center shadow-sm transition-colors cursor-pointer touch-manipulation focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-600"
                >
                  {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                </button>
              </>
            )}

            <Link
              href="/offers"
              className="text-xs font-bold text-brand-600 hover:underline whitespace-nowrap ml-1"
            >
              View All Deals →
            </Link>
          </div>
        </div>

        {/* Category Filter Tabs (No Bank Offers) */}
        <div className="flex overflow-x-auto gap-2 pb-4 mb-3 text-xs font-bold no-scrollbar">
          {OFFER_FILTER_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveCategory(tab.id)}
              className={`px-4 py-2 rounded-xl transition-all cursor-pointer shrink-0 ${
                activeCategory === tab.id
                  ? 'bg-brand-800 text-white shadow'
                  : 'bg-white text-slate-700 border border-slate-200/80 hover:bg-slate-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Horizontal Scroll-Snap Carousel Track (Mobile Peek + Multi-Card Desktop Slider) */}
        <div
          ref={trackRef}
          tabIndex={0}
          role="group"
          aria-label="Festive offer cards"
          className={`flex gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory overscroll-x-contain no-scrollbar touch-manipulation pb-2 ${
            prefersReducedMotion ? '' : 'scroll-smooth'
          }`}
        >
          {filteredOffers.map((offer, idx) => (
            <div
              key={offer.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${idx + 1} of ${filteredOffers.length}`}
              className="w-[84%] sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)] shrink-0 snap-start flex"
            >
              <Card
                hoverable
                className="flex flex-col w-full h-full bg-white border-slate-200 overflow-hidden"
              >
                <Link href={offer.href} className="relative h-44 w-full overflow-hidden block group">
                  <Image
                    src={offer.image}
                    alt={offer.title}
                    fill
                    sizes="(max-width: 640px) 84vw, (max-width: 1024px) 48vw, 33vw"
                    loading="lazy"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className={`absolute top-3 left-3 text-[10px] font-extrabold px-2.5 py-1 rounded-md uppercase tracking-wider shadow-sm ${offer.badgeTone}`}
                  >
                    {offer.product}
                  </div>
                </Link>

                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <Link href={offer.href} className="hover:text-brand-600 transition-colors">
                      <h3 className="font-bold text-slate-900 text-sm leading-snug line-clamp-2">
                        {offer.title}
                      </h3>
                    </Link>
                    <p className="text-[11px] text-slate-500 mt-1.5 flex items-center gap-1">
                      <Clock className="w-3 h-3 text-slate-400 shrink-0" />
                      <span>{offer.validity}</span>
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    <div className="bg-slate-50 p-3 rounded-xl border border-dashed border-slate-300 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <span className="text-[10px] text-slate-400 font-bold uppercase block">
                          Festive Code
                        </span>
                        <span className="font-mono font-extrabold text-sm text-brand-600">
                          {offer.code}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopyCode(offer.code)}
                        className="flex items-center space-x-1 bg-white border border-slate-200 hover:border-brand-500 text-slate-700 text-xs font-bold px-3 py-1.5 rounded-lg shadow-sm transition-all shrink-0 cursor-pointer"
                      >
                        {copiedCode === offer.code ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-500" />
                            <span className="text-emerald-600">Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-slate-500" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>

                    <Link
                      href={offer.href}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-brand-600 hover:underline"
                    >
                      <span>Explore Packages</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </Card>
            </div>
          ))}
        </div>

        {/* Accessible Slide Markers (>= 24x24px target size, width + color indicator) */}
        {filteredOffers.length > 1 && (
          <nav
            aria-label="Choose an offer slide"
            className="flex items-center justify-center gap-1 mt-4"
          >
            {filteredOffers.map((offer, idx) => {
              const isCurrent = activeIndex === idx;
              return (
                <button
                  key={offer.id}
                  type="button"
                  aria-label={`Go to offer ${idx + 1}: ${offer.product}`}
                  aria-current={isCurrent ? 'true' : undefined}
                  onClick={() => scrollToSlide(idx)}
                  className="min-w-[24px] min-h-[24px] px-1 inline-flex items-center justify-center cursor-pointer touch-manipulation focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-600 rounded-full"
                >
                  <span
                    aria-hidden="true"
                    className={`h-2 rounded-full transition-all ${
                      isCurrent ? 'w-5 bg-brand-600' : 'w-2 bg-slate-300 hover:bg-slate-400'
                    }`}
                  />
                </button>
              );
            })}
          </nav>
        )}

        {/* Polite Screen-Reader Live Region */}
        <p className="sr-only" role="status" aria-live="polite">
          {settledAnnouncement}
        </p>
      </Container>
    </section>
  );
};
