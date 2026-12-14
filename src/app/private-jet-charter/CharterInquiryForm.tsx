'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { cloudStore } from '@/lib/cloudStore';
import { CheckCircle2, MessageCircle, Plane, ShieldCheck } from 'lucide-react';

type TripMode = 'One-Way' | 'Round Trip' | 'Multi-City' | 'Helicopter';

export const CharterInquiryForm: React.FC = () => {
  const [tripMode, setTripMode] = useState<TripMode>('One-Way');
  const [fromCity, setFromCity] = useState('');
  const [toCity, setToCity] = useState('');
  const [departureDate, setDepartureDate] = useState('');
  const [passengers, setPassengers] = useState('4');
  const [contactName, setContactName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanFrom = fromCity.trim() || 'Origin TBD';
    const cleanTo = toCity.trim() || 'Destination TBD';
    const paxCount = Math.min(Math.max(Number(passengers) || 1, 1), 180);

    cloudStore.saveLead({
      name: contactName.trim(),
      phone: phone.trim(),
      email: '',
      destination: `Private Charter (${tripMode}): ${cleanFrom} -> ${cleanTo}`,
      budget: 'On Request (Aviation Desk)',
      travelDates: departureDate || 'Flexible',
      travelersCount: paxCount,
      status: 'New',
      source: 'Private Jet Charter RFQ',
    });

    setSubmitted(true);
  };

  const waMessage = encodeURIComponent(
    `Hello Trip Customizer Aviation Desk! I need a ${tripMode} Charter quote:\n` +
      `Route: ${fromCity || 'Origin'} to ${toCity || 'Destination'}\n` +
      `Date: ${departureDate || 'Flexible'} | Pax: ${passengers}\n` +
      `Name: ${contactName || 'Client'}`
  );

  return (
    <Card className="p-6 sm:p-7 bg-white rounded-3xl shadow-2xl border border-slate-200 sticky top-24">
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
        <div>
          <span className="text-[10px] font-black uppercase tracking-widest text-amber-600 block">
            24x7 Priority Aviation Desk
          </span>
          <h2 className="font-black text-slate-900 text-lg mt-0.5">
            Request Charter Quote
          </h2>
        </div>
        <div className="w-10 h-10 rounded-2xl bg-brand-900 text-amber-400 flex items-center justify-center shrink-0">
          <Plane className="w-5 h-5" />
        </div>
      </div>

      {submitted ? (
        <div className="p-6 bg-emerald-50 border border-emerald-200 rounded-2xl text-center space-y-3">
          <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
          <h3 className="font-black text-slate-900 text-base">
            Charter RFQ Logged!
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Our Priority Aviation Specialist is checking aircraft availability &amp; positioning for{' '}
            <strong>
              {fromCity || 'your origin'} → {toCity || 'your destination'}
            </strong>{' '}
            and will respond within 30 minutes.
          </p>
          <div className="pt-2 flex flex-col gap-2">
            <a
              href={`https://wa.me/917408763401?text=${waMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Priority WhatsApp Desk Now</span>
            </a>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="text-xs font-bold text-slate-500 hover:text-slate-800 cursor-pointer"
            >
              Submit Another Sector
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
          {/* Trip Mode Selector */}
          <div>
            <label className="font-bold text-slate-700 block mb-1.5">Charter Type</label>
            <div className="grid grid-cols-4 gap-1.5 bg-slate-100 p-1 rounded-xl">
              {(['One-Way', 'Round Trip', 'Multi-City', 'Helicopter'] as TripMode[]).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setTripMode(mode)}
                  className={`py-1.5 px-1 rounded-lg font-bold text-[11px] transition-all cursor-pointer ${
                    tripMode === mode
                      ? 'bg-brand-900 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          {/* Route */}
          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label htmlFor="charter-from" className="font-bold text-slate-700 block mb-1">
                From (City / Airport) *
              </label>
              <input
                id="charter-from"
                required
                type="text"
                placeholder="e.g. Delhi (DEL)"
                value={fromCity}
                onChange={(e) => setFromCity(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <div>
              <label htmlFor="charter-to" className="font-bold text-slate-700 block mb-1">
                To (City / Helipad) *
              </label>
              <input
                id="charter-to"
                required
                type="text"
                placeholder="e.g. Dubai / Ayodhya"
                value={toCity}
                onChange={(e) => setToCity(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>

          {/* Date & Pax */}
          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label htmlFor="charter-date" className="font-bold text-slate-700 block mb-1">
                Departure Date *
              </label>
              <input
                id="charter-date"
                required
                type="date"
                value={departureDate}
                onChange={(e) => setDepartureDate(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <div>
              <label htmlFor="charter-pax" className="font-bold text-slate-700 block mb-1">
                Passengers (Pax) *
              </label>
              <select
                id="charter-pax"
                value={passengers}
                onChange={(e) => setPassengers(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500"
              >
                <option value="2">1 – 4 Pax (Light / Heli)</option>
                <option value="6">5 – 8 Pax (Mid-Size Jet)</option>
                <option value="12">9 – 16 Pax (Heavy Jet)</option>
                <option value="45">17 – 60+ Pax (Wedding / Group)</option>
              </select>
            </div>
          </div>

          {/* Name & Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div>
              <label htmlFor="charter-name" className="font-bold text-slate-700 block mb-1">
                Full Name *
              </label>
              <input
                id="charter-name"
                required
                type="text"
                placeholder="Your Name / Executive"
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <div>
              <label htmlFor="charter-phone" className="font-bold text-slate-700 block mb-1">
                WhatsApp / Phone *
              </label>
              <input
                id="charter-phone"
                required
                type="tel"
                placeholder="+91 98XXXXXXXX"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>

          <Button type="submit" variant="accent" size="lg" className="w-full font-black py-3 text-slate-950 rounded-xl">
            Get Aircraft Options &amp; Quote in 30 Mins →
          </Button>

          <a
            href={`https://wa.me/917408763401?text=${waMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 border border-emerald-600/30 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold py-2.5 rounded-xl transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-emerald-600" />
            <span>Direct Priority WhatsApp (+91 7408763401)</span>
          </a>

          <p className="text-[11px] text-slate-500 flex items-center gap-1.5 pt-1">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Arranged via DGCA-approved NSOP charter operators • NDA privacy</span>
          </p>
        </form>
      )}
    </Card>
  );
};
