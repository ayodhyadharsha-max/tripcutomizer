'use client';

import React, { useState } from 'react';
import { AIRPORTS } from '@/app/private-jet-charter/charterData';
import { cloudStore } from '@/lib/cloudStore';
import { Plane, Calendar, Users, CheckCircle2, MessageCircle, ShieldCheck } from 'lucide-react';

interface CharterQuoteFormProps {
  defaultOrigin?: string;
  defaultDestination?: string;
  contextLabel?: string;
  compact?: boolean;
}

export const CharterQuoteForm: React.FC<CharterQuoteFormProps> = ({
  defaultOrigin = '',
  defaultDestination = '',
  contextLabel = 'Private Charter',
  compact = false,
}) => {
  const [step, setStep] = useState<1 | 2>(1);
  const [origin, setOrigin] = useState(defaultOrigin);
  const [destination, setDestination] = useState(defaultDestination);
  const [travelDate, setTravelDate] = useState('');
  const [passengers, setPassengers] = useState('6–8 Passengers');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
      return;
    }

    cloudStore.saveLead({
      name: name.trim() || 'Charter Client',
      phone: phone.trim(),
      email: '',
      destination: `${contextLabel}: ${origin || 'TBD'} -> ${destination || 'TBD'}`,
      budget: 'Quote Requested',
      travelDates: travelDate || 'Flexible',
      travelersCount: parseInt(passengers, 10) || 6,
      status: 'New',
      source: `Aviation Funnel (${contextLabel})`,
    });
    setSubmitted(true);
  };

  const waUrl = `https://wa.me/917408763401?text=${encodeURIComponent(
    `Hello Trip Customizer Aviation Desk! Instant Quote Request (${contextLabel}):\n` +
      `Route: ${origin || 'TBD'} -> ${destination || 'TBD'}\n` +
      `Date: ${travelDate || 'Flexible'} | Pax: ${passengers}\n` +
      `Name: ${name || 'VIP Client'} | Phone: ${phone || 'Requested'}`
  )}`;

  return (
    <div className="bg-[#121212] text-white p-6 sm:p-7 border border-white/15 shadow-2xl">
      <div className="flex items-center justify-between border-b border-white/15 pb-3 mb-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#F06285] block">
            24x7 Priority Aviation Desk
          </span>
          <h2 className="text-lg sm:text-xl font-normal tracking-tight">Get Instant Quote</h2>
        </div>
        <span className="text-[10px] bg-white/10 px-2.5 py-1 text-slate-200 font-semibold">
          Step {submitted ? 2 : step} / 2
        </span>
      </div>

      {submitted ? (
        <div className="py-5 text-center space-y-3">
          <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
          <h3 className="text-base font-bold">Tail Options Desk Notified</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Checking DGCA-approved tails for <strong>{origin || 'Origin'}</strong> →{' '}
            <strong>{destination || 'Destination'}</strong>. Expect options in under 30 mins.
          </p>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold py-3 px-4 transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Chat Now on VIP WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setStep(1);
            }}
            className="text-[11px] text-slate-400 hover:text-white underline cursor-pointer"
          >
            Check Another Route
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className={compact ? 'space-y-3' : 'space-y-4'}>
          {step === 1 ? (
            <>
              <div className="border-b border-white/25 pb-2">
                <label className="text-[11px] text-slate-300 block mb-1">Origin City / Airport</label>
                <div className="flex items-center gap-2">
                  <input
                    required
                    list="tc-aviation-airports"
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                    placeholder="e.g. New Delhi (VIDP)"
                    className="w-full bg-transparent text-xs font-medium text-white placeholder:text-slate-500 focus:outline-none"
                  />
                  <Plane className="w-3.5 h-3.5 text-slate-400 rotate-45 shrink-0" />
                </div>
              </div>

              <div className="border-b border-white/25 pb-2">
                <label className="text-[11px] text-slate-300 block mb-1">Destination City / Helipad</label>
                <div className="flex items-center gap-2">
                  <input
                    required
                    list="tc-aviation-airports"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder="e.g. Mumbai (VABB) / Dubai"
                    className="w-full bg-transparent text-xs font-medium text-white placeholder:text-slate-500 focus:outline-none"
                  />
                  <Plane className="w-3.5 h-3.5 text-slate-400 -rotate-45 shrink-0" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="border-b border-white/25 pb-2">
                  <label className="text-[11px] text-slate-300 block mb-1">Departure Date</label>
                  <div className="flex items-center gap-1.5">
                    <input
                      type="date"
                      value={travelDate}
                      onChange={(e) => setTravelDate(e.target.value)}
                      className="w-full bg-transparent text-xs font-medium text-white [color-scheme:dark] focus:outline-none"
                    />
                    <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0 pointer-events-none" />
                  </div>
                </div>

                <div className="border-b border-white/25 pb-2">
                  <label className="text-[11px] text-slate-300 block mb-1">Passengers</label>
                  <div className="flex items-center gap-1.5">
                    <select
                      value={passengers}
                      onChange={(e) => setPassengers(e.target.value)}
                      className="w-full bg-[#121212] text-xs font-medium text-white focus:outline-none"
                    >
                      <option value="1–4 Passengers">1–4 Passengers</option>
                      <option value="6–8 Passengers">6–8 Passengers</option>
                      <option value="9–14 Passengers">9–14 Passengers</option>
                      <option value="50–180 Guests (Airliner)">50–180 Guests (Airliner)</option>
                    </select>
                    <Users className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#B72447] hover:bg-[#9E1C3B] text-white font-semibold text-xs py-3.5 transition-colors cursor-pointer"
              >
                Continue to Instant Quote →
              </button>
            </>
          ) : (
            <>
              <div className="bg-white/5 border border-white/10 p-3 text-[11px] text-slate-300 space-y-1">
                <div className="font-semibold text-white">
                  {origin} → {destination}
                </div>
                <div className="text-slate-400">
                  {passengers} • {travelDate || 'Flexible Dates'}
                </div>
              </div>

              <div className="border-b border-white/25 pb-2">
                <label className="text-[11px] text-slate-300 block mb-1">Your Name *</label>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Passenger / Executive Coordinator Name"
                  className="w-full bg-transparent text-xs font-medium text-white placeholder:text-slate-500 focus:outline-none"
                />
              </div>

              <div className="border-b border-white/25 pb-2">
                <label className="text-[11px] text-slate-300 block mb-1">WhatsApp / Phone *</label>
                <input
                  required
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXXXXXXX"
                  className="w-full bg-transparent text-xs font-medium text-white placeholder:text-slate-500 focus:outline-none"
                />
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-4 bg-white/10 hover:bg-white/20 text-xs font-semibold py-3 cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-[#B72447] hover:bg-[#9E1C3B] text-white font-semibold text-xs py-3 transition-colors cursor-pointer"
                >
                  Send Tail Options &amp; Quote
                </button>
              </div>
            </>
          )}

          <div className="flex items-center gap-2 text-[10px] text-slate-400 pt-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>DGCA NSOP Operators • Passenger, Yatra &amp; Wedding Charters Only</span>
          </div>

          <datalist id="tc-aviation-airports">
            {AIRPORTS.map((ap) => (
              <option key={ap.code} value={`${ap.city} (${ap.code})`} />
            ))}
          </datalist>
        </form>
      )}
    </div>
  );
};
