'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { cloudStore } from '@/lib/cloudStore';
import {
  AIRPORTS,
  REALTIME_HUBS,
  EXCLUSIVES,
  EMPTY_LEGS,
  FLEET_CATEGORIES,
  HOURLY_RATES,
  CHARTER_TESTIMONIALS,
  CHARTER_FAQS,
} from './charterData';
import {
  Plane,
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Phone,
  MessageCircle,
  CheckCircle2,
  ShieldCheck,
  X,
  Plus,
  Minus,
} from 'lucide-react';

type TripMode = 'One-way' | 'Round-trip' | 'Multi-city';

export const CharterExperience: React.FC = () => {
  const [tripMode, setTripMode] = useState<TripMode>('One-way');
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [leg2Destination, setLeg2Destination] = useState('');
  const [travelDate, setTravelDate] = useState('');
  const [dateInputActive, setDateInputActive] = useState(false);
  const [guests, setGuests] = useState('');
  const [guestsOpen, setGuestsOpen] = useState(false);

  // Interactive step-2 inside Hero Card & Modal
  const [heroStep2, setHeroStep2] = useState(false);
  const [heroPhone, setHeroPhone] = useState('');
  const [heroName, setHeroName] = useState('');
  const [heroSubmitted, setHeroSubmitted] = useState(false);

  // Active Fleet Tab (BookMyJet style)
  const [activeFleetId, setActiveFleetId] = useState<string>('business-jet');
  const activeFleet = FLEET_CATEGORIES.find((f) => f.id === activeFleetId) || FLEET_CATEGORIES[0];

  // Customer Testimonials Carousel
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const activeTestimonial = CHARTER_TESTIMONIALS[testimonialIdx];

  // Initial Empty-Leg Showcase Modal (BookMyJet style welcome popup)
  const [promoOpen, setPromoOpen] = useState(false);
  const [promoIdx, setPromoIdx] = useState(0);
  const [showAllEmptyLegs, setShowAllEmptyLegs] = useState(false);
  const activePromo = EMPTY_LEGS[promoIdx];
  const visibleEmptyLegs = showAllEmptyLegs ? EMPTY_LEGS : EMPTY_LEGS.slice(0, 3);

  useEffect(() => {
    const timer = window.setTimeout(() => setPromoOpen(true), 250);
    return () => window.clearTimeout(timer);
  }, []);

  // Quick Modal Estimate
  const [modalOpen, setModalOpen] = useState(false);
  const [modalSubject, setModalSubject] = useState('Private Jet Charter Quote');
  const [mName, setMName] = useState('');
  const [mPhone, setMPhone] = useState('');
  const [mRoute, setMRoute] = useState('');
  const [mDate, setMDate] = useState('');
  const [mSent, setMSent] = useState(false);

  const openQuoteModal = (subject: string, defaultRoute = '') => {
    setModalSubject(subject);
    if (defaultRoute) setMRoute(defaultRoute);
    setMSent(false);
    setModalOpen(true);
  };

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!heroStep2) {
      setHeroStep2(true);
      return;
    }
    const routeStr =
      tripMode === 'Multi-city' && leg2Destination
        ? `${origin} -> ${destination} -> ${leg2Destination}`
        : `${origin} -> ${destination}`;

    cloudStore.saveLead({
      name: heroName.trim() || 'Charter Client',
      phone: heroPhone.trim(),
      email: '',
      destination: `Charter (${tripMode}): ${routeStr}`,
      budget: 'On Request (TC Aviation)',
      travelDates: travelDate || 'Flexible',
      travelersCount: parseInt(guests, 10) || 4,
      status: 'New',
      source: 'Private Jet Hero Search',
    });
    setHeroSubmitted(true);
  };

  const handleModalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    cloudStore.saveLead({
      name: mName.trim() || 'Aviation Client',
      phone: mPhone.trim(),
      email: '',
      destination: `${modalSubject}: ${mRoute || 'Sector TBD'}`,
      budget: 'On Request',
      travelDates: mDate || 'Flexible',
      travelersCount: 4,
      status: 'New',
      source: modalSubject,
    });
    setMSent(true);
  };

  const heroWaText = encodeURIComponent(
    `Hello Trip Customizer Aviation Desk! I want a ${tripMode} charter quote:\n` +
      `Route: ${origin} -> ${destination}${leg2Destination ? ` -> ${leg2Destination}` : ''}\n` +
      `Date: ${travelDate || 'Flexible'} | Guests: ${guests}\n` +
      `Name: ${heroName || 'Client'} | Phone: ${heroPhone || ''}`
  );

  return (
    <div className="bg-white text-slate-900 min-h-screen">
      {/* =================================================================== */}
      {/* 1. BOOKMYJET-STYLE B&W FULL-BLEED HERO + FLOATING PLAN YOUR TRIP    */}
      {/* =================================================================== */}
      <section className="relative min-h-[600px] lg:min-h-[650px] flex items-center bg-slate-950 overflow-hidden">
        <Image
          src="/charters/hero-jet-bw.jpg"
          alt="Private Executive Business Jet Ready on Runway"
          fill
          priority
          className="object-cover object-center opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-black/65" />

        <Container className="relative z-10 py-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            {/* Dark Obsidian Left Card (380px width matching reference) */}
            <div className="w-full max-w-[390px] bg-[#121212]/95 backdrop-blur-md text-white p-7 sm:p-8 shadow-2xl border border-white/10">
              <div className="pb-3 border-b border-white/20 mb-5 flex items-center justify-between">
                <h1 className="text-xl sm:text-2xl font-normal tracking-tight">Plan Your Trip</h1>
                <span className="text-[10px] uppercase tracking-widest font-bold text-[#F06285]">
                  TC Aviation
                </span>
              </div>

              {heroSubmitted ? (
                <div className="py-6 text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                  <h2 className="text-lg font-bold">Charter Request Logged</h2>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Checking live operator tails for <strong>{origin}</strong> →{' '}
                    <strong>{destination}</strong>. Our Aviation Desk will respond in 30 mins.
                  </p>
                  <a
                    href={`https://wa.me/917408763401?text=${heroWaText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold py-3 px-4 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Open WhatsApp Priority Desk</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setHeroSubmitted(false);
                      setHeroStep2(false);
                      setOrigin('');
                      setDestination('');
                      setLeg2Destination('');
                      setTravelDate('');
                      setDateInputActive(false);
                      setGuests('');
                      setHeroName('');
                      setHeroPhone('');
                    }}
                    className="text-[11px] text-slate-400 hover:text-white underline cursor-pointer"
                  >
                    Plan Another Route
                  </button>
                </div>
              ) : (
                <form onSubmit={handleHeroSearch} className="space-y-4">
                  {/* Trip Mode Underline Tabs */}
                  <div className="grid grid-cols-3 border-b border-white/15 text-xs">
                    {(['One-way', 'Round-trip', 'Multi-city'] as TripMode[]).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setTripMode(mode)}
                        className={`pb-2.5 text-center font-medium transition-colors cursor-pointer relative ${
                          tripMode === mode ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {mode}
                        {tripMode === mode && (
                          <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#C6284F]" />
                        )}
                      </button>
                    ))}
                  </div>

                  {!heroStep2 ? (
                    <>
                      {/* Origin */}
                      <div className="border-b border-white/25 pb-2">
                        <label htmlFor="bmj-origin" className="text-[11px] text-slate-300 block mb-1">
                          Origin
                        </label>
                        <div className="flex items-center gap-2">
                          <input
                            id="bmj-origin"
                            list="tc-airports-list"
                            required
                            value={origin}
                            onChange={(e) => setOrigin(e.target.value)}
                            placeholder="You are travelling from"
                            className="w-full bg-transparent text-xs font-medium text-white placeholder:text-slate-400 focus:outline-none"
                          />
                          <Plane className="w-4 h-4 text-slate-400 shrink-0 rotate-45" />
                        </div>
                      </div>

                      {/* Destination */}
                      <div className="border-b border-white/25 pb-2">
                        <label htmlFor="bmj-dest" className="text-[11px] text-slate-300 block mb-1">
                          Destination
                        </label>
                        <div className="flex items-center gap-2">
                          <input
                            id="bmj-dest"
                            list="tc-airports-list"
                            required
                            value={destination}
                            onChange={(e) => setDestination(e.target.value)}
                            placeholder="You are heading towards"
                            className="w-full bg-transparent text-xs font-medium text-white placeholder:text-slate-400 focus:outline-none"
                          />
                          <Plane className="w-4 h-4 text-slate-400 shrink-0 -rotate-45" />
                        </div>
                      </div>

                      {tripMode === 'Multi-city' && (
                        <div className="border-b border-white/25 pb-2">
                          <label htmlFor="bmj-leg2" className="text-[11px] text-slate-300 block mb-1">
                            Next Stop (Leg 2)
                          </label>
                          <input
                            id="bmj-leg2"
                            list="tc-airports-list"
                            value={leg2Destination}
                            onChange={(e) => setLeg2Destination(e.target.value)}
                            placeholder="e.g. Dubai / Udaipur / Ayodhya"
                            className="w-full bg-transparent text-xs font-medium text-white placeholder:text-slate-400 focus:outline-none"
                          />
                        </div>
                      )}

                      {/* Date & Time */}
                      <div className="border-b border-white/25 pb-2">
                        <label htmlFor="bmj-date" className="text-[11px] text-slate-300 block mb-1">
                          Date &amp; Time
                        </label>
                        <div className="flex items-center gap-2">
                          <input
                            id="bmj-date"
                            type={dateInputActive || travelDate ? 'date' : 'text'}
                            value={travelDate}
                            placeholder="Date and Time of travel"
                            onFocus={() => setDateInputActive(true)}
                            onBlur={() => {
                              if (!travelDate) setDateInputActive(false);
                            }}
                            onChange={(e) => setTravelDate(e.target.value)}
                            className="w-full bg-transparent text-xs font-medium text-white placeholder:text-slate-400 [color-scheme:dark] focus:outline-none"
                          />
                          <Calendar className="w-4 h-4 text-slate-400 shrink-0 pointer-events-none" />
                        </div>
                      </div>

                      {/* Guests Custom Dropdown (avoids native double arrow & DOM text leak) */}
                      <div className="border-b border-white/25 pb-2 relative">
                        <label className="text-[11px] text-slate-300 block mb-1">
                          Guests
                        </label>
                        <button
                          type="button"
                          onClick={() => setGuestsOpen((o) => !o)}
                          aria-expanded={guestsOpen}
                          aria-haspopup="listbox"
                          className="w-full flex items-center justify-between gap-2 text-left text-xs font-medium focus:outline-none cursor-pointer"
                        >
                          <span className={guests ? 'text-white' : 'text-slate-400'}>
                            {guests || 'How many people you are travelling with'}
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${
                              guestsOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {guestsOpen && (
                          <div
                            role="listbox"
                            className="absolute left-0 right-0 top-full mt-1 bg-[#181818] border border-white/15 shadow-2xl z-30 py-1 text-xs"
                          >
                            {[
                              '1–4 Passengers (Light Jet / Heli)',
                              '5–8 Passengers (Mid-Size Jet)',
                              '9–16 Passengers (Heavy Jet)',
                              '50–180 Guests (Wedding Airliner)',
                            ].map((opt) => (
                              <button
                                key={opt}
                                type="button"
                                role="option"
                                aria-selected={guests === opt}
                                onClick={() => {
                                  setGuests(opt);
                                  setGuestsOpen(false);
                                }}
                                className={`w-full text-left px-3 py-2 hover:bg-[#B72447] hover:text-white transition-colors cursor-pointer ${
                                  guests === opt ? 'bg-white/10 text-white font-semibold' : 'text-slate-200'
                                }`}
                              >
                                {opt}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>

                      <button
                        type="submit"
                        className="w-full bg-[#B72447] hover:bg-[#9E1C3B] text-white font-semibold text-xs py-3.5 transition-colors cursor-pointer mt-2"
                      >
                        Search Available Aircraft
                      </button>
                    </>
                  ) : (
                    <>
                      <div className="bg-white/5 border border-white/10 p-3 text-[11px] text-slate-300 space-y-1">
                        <div className="font-semibold text-white">Selected Route ({tripMode})</div>
                        <div>
                          {origin} → {destination}
                        </div>
                        <div className="text-slate-400">
                          {guests} • {travelDate || 'Flexible Dates'}
                        </div>
                      </div>

                      <div className="border-b border-white/25 pb-2">
                        <label className="text-[11px] text-slate-300 block mb-1">Your Name *</label>
                        <input
                          required
                          type="text"
                          value={heroName}
                          onChange={(e) => setHeroName(e.target.value)}
                          placeholder="Full Name / Executive Assistant"
                          className="w-full bg-transparent text-xs font-medium text-white placeholder:text-slate-400 focus:outline-none"
                        />
                      </div>

                      <div className="border-b border-white/25 pb-2">
                        <label className="text-[11px] text-slate-300 block mb-1">
                          WhatsApp / Phone Number *
                        </label>
                        <input
                          required
                          type="tel"
                          value={heroPhone}
                          onChange={(e) => setHeroPhone(e.target.value)}
                          placeholder="+91 98XXXXXXXX"
                          className="w-full bg-transparent text-xs font-medium text-white placeholder:text-slate-400 focus:outline-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full bg-[#B72447] hover:bg-[#9E1C3B] text-white font-semibold text-xs py-3.5 transition-colors cursor-pointer"
                      >
                        Send Tail Options &amp; Quote →
                      </button>

                      <button
                        type="button"
                        onClick={() => setHeroStep2(false)}
                        className="w-full text-center text-[11px] text-slate-400 hover:text-white cursor-pointer"
                      >
                        ← Edit Sector Details
                      </button>
                    </>
                  )}

                  <div className="text-center pt-1">
                    <a
                      href="#fleet-showcase"
                      className="text-[11px] text-slate-300 hover:text-white underline underline-offset-4"
                    >
                      Explore nearby business jets &amp; helicopters
                    </a>
                  </div>
                </form>
              )}

              <datalist id="tc-airports-list">
                {AIRPORTS.map((ap) => (
                  <option key={ap.code} value={`${ap.city} (${ap.code})`} />
                ))}
              </datalist>
            </div>

            {/* Right editorial brand tag inside hero */}
            <div className="hidden lg:block max-w-lg text-right text-white/95 space-y-2 pb-4 drop-shadow">
              <p className="text-xs uppercase tracking-[0.22em] text-amber-300 font-semibold whitespace-nowrap">
                Private Jets • Helicopters • Weddings
              </p>
              <p className="text-2xl font-light leading-snug">
                Direct FBO departures across India, Dubai, Europe &amp; the Maldives — coordinated via
                DGCA-approved NSOP operators.
              </p>
            </div>
          </div>

          {EMPTY_LEGS.length > 3 && (
            <div className="mt-7 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAllEmptyLegs((prev) => !prev)}
                className="bg-white hover:bg-slate-900 hover:text-white text-slate-900 border border-slate-300 font-semibold text-xs px-7 py-3 rounded-full transition-colors cursor-pointer shadow-xs"
              >
                {showAllEmptyLegs
                  ? 'Show Fewer Empty-Leg Routes'
                  : `View All ${EMPTY_LEGS.length} Empty-Leg Routes`}
              </button>
            </div>
          )}
        </Container>
      </section>

      {/* =================================================================== */}
      {/* 2. REAL-TIME AVAILABILITY OF AIRCRAFT                               */}
      {/* =================================================================== */}
      <section className="py-14 sm:py-16 border-b border-slate-100">
        <Container>
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 mb-4">
            <h2 className="text-2xl sm:text-4xl font-light text-slate-900 tracking-tight shrink-0">
              Real-Time Availability of Aircraft
            </h2>
            <div className="hidden sm:block h-px flex-1 bg-slate-300" />
            <button
              type="button"
              onClick={() => openQuoteModal('Live Aircraft Availability Check')}
              className="inline-flex items-center gap-2 text-xs font-semibold text-slate-800 hover:text-[#B72447] self-start sm:self-auto cursor-pointer"
            >
              <span>Check Live Availability</span>
              <span className="w-6 h-6 rounded-full bg-[#121212] text-white inline-flex items-center justify-center">
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </button>
          </div>
          <p className="text-sm text-slate-600 mb-8 max-w-3xl">
            Request real-time aircraft positioning at India’s major executive aviation hubs, Char Dham helipads, and international private terminals.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {REALTIME_HUBS.map((item) => (
              <div
                key={item.hub}
                className="bg-[#F6F5F3] hover:bg-[#ECE8E1] border border-slate-200/80 p-5 transition-colors flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#B72447]">
                    {item.hub}
                  </div>
                  <div className="font-bold text-slate-900 text-sm leading-snug">{item.aircraft}</div>
                  <p className="text-xs text-slate-600">{item.readiness}</p>
                  <p className="text-[11px] text-slate-500">Top routes: {item.routes}</p>
                </div>
                <button
                  type="button"
                  onClick={() => openQuoteModal(`Live Hub Check: ${item.hub}`, item.hub)}
                  className="text-left text-xs font-bold text-[#121212] hover:text-[#B72447] inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Check Aircraft Slots</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>

          {EMPTY_LEGS.length > 3 && (
            <div className="mt-7 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAllEmptyLegs((prev) => !prev)}
                className="bg-white hover:bg-slate-900 hover:text-white text-slate-900 border border-slate-300 font-semibold text-xs px-7 py-3 rounded-full transition-colors cursor-pointer shadow-xs"
              >
                {showAllEmptyLegs
                  ? 'Show Fewer Empty-Leg Routes'
                  : `View All ${EMPTY_LEGS.length} Empty-Leg Routes`}
              </button>
            </div>
          )}
        </Container>
      </section>

      {/* =================================================================== */}
      {/* 3. EXCLUSIVES (3 PORTRAIT CARDS WITH SIGNATURE INNER WHITE FRAME)   */}
      {/* =================================================================== */}
      <section className="py-14 sm:py-16">
        <Container>
          <div className="flex items-center gap-6 mb-3">
            <h2 className="text-2xl sm:text-4xl font-light text-slate-900 tracking-tight shrink-0">
              Exclusives
            </h2>
            <div className="h-px flex-1 bg-slate-300" />
          </div>
          <p className="text-sm text-slate-600 mb-8 max-w-3xl">
            Specialized private charter divisions built around landmark destination weddings, bespoke jet-set vacations, and sacred yatra departures.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {EXCLUSIVES.map((card) => (
              <div
                key={card.id}
                className="group relative h-[430px] sm:h-[460px] overflow-hidden bg-slate-900 shadow-lg"
              >
                <Image
                  src={card.image}
                  alt={card.badge}
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/15 to-black/75" />

                {/* BookMyJet signature inner white outline frame */}
                <div className="absolute inset-4 border border-white/85 rounded-xl pointer-events-none" />

                <div className="relative z-10 h-full flex flex-col justify-between items-center text-center p-8 text-white">
                  <div className="pt-2 space-y-1.5">
                    <div className="inline-block bg-[#B72447] text-white text-[10px] font-bold uppercase tracking-widest px-3 py-0.5 rounded-full">
                      Trip Customizer
                    </div>
                    <h3 className="text-3xl font-bold tracking-tight drop-shadow-sm">
                      {card.badge.replace('TC ', '')}
                    </h3>
                    <p className="text-xs font-medium text-white/95 drop-shadow">{card.headline}</p>
                  </div>

                  <div className="w-full space-y-3 pb-2">
                    <p className="text-[11px] text-white/90 line-clamp-2 px-2">{card.desc}</p>
                    <button
                      type="button"
                      onClick={() => openQuoteModal(card.prefill)}
                      className="w-4/5 bg-white hover:bg-slate-100 text-slate-900 font-semibold text-xs py-3 shadow-md transition-colors cursor-pointer"
                    >
                      Explore
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {EMPTY_LEGS.length > 3 && (
            <div className="mt-7 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAllEmptyLegs((prev) => !prev)}
                className="bg-white hover:bg-slate-900 hover:text-white text-slate-900 border border-slate-300 font-semibold text-xs px-7 py-3 rounded-full transition-colors cursor-pointer shadow-xs"
              >
                {showAllEmptyLegs
                  ? 'Show Fewer Empty-Leg Routes'
                  : `View All ${EMPTY_LEGS.length} Empty-Leg Routes`}
              </button>
            </div>
          )}
        </Container>
      </section>

      {/* =================================================================== */}
      {/* 4. EMPTY LEGS — WARM TAUPE DEAL CARDS WITH CURVED PHOTO MASK        */}
      {/* =================================================================== */}
      <section className="py-14 sm:py-16 bg-slate-50/70">
        <Container>
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 mb-3">
            <h2 className="text-2xl sm:text-4xl font-light text-slate-900 tracking-tight shrink-0">
              Empty Legs
            </h2>
            <div className="hidden sm:block h-px flex-1 bg-slate-300" />
            <div className="flex flex-wrap items-center gap-4 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => setShowAllEmptyLegs((prev) => !prev)}
                className="inline-flex items-center gap-2 text-xs font-semibold text-slate-800 hover:text-[#B72447] cursor-pointer"
              >
                <span>
                  {showAllEmptyLegs ? 'Show Featured 3' : `View All (${EMPTY_LEGS.length})`}
                </span>
                <span className="w-6 h-6 rounded-full bg-[#121212] text-white inline-flex items-center justify-center">
                  {showAllEmptyLegs ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                </span>
              </button>
              <button
                type="button"
                onClick={() => openQuoteModal('Empty-Leg Deal Alerts Subscription')}
                className="inline-flex items-center gap-2 text-xs font-semibold text-slate-800 hover:text-[#B72447] cursor-pointer"
              >
                <span>Request Live Empty-Legs</span>
                <span className="w-6 h-6 rounded-full bg-[#B72447] text-white inline-flex items-center justify-center">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            </div>
          </div>
          <p className="text-sm text-slate-600 mb-8 max-w-3xl">
            Take advantage of significant savings on one-way repositioning flights across India. Indicative schedules &amp; rates shown below — confirm live aircraft availability with our charter desk.
          </p>

          <div className="space-y-5">
            {visibleEmptyLegs.map((deal) => (
              <div
                key={deal.id}
                className="bg-[#E5DFD6] border border-stone-300/60 grid grid-cols-1 lg:grid-cols-12 overflow-hidden shadow-xs"
              >
                {/* Left Aircraft Image with curved right edge matching reference */}
                <div className="lg:col-span-4 relative min-h-[200px] lg:min-h-[190px] bg-slate-900 lg:rounded-r-full overflow-hidden">
                  <Image
                    src={deal.image}
                    alt={deal.aircraft}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Middle Route & Aircraft Spec */}
                <div className="lg:col-span-5 p-6 flex flex-col justify-between gap-4">
                  <div className="grid grid-cols-11 items-center gap-2">
                    <div className="col-span-5">
                      <div className="font-bold text-slate-900 text-base">{deal.fromCity}</div>
                      <div className="text-[11px] text-slate-600 leading-snug">{deal.fromAirport}</div>
                    </div>
                    <div className="col-span-1 flex justify-center">
                      <ArrowRight className="w-4 h-4 text-slate-800" />
                    </div>
                    <div className="col-span-5">
                      <div className="font-bold text-slate-900 text-base">{deal.toCity}</div>
                      <div className="text-[11px] text-slate-600 leading-snug">{deal.toAirport}</div>
                    </div>
                  </div>

                  <div className="border-t border-stone-400/50 pt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div>
                      <span className="text-[#B72447] font-semibold block text-[11px]">Aircraft:</span>
                      <span className="font-semibold text-slate-900">{deal.aircraft}</span>
                      <span className="text-slate-600 block text-[11px]">
                        Seating Capacity: {deal.seats}
                      </span>
                    </div>
                    <div className="text-[11px] font-medium text-slate-700 bg-white/50 px-2.5 py-1">
                      {deal.windowLabel}
                    </div>
                  </div>
                </div>

                {/* Right Pricing & Reserve Now Button */}
                <div className="lg:col-span-3 p-6 lg:border-l border-stone-400/50 flex flex-col justify-center space-y-2 bg-[#DFD8CE]/50">
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-slate-600 font-semibold">
                      Standard Estimate
                    </div>
                    <div className="text-xs text-slate-500 line-through">{deal.wasEstimate}</div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-slate-700 font-semibold">
                      Repositioning
                    </div>
                    <div className="text-base font-extrabold text-slate-950">{deal.nowEstimate}</div>
                    <div className="text-[10px] text-[#B72447] font-medium">
                      Exclusive of GST &amp; handling • Live slot check
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      openQuoteModal(
                        `Reserve Empty-Leg (${deal.fromCity} -> ${deal.toCity})`,
                        `${deal.fromCity} -> ${deal.toCity} (${deal.aircraft})`
                      )
                    }
                    className="w-full bg-[#121212] hover:bg-[#B72447] text-white font-semibold text-xs py-3 transition-colors cursor-pointer mt-1"
                  >
                    Reserve Now
                  </button>
                </div>
              </div>
            ))}
          </div>

          {EMPTY_LEGS.length > 3 && (
            <div className="mt-7 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAllEmptyLegs((prev) => !prev)}
                className="bg-white hover:bg-slate-900 hover:text-white text-slate-900 border border-slate-300 font-semibold text-xs px-7 py-3 rounded-full transition-colors cursor-pointer shadow-xs"
              >
                {showAllEmptyLegs
                  ? 'Show Fewer Empty-Leg Routes'
                  : `View All ${EMPTY_LEGS.length} Empty-Leg Routes`}
              </button>
            </div>
          )}
        </Container>
      </section>

      {/* =================================================================== */}
      {/* 5. MID-PAGE EDITORIAL CTA STRIP                                     */}
      {/* =================================================================== */}
      <section className="py-10 bg-[#F2F2F2] border-y border-slate-200">
        <Container>
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-light text-slate-900">
                Planning for your future charter trip?
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Speak directly with our 24x7 Aviation Desk for multi-city corporate, wedding, or VIP pilgrimage schedules.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => openQuoteModal('Aviation Specialist Callback Request')}
                className="bg-[#121212] hover:bg-[#B72447] text-white text-xs font-semibold px-6 py-3.5 transition-colors cursor-pointer"
              >
                Request a Call back
              </button>
              <a
                href="https://wa.me/917408763401?text=Hello%20Trip%20Customizer%20Aviation%20Desk!%20Please%20assist%20with%20a%20private%20charter%20quote."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white hover:bg-emerald-50 border border-slate-300 text-slate-900 text-xs font-semibold px-6 py-3.5 inline-flex items-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600" />
                <span>Connect on WhatsApp</span>
              </a>
            </div>
          </div>

          {EMPTY_LEGS.length > 3 && (
            <div className="mt-7 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAllEmptyLegs((prev) => !prev)}
                className="bg-white hover:bg-slate-900 hover:text-white text-slate-900 border border-slate-300 font-semibold text-xs px-7 py-3 rounded-full transition-colors cursor-pointer shadow-xs"
              >
                {showAllEmptyLegs
                  ? 'Show Fewer Empty-Leg Routes'
                  : `View All ${EMPTY_LEGS.length} Empty-Leg Routes`}
              </button>
            </div>
          )}
        </Container>
      </section>

      {/* =================================================================== */}
      {/* 6. FLEET SHOWCASE (4 PILLS + EXTERIOR/INTERIOR 2-IMAGE SPLIT)       */}
      {/* =================================================================== */}
      <section id="fleet-showcase" className="py-14 sm:py-16">
        <Container>
          <div className="flex items-center gap-6 mb-3">
            <h2 className="text-2xl sm:text-4xl font-light text-slate-900 tracking-tight shrink-0">
              Fleet
            </h2>
            <div className="h-px flex-1 bg-slate-300" />
          </div>
          <p className="text-sm text-slate-600 mb-6 max-w-3xl">
            Trip Customizer offers a customized fleet experience across inspected light &amp; heavy business jets, short-runway turboprops, VIP helicopters, and group airliners.
          </p>

          {/* 4 Category Pill Switcher matching BookMyJet */}
          <div className="flex flex-wrap items-center gap-3 mb-8">
            {FLEET_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveFleetId(cat.id)}
                className={`px-6 py-2.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  activeFleetId === cat.id
                    ? 'bg-[#121212] text-white shadow-sm'
                    : 'bg-[#F2F2F2] text-slate-800 hover:bg-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* 2-Image Split Showcase matching step_23_shot_3.png */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-10">
            <div className="lg:col-span-6 relative h-[320px] sm:h-[420px] bg-slate-100 overflow-hidden shadow-sm">
              <Image
                src={activeFleet.exteriorImage}
                alt={`${activeFleet.heading} exterior`}
                fill
                className="object-cover"
              />
            </div>

            <div className="lg:col-span-6 space-y-5">
              <div className="relative h-[200px] sm:h-[230px] bg-slate-100 overflow-hidden shadow-sm">
                <Image
                  src={activeFleet.cabinImage}
                  alt={`${activeFleet.heading} interior cabin`}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="space-y-3">
                <h3 className="text-2xl font-light text-slate-900">{activeFleet.heading}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{activeFleet.description}</p>
                <button
                  type="button"
                  onClick={() => openQuoteModal(`${activeFleet.heading} Charter Estimate`)}
                  className="bg-[#121212] hover:bg-[#B72447] text-white text-xs font-semibold px-6 py-3 transition-colors cursor-pointer"
                >
                  Request {activeFleet.heading} Quote
                </button>
              </div>
            </div>
          </div>

          {/* 3-Column Specific Aircraft Model Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {activeFleet.models.map((m) => (
              <div
                key={m.name}
                className="bg-[#E5DFD6]/60 border border-stone-200 p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <h4 className="font-bold text-slate-900 text-base">{m.name}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{m.desc}</p>
                  <div className="grid grid-cols-2 gap-y-2 gap-x-3 pt-3 border-t border-stone-300/70 text-[11px]">
                    <div>
                      <span className="text-slate-500 block">Seats</span>
                      <span className="font-bold text-slate-900">{m.seats}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Cruise Speed</span>
                      <span className="font-bold text-slate-900">{m.speed}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Max Range</span>
                      <span className="font-bold text-slate-900">{m.range}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Crew</span>
                      <span className="font-bold text-slate-900">{m.crew}</span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => openQuoteModal(`Get Estimate: ${m.name}`, m.name)}
                  className="w-full bg-[#121212] hover:bg-[#B72447] text-white text-xs font-semibold py-2.5 transition-colors cursor-pointer"
                >
                  Get Estimate
                </button>
              </div>
            ))}
          </div>

          {EMPTY_LEGS.length > 3 && (
            <div className="mt-7 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAllEmptyLegs((prev) => !prev)}
                className="bg-white hover:bg-slate-900 hover:text-white text-slate-900 border border-slate-300 font-semibold text-xs px-7 py-3 rounded-full transition-colors cursor-pointer shadow-xs"
              >
                {showAllEmptyLegs
                  ? 'Show Fewer Empty-Leg Routes'
                  : `View All ${EMPTY_LEGS.length} Empty-Leg Routes`}
              </button>
            </div>
          )}
        </Container>
      </section>

      {/* =================================================================== */}
      {/* 7. PRIVATE JET & HELICOPTER COST GUIDE + COMPLIANCE + AEO FAQs      */}
      {/* =================================================================== */}
      <section className="py-14 bg-slate-50 border-t border-slate-200">
        <Container className="space-y-12">
          {/* Indicative Hourly Rate Guide Table (High-Intent AEO Snippet Magnet) */}
          <div className="bg-white border border-slate-200 p-6 sm:p-8 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 mb-3">
              <h2 className="text-2xl sm:text-3xl font-light text-slate-900 tracking-tight shrink-0">
                Private Jet &amp; Helicopter Charter Cost in India
              </h2>
              <div className="hidden sm:block h-px flex-1 bg-slate-300" />
            </div>
            <p className="text-xs sm:text-sm text-slate-600 mb-6 max-w-3xl">
              Indicative flying-hour charter benchmarks in India (excludes airport handling, positioning, crew halt &amp; 18% GST). Request an exact all-inclusive quote for your sector.
            </p>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-[#121212] text-white">
                    <th className="py-3 px-4 font-semibold">Aircraft Category</th>
                    <th className="py-3 px-4 font-semibold">Popular Models</th>
                    <th className="py-3 px-4 font-semibold">Indicative Rate / Hr</th>
                    <th className="py-3 px-4 font-semibold">Best Routes &amp; Use Case</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {HOURLY_RATES.map((row) => (
                    <tr key={row.category} className="hover:bg-[#F6F5F3] transition-colors">
                      <td className="py-3 px-4 font-bold text-slate-900">{row.category}</td>
                      <td className="py-3 px-4 text-slate-700">{row.models}</td>
                      <td className="py-3 px-4 font-extrabold text-[#B72447] whitespace-nowrap">{row.hourlyRate}</td>
                      <td className="py-3 px-4 text-slate-600">{row.idealFor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* =============================================================== */}
          {/* WHAT OUR CUSTOMERS ARE SAYING CAROUSEL (BookMyJet Split Style)  */}
          {/* =============================================================== */}
          <div className="bg-white border border-slate-200 p-6 sm:p-10 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 mb-2">
              <h2 className="text-2xl sm:text-4xl font-light text-slate-900 tracking-tight shrink-0">
                What our customers are saying
              </h2>
              <div className="hidden sm:block h-px flex-1 bg-slate-300" />
            </div>
            <p className="text-xs sm:text-sm text-slate-600 mb-8">
              Trusted by travelers who value time, comfort, and reliability.
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left Aviation Visual */}
              <div className="lg:col-span-6 relative h-[250px] sm:h-[320px] bg-slate-100 overflow-hidden">
                <Image
                  src={activeTestimonial.image}
                  alt={activeTestimonial.alt}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Right Quote + Attribution + < PREV | NEXT > */}
              <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
                <blockquote className="text-sm sm:text-base text-slate-800 leading-relaxed font-normal">
                  {activeTestimonial.quote}
                </blockquote>

                <div className="space-y-1">
                  <div className="font-bold text-slate-900 text-sm">{activeTestimonial.author}</div>
                  <div className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#B72447] bg-[#F6F5F3] px-3 py-1">
                    {activeTestimonial.routeTag}
                  </div>
                </div>

                <div className="flex items-center justify-end gap-5 pt-4 border-t border-slate-100 text-xs font-semibold tracking-wider text-slate-700">
                  <button
                    type="button"
                    onClick={() =>
                      setTestimonialIdx((prev) =>
                        prev === 0 ? CHARTER_TESTIMONIALS.length - 1 : prev - 1
                      )
                    }
                    className="inline-flex items-center gap-1 hover:text-[#B72447] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    <span>PREV</span>
                  </button>
                  <span className="text-slate-300">|</span>
                  <button
                    type="button"
                    onClick={() =>
                      setTestimonialIdx((prev) => (prev + 1) % CHARTER_TESTIMONIALS.length)
                    }
                    className="inline-flex items-center gap-1 hover:text-[#B72447] transition-colors cursor-pointer"
                  >
                    <span>NEXT</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* FAQs */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-4 mb-2">
                <h2 className="text-2xl font-light text-slate-900 shrink-0">Frequently Asked Questions</h2>
                <div className="h-px flex-1 bg-slate-300" />
              </div>

              <div className="divide-y divide-slate-200 bg-white border border-slate-200 px-5">
                {CHARTER_FAQS.map((item, idx) => (
                  <details key={item.q} className="group py-4">
                    <summary className="flex items-center justify-between gap-4 cursor-pointer list-none text-sm font-semibold text-slate-900">
                      <span>
                        {idx + 1}. {item.q}
                      </span>
                      <Plus className="w-4 h-4 text-slate-500 group-open:hidden shrink-0" />
                      <Minus className="w-4 h-4 text-[#B72447] hidden group-open:block shrink-0" />
                    </summary>
                    <p className="text-xs text-slate-600 leading-relaxed pt-3">{item.a}</p>
                  </details>
                ))}
              </div>
            </div>

            {/* Contact Us 3-Column Card matching BookMyJet */}
            <div className="lg:col-span-5 bg-white border border-slate-200 p-6 sm:p-7 space-y-5">
              <h2 className="text-2xl font-light text-slate-900">24x7 Priority Aviation Desk</h2>
              <p className="text-xs text-slate-600 leading-relaxed">
                Every charter is coordinated strictly through DGCA-approved NSOP operator partners with full confidentiality and GST compliance.
              </p>

              <div className="space-y-3 text-xs">
                <a
                  href="tel:+917408763401"
                  className="flex items-center justify-between p-3.5 bg-[#F6F5F3] hover:bg-[#ECE8E1] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-[#B72447]" />
                    <div>
                      <span className="font-bold text-slate-900 block">Direct Call Desk</span>
                      <span className="text-slate-600">+91 7408763401</span>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-500" />
                </a>

                <a
                  href="https://wa.me/917408763401?text=Hello%20Trip%20Customizer!%20Need%20Private%20Jet%20or%20Helicopter%20Charter%20details."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 bg-[#F6F5F3] hover:bg-emerald-50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <MessageCircle className="w-4 h-4 text-emerald-600" />
                    <div>
                      <span className="font-bold text-slate-900 block">WhatsApp Concierge</span>
                      <span className="text-slate-600">Instant tail &amp; quote sharing</span>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-500" />
                </a>

                <Link
                  href="/customize-trip"
                  className="flex items-center justify-between p-3.5 bg-[#121212] text-white hover:bg-[#B72447] transition-colors"
                >
                  <span className="font-semibold">Pair With 5★ Hotels &amp; Chauffeur Fleet</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="flex items-center gap-2 text-[11px] text-slate-500 pt-2 border-t border-slate-100">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>DGCA NSOP Partners • NDA Privacy • GST Invoices</span>
              </div>
            </div>
          </div>

          {EMPTY_LEGS.length > 3 && (
            <div className="mt-7 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAllEmptyLegs((prev) => !prev)}
                className="bg-white hover:bg-slate-900 hover:text-white text-slate-900 border border-slate-300 font-semibold text-xs px-7 py-3 rounded-full transition-colors cursor-pointer shadow-xs"
              >
                {showAllEmptyLegs
                  ? 'Show Fewer Empty-Leg Routes'
                  : `View All ${EMPTY_LEGS.length} Empty-Leg Routes`}
              </button>
            </div>
          )}
        </Container>
      </section>

      {/* =================================================================== */}
      {/* 8. ROUTE ESTIMATE / RESERVE MODAL                                   */}
      {/* =================================================================== */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#121212] text-white w-full max-w-md p-7 relative border border-white/15 shadow-2xl">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              aria-label="Close modal"
              className="absolute top-4 right-4 text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-[10px] uppercase tracking-widest text-[#F06285] font-bold block mb-1">
              TC Priority Aviation Desk
            </span>
            <h3 className="text-xl font-normal pb-3 border-b border-white/15 mb-4">{modalSubject}</h3>

            {mSent ? (
              <div className="py-6 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                <p className="text-sm font-semibold">Estimate Request Submitted!</p>
                <p className="text-xs text-slate-300">
                  Our charter specialist will share verified tail options &amp; GST pricing within 30 mins.
                </p>
                <a
                  href={`https://wa.me/917408763401?text=${encodeURIComponent(
                    `Hello! I submitted a request for ${modalSubject} (${mRoute || 'Sector TBD'} on ${mDate || 'Flexible'}). Name: ${mName}, Phone: ${mPhone}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-5 py-3 w-full"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Fast-Track on WhatsApp</span>
                </a>
              </div>
            ) : (
              <form onSubmit={handleModalSubmit} className="space-y-4 text-xs">
                <div className="border-b border-white/25 pb-2">
                  <label className="text-[11px] text-slate-300 block mb-1">Sector / Route *</label>
                  <input
                    required
                    type="text"
                    value={mRoute}
                    onChange={(e) => setMRoute(e.target.value)}
                    placeholder="e.g. Delhi to Mumbai / Kedarnath Heli"
                    className="w-full bg-transparent text-white placeholder:text-slate-500 focus:outline-none"
                  />
                </div>
                <div className="border-b border-white/25 pb-2">
                  <label className="text-[11px] text-slate-300 block mb-1">Preferred Date</label>
                  <input
                    type="date"
                    value={mDate}
                    onChange={(e) => setMDate(e.target.value)}
                    className="w-full bg-transparent text-white [color-scheme:dark] focus:outline-none"
                  />
                </div>
                <div className="border-b border-white/25 pb-2">
                  <label className="text-[11px] text-slate-300 block mb-1">Full Name *</label>
                  <input
                    required
                    type="text"
                    value={mName}
                    onChange={(e) => setMName(e.target.value)}
                    placeholder="Your Name"
                    className="w-full bg-transparent text-white placeholder:text-slate-500 focus:outline-none"
                  />
                </div>
                <div className="border-b border-white/25 pb-2">
                  <label className="text-[11px] text-slate-300 block mb-1">WhatsApp / Phone *</label>
                  <input
                    required
                    type="tel"
                    value={mPhone}
                    onChange={(e) => setMPhone(e.target.value)}
                    placeholder="+91 98XXXXXXXX"
                    className="w-full bg-transparent text-white placeholder:text-slate-500 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#B72447] hover:bg-[#9E1C3B] text-white font-semibold py-3.5 transition-colors cursor-pointer"
                >
                  Get Aircraft Estimate →
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* 9. INITIAL FEATURED EMPTY-LEG WELCOME POPUP (BookMyJet Style)       */}
      {/* =================================================================== */}
      {promoOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setPromoOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Featured Empty-Leg Charter Deals"
            onClick={(e) => e.stopPropagation()}
            className="bg-white text-slate-900 rounded-2xl w-full max-w-[600px] p-5 sm:p-6 pt-9 sm:pt-10 relative shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setPromoOpen(false)}
              aria-label="Close empty-leg showcase"
              className="absolute top-3 right-3.5 text-slate-400 hover:text-slate-800 p-1 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Aircraft Image Carousel */}
            <div className="relative h-[220px] sm:h-[290px] w-full rounded-xl overflow-hidden bg-slate-900 mb-5">
              <Image
                src={activePromo.image}
                alt={activePromo.aircraft}
                fill
                className="object-cover"
              />
              <span className="absolute top-3 left-3 bg-black/65 text-white text-[11px] font-semibold px-2.5 py-1 rounded-full">
                {promoIdx + 1} / {EMPTY_LEGS.length}
              </span>
              <button
                type="button"
                aria-label="Previous empty leg"
                onClick={() =>
                  setPromoIdx((prev) => (prev === 0 ? EMPTY_LEGS.length - 1 : prev - 1))
                }
                className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-10 bg-black/55 hover:bg-black/80 text-white flex items-center justify-center rounded transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next empty leg"
                onClick={() => setPromoIdx((prev) => (prev + 1) % EMPTY_LEGS.length)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-10 bg-black/55 hover:bg-black/80 text-white flex items-center justify-center rounded transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Route Row */}
            <div className="grid grid-cols-11 items-center gap-2 mb-5">
              <div className="col-span-4">
                <div className="font-bold text-slate-900 text-base sm:text-lg leading-tight">
                  {activePromo.fromCity}
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                  {activePromo.fromAirport}
                </div>
              </div>

              <div className="col-span-3 flex items-center justify-center gap-2 text-[#B72447]">
                <span className="h-px flex-1 border-b border-dashed border-slate-300" />
                <Plane className="w-4 h-4 rotate-45 shrink-0" />
                <span className="h-px flex-1 border-b border-dashed border-slate-300" />
              </div>

              <div className="col-span-4 text-right">
                <div className="font-bold text-slate-900 text-base sm:text-lg leading-tight">
                  {activePromo.toCity}
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                  {activePromo.toAirport}
                </div>
              </div>
            </div>

            {/* Bottom Aircraft + Price & Reserve CTA */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="font-bold text-slate-900 text-base sm:text-lg leading-snug">
                  {activePromo.aircraft}
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5">
                  Seats: {activePromo.seats} • {activePromo.windowLabel}
                </div>
              </div>

              <div className="sm:text-right shrink-0 space-y-1.5">
                <div className="font-extrabold text-slate-950 text-base sm:text-lg">
                  {activePromo.nowEstimate}
                </div>
                <div className="text-[10px] text-slate-500">
                  *Indicative excl. GST &amp; handling
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setPromoOpen(false);
                    openQuoteModal(
                      `Reserve Empty-Leg (${activePromo.fromCity} -> ${activePromo.toCity})`,
                      `${activePromo.fromCity} -> ${activePromo.toCity} (${activePromo.aircraft} • ${activePromo.windowLabel})`
                    );
                  }}
                  className="w-full sm:w-auto bg-[#121212] hover:bg-[#B72447] text-white font-semibold text-xs px-8 py-3 transition-colors cursor-pointer"
                >
                  Reserve Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
