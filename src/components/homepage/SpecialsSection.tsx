'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Container } from '../ui/Container';
import { ArrowUpRight } from 'lucide-react';

interface SpecialSlide {
  title: string;
  subtitle: string;
  price?: string;
  href: string;
  image: string;
}

const topBannerSlides: SpecialSlide[] = [
  {
    title: 'Andaman & Nicobar',
    subtitle: 'Discover Your Island Story',
    price: 'Starting at ₹ 17,300.00',
    href: '/holidays/andaman',
    image: '/destinations/andaman.jpg',
  },
  {
    title: 'Australia & New Zealand',
    subtitle: 'Wonder Without Limits',
    price: 'Starting at ₹ 61,499.00',
    href: '/holidays/australia',
    image: '/destinations/australia.jpg',
  },
  {
    title: 'Switzerland & Europe',
    subtitle: 'Alpine Peaks & Scenic Rail Tours',
    price: 'Starting at ₹ 63,499.00',
    href: '/holidays/switzerland',
    image: '/destinations/switzerland.jpg',
  },
  {
    title: 'Vietnam',
    subtitle: 'Where Culture Breathes Landscape',
    price: 'Starting at ₹ 17,999.00',
    href: '/holidays/vietnam',
    image: '/destinations/vietnam.jpg',
  },
];

export const SpecialsSection: React.FC = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % topBannerSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-10 sm:py-14 bg-white border-b border-slate-200">
      <Container className="space-y-5 sm:space-y-7">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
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

        {/* 12-Column Asymmetric Bento Grid (Row 1: 4+8 | Row 2: 6+3+3 | Row 3: 4+4+4) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
          {/* ROW 1 — LEFT (4 cols): Bhakti / Spiritual Special */}
          <article className="md:col-span-4 relative min-h-[260px] sm:min-h-[296px] rounded-2xl overflow-hidden bg-slate-900 shadow-sm hover:shadow-xl transition-all duration-300 group focus-within:ring-2 focus-within:ring-brand-600">
            <Image
              src="/destinations/ayodhya-varanasi.jpg"
              alt="Bhakti Special Spiritual Tour Packages in India"
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-emerald-950/90 via-slate-950/45 to-slate-950/20" />
            <div className="relative z-10 p-6 sm:p-7 max-w-[92%] space-y-2">
              <h3 className="text-xl sm:text-2xl font-extrabold text-white leading-tight tracking-tight">
                <Link href="/char-dham" className="after:absolute after:inset-0 focus-visible:outline-none">
                  Your Bhakti Special Journey Starts Here
                </Link>
              </h3>
              <p className="text-xs sm:text-sm text-white/90 font-medium">
                Explore divine destinations in India
              </p>
              <p className="text-xs sm:text-sm text-white font-bold pt-0.5">
                Starting at ₹ 18,999.00
              </p>
              <div className="pt-2.5">
                <span className="inline-flex items-center gap-1.5 bg-white text-slate-950 font-extrabold text-xs px-4 py-2 rounded-full shadow-sm group-hover:bg-amber-400 transition-colors">
                  <span>View More</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </article>

          {/* ROW 1 — RIGHT (8 cols): Wide Featured Destination Carousel */}
          <article className="md:col-span-8 relative min-h-[260px] sm:min-h-[296px] rounded-2xl overflow-hidden bg-slate-900 shadow-sm hover:shadow-xl transition-all duration-300 group focus-within:ring-2 focus-within:ring-brand-600">
            {topBannerSlides.map((slide, idx) => {
              const isActive = idx === activeSlide;
              return (
                <div
                  key={slide.title}
                  aria-hidden={!isActive}
                  className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                    isActive ? 'opacity-100 z-10 pointer-events-auto' : 'opacity-0 z-0 pointer-events-none'
                  }`}
                >
                  <Image
                    src={slide.image}
                    alt={slide.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 66vw"
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/35 to-slate-950/20" />
                  <div className="relative z-10 p-6 sm:p-7 max-w-md space-y-2">
                    <h3 className="text-xl sm:text-2xl font-extrabold text-white leading-tight tracking-tight">
                      <Link
                        href={slide.href}
                        tabIndex={isActive ? 0 : -1}
                        className="after:absolute after:inset-0 focus-visible:outline-none"
                      >
                        {slide.title}
                      </Link>
                    </h3>
                    <p className="text-xs sm:text-sm text-white/95 font-medium">
                      {slide.subtitle}
                    </p>
                    {slide.price && (
                      <p className="text-xs sm:text-sm text-white font-bold pt-0.5">
                        {slide.price}
                      </p>
                    )}
                    <div className="pt-2.5">
                      <span className="inline-flex items-center gap-1.5 bg-white text-slate-950 font-extrabold text-xs px-4 py-2 rounded-full shadow-sm group-hover:bg-amber-400 transition-colors">
                        <span>View More</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Slider Controls kept above stretched link */}
            <div className="absolute bottom-5 left-6 sm:left-7 z-20 flex items-center gap-1.5">
              {topBannerSlides.map((slide, idx) => (
                <button
                  key={slide.title}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  aria-label={`Show ${slide.title}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === activeSlide ? 'w-6 bg-amber-400' : 'w-2 bg-white/75 hover:bg-white'
                  }`}
                />
              ))}
            </div>
          </article>

          {/* ROW 2 — LEFT (6 cols): Escorted Tour By Partners (Light Top Scrim + Dark Copy) */}
          <article className="md:col-span-6 relative min-h-[260px] sm:min-h-[296px] rounded-2xl overflow-hidden bg-sky-50 border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 group focus-within:ring-2 focus-within:ring-brand-600">
            <Image
              src="/destinations/europe.jpg"
              alt="Escorted Europe Group Tours"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-bottom group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-white via-white/80 to-transparent" />
            <div className="relative z-10 p-6 sm:p-7 max-w-md space-y-2">
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-950 leading-tight tracking-tight">
                <Link href="/holidays/europe" className="after:absolute after:inset-0 focus-visible:outline-none">
                  Escorted Tour By Partners
                </Link>
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 font-semibold">
                Europamundo | Cosmos | Globus | Trafalgar &amp; More..
              </p>
              <div className="pt-2.5">
                <span className="inline-flex items-center gap-1.5 bg-white text-slate-950 border border-slate-200 font-extrabold text-xs px-4 py-2 rounded-full shadow-sm group-hover:bg-brand-600 group-hover:text-white group-hover:border-brand-600 transition-colors">
                  <span>View More</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </article>

          {/* ROW 2 — MIDDLE (3 cols): Rann Of Kutch / Gujarat */}
          <article className="md:col-span-3 relative min-h-[260px] sm:min-h-[296px] rounded-2xl overflow-hidden bg-amber-50 border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 group focus-within:ring-2 focus-within:ring-brand-600">
            <Image
              src="/destinations/kutch.jpg"
              alt="Rann of Kutch Desert Packages"
              fill
              sizes="(max-width: 768px) 100vw, 25vw"
              className="object-cover object-bottom group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-amber-50/95 via-amber-50/75 to-transparent" />
            <div className="relative z-10 p-6 space-y-1.5">
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-950 leading-tight">
                <Link href="/holidays/kutch" className="after:absolute after:inset-0 focus-visible:outline-none">
                  Rann Of Kutch
                </Link>
              </h3>
              <p className="text-xs text-slate-700 font-medium">White Sands, Vibrant Souls</p>
              <p className="text-xs text-slate-900 font-bold">Packages Starting @ ₹ 13,499</p>
              <div className="pt-2">
                <span className="inline-flex items-center gap-1 bg-brand-700 text-white font-bold text-xs px-3.5 py-1.5 rounded-full shadow-sm group-hover:bg-brand-800 transition-colors">
                  <span>Explore More</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </article>

          {/* ROW 2 — RIGHT (3 cols): Loyalty & Holiday Rewards */}
          <article className="md:col-span-3 relative min-h-[260px] sm:min-h-[296px] rounded-2xl overflow-hidden bg-sky-50 border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 group focus-within:ring-2 focus-within:ring-brand-600">
            <Image
              src="/destinations/luxury.jpg"
              alt="Trip Customizer Travel Deals & Loyalty Rewards"
              fill
              sizes="(max-width: 768px) 100vw, 25vw"
              className="object-cover object-bottom group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-sky-50/95 via-sky-50/80 to-transparent" />
            <div className="relative z-10 p-6 space-y-1.5">
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-950 leading-tight">
                <Link href="/offers" className="after:absolute after:inset-0 focus-visible:outline-none">
                  Unlock Deals &amp; Earn Travel Rewards
                </Link>
              </h3>
              <p className="text-xs text-slate-700 font-medium">
                Up to ₹ 15,000 Off on Holiday Bookings
              </p>
              <div className="pt-2.5">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-brand-700 text-white shadow-sm group-hover:bg-brand-800 group-hover:scale-105 transition-all">
                  <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                </span>
              </div>
            </div>
          </article>

          {/* ROW 3 — LEFT (4 cols): Looking for Flights? */}
          <article className="md:col-span-4 relative min-h-[260px] sm:min-h-[280px] rounded-2xl overflow-hidden bg-blue-950 shadow-sm hover:shadow-xl transition-all duration-300 group focus-within:ring-2 focus-within:ring-brand-600">
            <Image
              src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=900&auto=format&fit=crop"
              alt="Book International & Domestic Flights"
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-blue-950/90 via-blue-950/55 to-blue-950/20" />
            <div className="relative z-10 p-6 sm:p-7 space-y-2">
              <h3 className="text-xl sm:text-2xl font-extrabold text-white leading-tight">
                <Link href="/flights" className="after:absolute after:inset-0 focus-visible:outline-none">
                  Looking for Flights?
                </Link>
              </h3>
              <p className="text-xs sm:text-sm text-slate-100 font-medium leading-relaxed">
                Find Your Best Fare Here!
                <br />
                Fly More, Pay Less – Book Your Flight Now ✈️
              </p>
              <div className="pt-2.5">
                <span className="inline-flex items-center gap-1.5 bg-white text-slate-950 font-extrabold text-xs px-4 py-2 rounded-full shadow-sm group-hover:bg-amber-400 transition-colors">
                  <span>View More</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </article>

          {/* ROW 3 — MIDDLE (4 cols): Visa & Custom Trip Desk */}
          <article className="md:col-span-4 relative min-h-[260px] sm:min-h-[280px] rounded-2xl overflow-hidden bg-stone-800 shadow-sm hover:shadow-xl transition-all duration-300 group focus-within:ring-2 focus-within:ring-brand-600">
            <Image
              src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=900&auto=format&fit=crop"
              alt="Custom Trip Planner & Express Visa Desk"
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-stone-900/85 via-stone-900/45 to-stone-900/20" />
            <div className="relative z-10 p-6 sm:p-7 space-y-2">
              <h3 className="text-xl sm:text-2xl font-extrabold text-white leading-tight">
                <Link href="/customize-trip" className="after:absolute after:inset-0 focus-visible:outline-none">
                  Plan Your Custom Trip Online
                </Link>
              </h3>
              <p className="text-xs sm:text-sm text-stone-100 font-medium leading-relaxed">
                Tailored Hotels, Flights &amp; Visa Desk in 60 Seconds
              </p>
              <div className="pt-2.5">
                <span className="inline-flex items-center gap-1.5 bg-white text-slate-950 font-extrabold text-xs px-4 py-2 rounded-full shadow-sm group-hover:bg-amber-400 transition-colors">
                  <span>Customize Now</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </article>

          {/* ROW 3 — RIGHT (4 cols): Singapore */}
          <article className="md:col-span-4 relative min-h-[260px] sm:min-h-[280px] rounded-2xl overflow-hidden bg-indigo-950 shadow-sm hover:shadow-xl transition-all duration-300 group focus-within:ring-2 focus-within:ring-brand-600">
            <Image
              src="/destinations/singapore.jpg"
              alt="Singapore Marina Bay Tour Packages"
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-blue-950/88 via-blue-950/45 to-slate-950/20" />
            <div className="relative z-10 p-6 sm:p-7 space-y-2">
              <h3 className="text-xl sm:text-2xl font-extrabold text-white leading-tight">
                <Link href="/holidays/singapore" className="after:absolute after:inset-0 focus-visible:outline-none">
                  Singapore
                </Link>
              </h3>
              <p className="text-xs sm:text-sm text-slate-100 font-medium">
                Feel the Magic, Live the Adventure.
              </p>
              <p className="text-xs sm:text-sm text-white font-bold pt-0.5">
                Starting at ₹ 29,999.00
              </p>
              <div className="pt-2.5">
                <span className="inline-flex items-center gap-1.5 bg-white text-slate-950 font-extrabold text-xs px-4 py-2 rounded-full shadow-sm group-hover:bg-amber-400 transition-colors">
                  <span>View More</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
};
