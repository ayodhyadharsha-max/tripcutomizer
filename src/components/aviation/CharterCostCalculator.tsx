'use client';

import React, { useState, useMemo } from 'react';
import { HOURLY_BENCHMARKS } from '@/data/aviationCatalog';
import { CharterQuoteForm } from './CharterQuoteForm';
import { Calculator, Clock, IndianRupee } from 'lucide-react';

const PRESET_SECTORS = [
  { label: 'Delhi ↔ Mumbai (1,150 km)', hours: 2.1, origin: 'New Delhi (VIDP)', dest: 'Mumbai (VABB)' },
  { label: 'Delhi ↔ Goa (1,515 km)', hours: 2.4, origin: 'New Delhi (VIDP)', dest: 'Goa (VOGA)' },
  { label: 'Mumbai ↔ Goa (440 km)', hours: 1.0, origin: 'Mumbai (VABB)', dest: 'Goa (VOGA)' },
  { label: 'Mumbai ↔ Udaipur (630 km)', hours: 1.25, origin: 'Mumbai (VABB)', dest: 'Udaipur (VAUD)' },
  { label: 'Mumbai ↔ Dubai (1,930 km)', hours: 3.25, origin: 'Mumbai (VABB)', dest: 'Dubai (OMDW)' },
  { label: 'Delhi ↔ Dubai (2,200 km)', hours: 3.5, origin: 'New Delhi (VIDP)', dest: 'Dubai (OMDW)' },
  { label: 'India ↔ London (6,750 km)', hours: 8.75, origin: 'New Delhi (VIDP)', dest: 'London (EGLF)' },
  { label: 'Dehradun ↔ Char Dham Yatra Circuit', hours: 5.5, origin: 'Dehradun (VIDN)', dest: 'Char Dham Circuit' },
];

export const CharterCostCalculator: React.FC = () => {
  const [sectorIdx, setSectorIdx] = useState(0);
  const [categoryId, setCategoryId] = useState<string>('midsize-jet');
  const [tripMultiplier, setTripMultiplier] = useState<1 | 2>(1);
  const [customHours, setCustomHours] = useState<number>(PRESET_SECTORS[0].hours);

  const selectedCategory =
    HOURLY_BENCHMARKS.find((b) => b.id === categoryId) || HOURLY_BENCHMARKS[2];

  const handleSectorChange = (idx: number) => {
    setSectorIdx(idx);
    setCustomHours(PRESET_SECTORS[idx].hours);
    if (PRESET_SECTORS[idx].label.includes('Char Dham')) {
      setCategoryId('helicopter');
    } else if (PRESET_SECTORS[idx].label.includes('London')) {
      setCategoryId('heavy-jet');
    }
  };

  const calc = useMemo(() => {
    const totalHours = Number((customHours * tripMultiplier).toFixed(2));
    const minBase = totalHours * selectedCategory.minRateLakhs;
    const maxBase = totalHours * selectedCategory.maxRateLakhs;
    const minWithGst = minBase * 1.18;
    const maxWithGst = maxBase * 1.18;
    return {
      totalHours,
      minBase: minBase.toFixed(1),
      maxBase: maxBase.toFixed(1),
      minWithGst: minWithGst.toFixed(1),
      maxWithGst: maxWithGst.toFixed(1),
    };
  }, [customHours, tripMultiplier, selectedCategory]);

  const activeSector = PRESET_SECTORS[sectorIdx];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-7 bg-white border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
          <div className="w-10 h-10 bg-[#121212] text-white flex items-center justify-center shrink-0">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Interactive India Charter Budget Estimator
            </h2>
            <p className="text-xs text-slate-600">
              Indicative flight-hour calculator + 18% GST based on DGCA sector block times
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-xs font-bold text-slate-800 block mb-2">
              1. Select Popular Route / Yatra Circuit
            </label>
            <select
              value={sectorIdx}
              onChange={(e) => handleSectorChange(Number(e.target.value))}
              className="w-full border border-slate-300 px-3.5 py-2.5 text-sm font-medium bg-white focus:outline-none focus:border-[#B72447]"
            >
              {PRESET_SECTORS.map((s, idx) => (
                <option key={s.label} value={idx}>
                  {s.label} (~{s.hours} hrs one-way)
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-800 block mb-2">
              2. Aircraft / Helicopter Class
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {HOURLY_BENCHMARKS.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setCategoryId(b.id)}
                  className={`text-left p-3 border transition-colors cursor-pointer ${
                    categoryId === b.id
                      ? 'border-[#B72447] bg-[#FDF2F5]'
                      : 'border-slate-200 bg-[#F6F5F3] hover:bg-white'
                  }`}
                >
                  <div className="text-xs font-bold text-slate-900">{b.category}</div>
                  <div className="text-[11px] text-[#B72447] font-semibold mt-0.5">{b.rateLabel}</div>
                  <div className="text-[10px] text-slate-600 mt-0.5">{b.capacity}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-slate-800 block mb-2">
                3. Estimated One-Way Flying Hours
              </label>
              <div className="flex items-center gap-2 border border-slate-300 px-3 py-2">
                <Clock className="w-4 h-4 text-slate-500" />
                <input
                  type="number"
                  min={0.5}
                  max={16}
                  step={0.25}
                  value={customHours}
                  onChange={(e) => setCustomHours(Math.max(0.5, Number(e.target.value) || 1))}
                  className="w-full text-sm font-bold text-slate-900 focus:outline-none"
                />
                <span className="text-xs text-slate-500">hrs</span>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-800 block mb-2">
                4. Trip Direction
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setTripMultiplier(1)}
                  className={`py-2.5 text-xs font-bold border cursor-pointer ${
                    tripMultiplier === 1
                      ? 'bg-[#121212] text-white border-[#121212]'
                      : 'bg-white text-slate-700 border-slate-300'
                  }`}
                >
                  One-Way
                </button>
                <button
                  type="button"
                  onClick={() => setTripMultiplier(2)}
                  className={`py-2.5 text-xs font-bold border cursor-pointer ${
                    tripMultiplier === 2
                      ? 'bg-[#121212] text-white border-[#121212]'
                      : 'bg-white text-slate-700 border-slate-300'
                  }`}
                >
                  Round-Trip
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Indicative Output Card */}
        <div className="bg-[#121212] text-white p-6 space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-300">
            <span>Estimated Block Flying Time ({tripMultiplier === 2 ? 'Round-Trip' : 'One-Way'})</span>
            <span className="font-bold text-white">{calc.totalHours} Hours</span>
          </div>
          <div className="flex items-center justify-between text-xs text-slate-300">
            <span>Indicative Aircraft Base Cost ({selectedCategory.category})</span>
            <span className="font-bold text-white">
              INR {calc.minBase}L – {calc.maxBase}L
            </span>
          </div>
          <div className="border-t border-white/15 pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <div className="text-[11px] uppercase tracking-wider text-amber-300 font-bold">
                Estimated Budget Incl. 18% GST*
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-1 mt-0.5">
                <IndianRupee className="w-5 h-5 text-amber-400" />
                <span>
                  {calc.minWithGst}L – {calc.maxWithGst} Lakh
                </span>
              </div>
            </div>
            <span className="text-[10px] text-slate-400 max-w-xs">
              *Excludes empty ferry positioning (zero if aircraft is locally based), FBO handling &amp; night halts.
            </span>
          </div>
        </div>
      </div>

      <div className="lg:col-span-5">
        <CharterQuoteForm
          defaultOrigin={activeSector.origin}
          defaultDestination={activeSector.dest}
          contextLabel={`Calculator (${selectedCategory.category})`}
        />
      </div>
    </div>
  );
};
