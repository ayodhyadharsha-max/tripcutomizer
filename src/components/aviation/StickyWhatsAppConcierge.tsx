'use client';

import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';

interface StickyWhatsAppConciergeProps {
  contextLabel?: string;
}

export const StickyWhatsAppConcierge: React.FC<StickyWhatsAppConciergeProps> = ({
  contextLabel = 'Private Jet or Helicopter Charter',
}) => {
  const waHref = `https://wa.me/917408763401?text=${encodeURIComponent(
    `Hello Trip Customizer VIP Aviation Concierge! Please share live tail availability and an instant quote for: ${contextLabel}.`
  )}`;

  return (
    <div className="fixed bottom-[54px] lg:bottom-4 left-0 right-0 lg:left-1/2 lg:-translate-x-1/2 lg:max-w-xl z-40 px-3 pointer-events-none">
      <div className="pointer-events-auto bg-[#121212]/95 backdrop-blur-md text-white border border-white/15 shadow-2xl px-4 py-2.5 flex items-center justify-between gap-3 rounded-full">
        <div className="min-w-0">
          <div className="text-[11px] font-bold text-white truncate">
            VIP Aviation Concierge Online
          </div>
          <div className="text-[10px] text-emerald-400 font-medium truncate">
            &lt; 60s WhatsApp Response • DGCA Vetted
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="tel:+917408763401"
            aria-label="Call Aviation Desk"
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
          >
            <Phone className="w-3.5 h-3.5" />
          </a>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-bold px-4 py-2 rounded-full inline-flex items-center gap-1.5 transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>WhatsApp VIP</span>
          </a>
        </div>
      </div>
    </div>
  );
};
