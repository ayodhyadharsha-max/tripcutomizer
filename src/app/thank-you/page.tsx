import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { CheckCircle2, MessageCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Charter Request Received | Trip Customizer Aviation',
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <main className="min-h-[70vh] bg-slate-50 flex items-center py-16">
      <Container className="max-w-xl">
        <div className="bg-white border border-slate-200 p-8 text-center space-y-4 shadow-sm">
          <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
          <h1 className="text-2xl font-bold text-slate-900">Your Charter Enquiry Is Confirmed</h1>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Our 24x7 Priority Aviation Desk is verifying DGCA-approved tail availability, landing slots, and customized quote sheets for your route.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <a
              href="https://wa.me/917408763401?text=Hello%20Trip%20Customizer%20Aviation%20Desk!%20I%20just%20submitted%20my%20charter%20enquiry."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-6 py-3 inline-flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Connect on WhatsApp</span>
            </a>
            <Link
              href="/private-jet-charter"
              className="bg-[#121212] hover:bg-[#B72447] text-white text-xs font-semibold px-6 py-3"
            >
              Explore Empty Legs &amp; Fleet
            </Link>
          </div>
        </div>
      </Container>
    </main>
  );
}
