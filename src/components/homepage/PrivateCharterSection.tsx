import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Container } from '../ui/Container';
import { Plane, ShieldCheck, ArrowRight, MessageCircle } from 'lucide-react';

export const PrivateCharterSection: React.FC = () => {
  return (
    <section className="py-12 bg-white border-b border-slate-100">
      <Container>
        <div className="relative overflow-hidden bg-[#121212] text-white shadow-2xl border border-slate-800 grid grid-cols-1 lg:grid-cols-12">
          {/* Left Visual Aircraft Panel */}
          <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-[340px]">
            <Image
              src="/charters/hero-jet-bw.jpg"
              alt="Trip Customizer Private Jet & VIP Helicopter Charters"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#121212]/90 via-transparent to-black/30 lg:bg-gradient-to-r lg:from-transparent lg:to-[#121212]" />
            <div className="absolute top-4 left-4 bg-[#B72447] text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
              TC Private Aviation
            </div>
          </div>

          {/* Right Editorial Charter Details */}
          <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-center space-y-5">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-amber-300 font-bold">
                <Plane className="w-4 h-4" />
                <span>Private Jets • Helicopters • Empty Legs • Weddings</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-light tracking-tight leading-tight">
                Fly On Your Own Schedule With Custom Air Charters
              </h2>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-2xl">
                Book light jets, heavy executive jets across India, Dubai &amp; Europe, VIP Char Dham &amp;
                Ayodhya helicopters, air rescue flights, and discounted empty-leg deals — coordinated via
                DGCA-approved NSOP operators.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/private-jet-charter"
                className="inline-flex items-center gap-2 bg-[#B72447] hover:bg-[#9E1C3B] text-white font-semibold text-xs px-6 py-3.5 transition-colors"
              >
                <span>Plan Your Charter Trip</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="https://wa.me/917408763401?text=Hello%20Trip%20Customizer%20Aviation%20Desk!%20I%20would%20like%20a%20Private%20Jet%20%2F%20Helicopter%20Charter%20quote."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-xs px-5 py-3.5 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span>WhatsApp Aviation Desk</span>
              </a>
            </div>

            <div className="flex items-center gap-2 text-[11px] text-slate-400 pt-2 border-t border-white/10">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>24x7 Priority Desk • Private FBO Lounge Access • NDA &amp; GST Compliance</span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
