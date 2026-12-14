import React from 'react';
import Link from 'next/link';
import { Container } from '../ui/Container';
import { Plane, Sparkles, ShieldCheck, ArrowRight, MessageCircle } from 'lucide-react';

export const PrivateCharterSection: React.FC = () => {
  return (
    <section className="py-12 bg-slate-50">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#071538] via-[#0a215b] to-slate-950 text-white p-7 sm:p-10 shadow-2xl border border-amber-400/25">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center space-x-2 bg-amber-400/15 border border-amber-400/40 text-amber-300 font-black text-[11px] uppercase tracking-widest px-3.5 py-1 rounded-full">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>New • TC Private Aviation Desk</span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
                Private Jets, VIP Helicopters &amp; Wedding Air Charters
              </h2>

              <p className="text-slate-300 text-xs sm:text-sm max-w-2xl leading-relaxed">
                Charter light or heavy business jets across India, Dubai, Europe &amp; the Maldives, or book VIP
                helicopters for Char Dham &amp; Ayodhya — arranged via DGCA-approved NSOP operators with private FBO
                terminal access and 30-minute quote turnaround.
              </p>

              <div className="flex flex-wrap gap-2.5 text-[11px] font-bold text-slate-200 pt-1">
                <span className="bg-white/10 border border-white/15 px-3 py-1.5 rounded-xl">
                  ✈️ Light &amp; Heavy Jets (4–16 Pax)
                </span>
                <span className="bg-white/10 border border-white/15 px-3 py-1.5 rounded-xl">
                  🚁 Char Dham &amp; Ayodhya Helicopters
                </span>
                <span className="bg-white/10 border border-white/15 px-3 py-1.5 rounded-xl">
                  💺 Empty-Leg &amp; Wedding Group Charters
                </span>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3 bg-white/5 border border-white/15 rounded-2xl p-5">
              <div className="flex items-center gap-2 text-xs font-extrabold text-amber-300">
                <Plane className="w-4 h-4" />
                <span>24x7 Priority Charter Desk</span>
              </div>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                Get aircraft tail options, flight time &amp; itemized quote in 30 minutes.
              </p>
              <Link
                href="/private-jet-charter"
                className="w-full inline-flex items-center justify-center gap-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs px-5 py-3 rounded-xl transition-colors shadow-lg"
              >
                <span>Request Charter Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="https://wa.me/917408763401?text=Hello%20Trip%20Customizer%20Aviation%20Desk!%20I%20would%20like%20a%20Private%20Jet%20%2F%20Helicopter%20Charter%20quote."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600/90 hover:bg-emerald-500 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Aviation Desk</span>
              </a>
              <span className="text-[10px] text-slate-400 flex items-center gap-1 justify-center">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>DGCA NSOP Partners • Strict Confidentiality</span>
              </span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
