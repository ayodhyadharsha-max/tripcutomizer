import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import Script from 'next/script';
import './globals.css';
import { Header } from '@/components/navigation/Header';
import { Footer } from '@/components/navigation/Footer';
import { ClientProviders } from '@/components/providers/ClientProviders';
import { MakeMyTripBottomNav } from '@/components/navigation/MakeMyTripBottomNav';

const GlobalInquiryFloatingWidget = dynamic(
  () => import('@/components/navigation/GlobalInquiryFloatingWidget').then((mod) => mod.GlobalInquiryFloatingWidget),
  { ssr: false }
);

export const metadata: Metadata = {
  metadataBase: new URL('https://www.tripcustomizer.com'),
  title: {
    default: 'Trip Customizer™ | Book Customized Holiday Packages, Flights & Hotels',
    template: '%s',
  },
  description:
    'Book customized international & domestic tour packages across 90+ countries & all India states (3,700+ itineraries). 4-Star hotels, flights, visa assistance, 5% GST invoice & 24x7 support.',
  keywords: [
    'Trip Customizer',
    'trip customizer',
    'tripcustomizer',
    'customized tour packages',
    'holiday packages india',
    'international tour packages',
    // Trending Winter 2026/2027 Peak Searches
    'winter tour packages india 2026',
    'kashmir winter snow tour packages',
    'gulmarg gondola ticket booking kashmir package',
    'auli skiing tour package ropeway resort',
    'rann utsav kutch tent city packages 2026-27',
    'christmas new year travel packages 2027',
    'thailand visa free 60 days holiday package',
    'dubai shopping festival dsf 2026 tour packages',
    'ayodhya ram mandir vip darshan packages aarti booking',
    'varanasi ganga aarti dev deepawali tour package',
    // 1. Trending International Honeymoon Packages
    'Maldives honeymoon packages',
    'Bali honeymoon packages',
    'Mauritius honeymoon packages',
    'Greece honeymoon packages',
    'Switzerland honeymoon packages',
    'Paris honeymoon packages',
    'Thailand honeymoon packages',
    'Seychelles honeymoon packages',
    // 2. Trending Destinations in India
    'Kerala tour packages',
    'Kashmir tour packages',
    'Goa tour packages',
    'Himachal tour packages',
    'Ladakh tour packages',
    'Andaman tour packages',
    'Rajasthan tour packages',
    'North East tour packages',
    'Sikkim Darjeeling packages',
    'Uttarakhand tour packages',
    'Auli skiing tour packages',
    'Auli winter packages',
    'Coorg Ooty packages',
    'Manali tour packages',
    // 3. Trending India Honeymoon Packages
    'Kerala honeymoon packages',
    'Kashmir honeymoon packages',
    'Manali honeymoon packages',
    'Goa honeymoon packages',
    'Coorg honeymoon packages',
    'Udaipur honeymoon packages',
    'Andaman honeymoon packages',
    // 4. Most Popular Spiritual Tour Packages
    'spiritual journey in india kailash mansarovar yatra package',
    'dwarka somnath tour package',
    'mathura vrindavan tour package',
    'Amarnath Tour Packages',
    'Amritsar Tour Packages',
    'Ayodhya Tour Packages',
    'Badrinath Tour Packages',
    'Bhubaneswar Tour Packages',
    'Bodhgaya Tour Packages',
    'Char Dham Tour Packages',
    'Dharamsala Tour Packages',
    'Do Dham Tour Packages',
    'Dwarka Tour Packages',
    'Guptkashi Tour Packages',
    'Haridwar Tour Packages',
    'Kanchipuram Tour Packages',
    'Kedarnath Tour Packages',
    'Khajuraho Tour Packages',
    'Konark Tour Packages',
    'Kumbakonam Tour Packages',
    'Kumbh Mela Tour Packages',
    'Madurai Tour Packages',
    'Maheshwar Tour Packages',
    'Mandu Tour Packages',
    'Ajmer Tour Packages',
    'Mathura Tour Packages',
    'omkareshwar Tour Packages',
    'Prayagraj Tour Packages',
    'Puri Tour Packages',
    'Pushkar Tour Packages',
    'Rameshwaram Tour Packages',
    'Rishikesh Tour Packages',
    'Sabrimala Tour Packages',
    'Shirdi Tour Packages',
    'Somnath Tour Packages',
    'Spiritual Tour Packages',
    'Tawang Tour Packages',
    'Tirupati Tour Packages',
    'Ujjain Tour Packages',
    'Vaishno Devi Tour Packages',
    'Varanasi Tour Packages',
    'Velankanni Tour Packages',
    // 5. Trending International Tour Packages
    'Turkey tour packages',
    'Singapore tour packages',
    'Malaysia tour packages',
    'Bali tour packages',
    'Dubai tour packages',
    'Mauritius tour packages',
    'Maldives tour packages',
    'Vietnam tour packages',
    'Cambodia tour packages',
    'Seychelles tour packages',
    'Australia tour packages',
    'Europe tour packages',
    'South Africa tour packages',
    'Egypt tour packages',
    'Spain tour packages',
    'USA tour packages',
    'Japan tour packages',
    'Thailand tour packages',
    'Thailand visa free tour packages',
    'Thailand 60 days visa exemption',
    'Azerbaijan tour packages',
    'Baku tour packages',
    'Georgia tour packages',
    'Kazakhstan tour packages',
    'New Zealand tour packages',
    'Canada tour packages',
    'Antarctica cruise expedition',
    'Russia Moscow tour packages',
    'Brazil Peru South America tours',
    'Croatia Balkans tour packages',
    'Morocco Sahara tour packages',
    'Poland Eastern Europe packages',
    // 6. Trending Travel Themes
    'Luxury Cruise packages',
    'Escorted Group Tours',
    'Adventure & Trekking',
    'Beach Escapes',
    'Wildlife Safari packages',
    'Heritage & Cultural tours',
    'Self-Drive Holidays',
    'Winter Snow Tours',
    // 7. Most Popular India Tourism
    'Gods Own Country Kerala',
    'Paradise on Earth Kashmir',
    'Golden Triangle India',
    'Royal Rajasthan Heritage',
    'Spiritual Varanasi Ghats',
    'Lakes & Palaces Udaipur',
    'Snow Slopes Gulmarg',
    // 8. Most Popular International Tourism
    'Europe Tourism',
    'Thailand Tourism',
    'Dubai Tourism',
    'Singapore Tourism',
    'Bali Tourism',
    'Maldives Tourism',
    'Vietnam Tourism',
    'Australia Tourism',
    // 9. Trending International Flights Routes
    'Delhi to Dubai Flights',
    'Mumbai to Singapore Flights',
    'Bengaluru to London Flights',
    'Delhi to Bangkok Flights',
    'Mumbai to Abu Dhabi Flights',
    'Kolkata to Dubai Flights',
    // 10. Trending Domestic Flights Routes
    'Delhi to Mumbai Flights',
    'Bengaluru to Delhi Flights',
    'Mumbai to Goa Flights',
    'Delhi to Srinagar Flights',
    'Kolkata to Bengaluru Flights',
    'Chennai to Delhi Flights',
  ],
  authors: [{ name: 'Trip Customizer Senior Travel Desk' }],
  creator: 'Trip Customizer',
  publisher: 'Trip Customizer',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    shortcut: ['/favicon.ico'],
    apple: [
      { url: '/apple-icon.png', sizes: '192x192', type: 'image/png' },
    ],
  },
  openGraph: {
    title: 'Trip Customizer™ — Tailor-Made Holidays, Flights & 4-Star Hotels',
    description:
      'Book customized international & domestic holiday packages across 90+ countries with flights, 4-star hotels, visas & 24x7 expert travel assistance.',
    url: 'https://www.tripcustomizer.com',
    siteName: 'Trip Customizer',
    images: [
      {
        url: 'https://www.tripcustomizer.com/destinations/hero-holidays.jpg',
        width: 1200,
        height: 630,
        alt: 'Trip Customizer Global Holiday Packages',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Trip Customizer™ — Tailor-Made Holidays, Flights & 4-Star Hotels',
    description:
      'Book customized international & domestic holiday packages across 90+ countries with flights, 4-star hotels, visas & 24x7 expert travel assistance.',
    images: ['https://www.tripcustomizer.com/destinations/hero-holidays.jpg'],
  },
  manifest: '/manifest.json',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
    ? {
        verification: {
          ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
            ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
            : {}),
          ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
            ? { other: { 'msvalidate.01': process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } }
            : {}),
        },
      }
    : {}),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Sitewide Global Entities only (page-specific FAQ, Breadcrumb & Product schemas live in their respective pages to prevent duplicate/conflicting markup)
  const jsonLdSchemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': 'https://www.tripcustomizer.com/#organization',
      name: 'Trip Customizer',
      legalName: 'Trip Customizer Private Limited',
      url: 'https://www.tripcustomizer.com',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.tripcustomizer.com/logo-square.png',
      },
      slogan: 'Handcrafted Holidays, Guaranteed Stays, 24x7 Support',
      knowsAbout: [
        'Customized Tour Packages',
        'International Holiday Packages',
        'Private Jet & Helicopter Charters',
        'Spiritual Pilgrimage Yatras',
        'Honeymoon Packages',
        '4-Star & 5-Star Hotels',
        'Flight Bookings',
        'Tourist Visa Assistance',
      ],
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Ram Path, Near Ram Janmabhoomi Complex',
        addressLocality: 'Ayodhya',
        addressRegion: 'Uttar Pradesh',
        postalCode: '224123',
        addressCountry: 'IN',
      },
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+91-7408763401',
        contactType: 'customer service',
        areaServed: ['IN', 'US', 'AE', 'GB', 'CA', 'AU', 'SG', 'NZ', 'EU'],
        availableLanguage: ['English', 'Hindi'],
      },
      email: 'help@tripcustomizer.com',
      sameAs: [
        'https://www.facebook.com/tripcustomizer',
        'https://www.instagram.com/tripcustomizer',
        'https://www.linkedin.com/company/trip-customizer',
        'https://twitter.com/tripcustomizer',
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': 'https://www.tripcustomizer.com/#website',
      name: 'Trip Customizer',
      alternateName: ['TripCustomizer', 'Trip Customizer India', 'TripCustomizer.com', 'ट्रिप कस्टमाइज़र'],
      url: 'https://www.tripcustomizer.com',
      publisher: {
        '@id': 'https://www.tripcustomizer.com/#organization',
      },
      inLanguage: 'en-IN',
      potentialAction: {
        '@type': 'SearchAction',
        target: {
          '@type': 'EntryPoint',
          urlTemplate: 'https://www.tripcustomizer.com/holidays?q={search_term_string}',
        },
        'query-input': 'required name=search_term_string',
      },
    },
  ];

  return (
    <html lang="en">
      <head>
        <meta name="theme-color" content="#ffffff" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png" />
        <link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png" />
        <link rel="icon" type="image/png" sizes="512x512" href="/icon-512.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-icon.png" />
        <link rel="shortcut icon" href="/favicon.ico" />
        {/* Preconnect for Instant Photo Delivery */}
        <link rel="preconnect" href="https://images.unsplash.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        {/* Geo-Targeting & Local Discovery Meta Tags for Google, Bing & AI Engines */}
        <meta name="geo.region" content="IN-UP" />
        <meta name="geo.placename" content="Ayodhya" />
        <meta name="geo.position" content="26.7922;82.1998" />
        <meta name="ICBM" content="26.7922, 82.1998" />
        <meta name="format-detection" content="telephone=yes" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdSchemas) }}
        />
        {/* PWA Service Worker Registration & Cache Management (Non-blocking) */}
        <Script
          id="pwa-service-worker-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              if (typeof window !== 'undefined') {
                if ('caches' in window && !localStorage.getItem('tc_cache_clean_v10')) {
                  caches.keys().then(function(names) {
                    for (var name of names) {
                      caches.delete(name);
                    }
                  });
                  localStorage.setItem('tc_cache_clean_v10', '1');
                }
                if ('serviceWorker' in navigator) {
                  window.addEventListener('load', function() {
                    navigator.serviceWorker.register('/sw.js').then(
                      function(reg) {
                        reg.update();
                      },
                      function(err) {}
                    );
                  });
                }
              }
            `,
          }}
        />
        {/* Google Analytics 4 (GA4) */}
        <Script
          strategy="lazyOnload"
          src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID || 'G-J3CHVB5ZZL'}`}
        />
        <Script
          id="google-analytics-init"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID || 'G-J3CHVB5ZZL'}', {
                page_path: window.location.pathname,
              });
            `,
          }}
        />
        {/* Meta Pixel (Facebook & Instagram Ads) */}
        {process.env.NEXT_PUBLIC_META_PIXEL_ID && (
          <Script
            id="meta-pixel-init"
            strategy="lazyOnload"
            dangerouslySetInnerHTML={{
              __html: `
                !function(f,b,e,v,n,t,s)
                {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
                n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                n.queue=[];t=b.createElement(e);t.async=!0;
                t.src=v;s=b.getElementsByTagName(e)[0];
                s.parentNode.insertBefore(t,s)}(window, document,'script',
                'https://connect.facebook.net/en_US/fbevents.js');
                fbq('init', '${process.env.NEXT_PUBLIC_META_PIXEL_ID}');
                fbq('track', 'PageView');
              `,
            }}
          />
        )}
      </head>
      <body className="flex flex-col min-h-screen bg-white text-slate-900 font-sans antialiased">
        {/* WCAG 2.1 Accessibility Skip Link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-brand-600 focus:text-white focus:font-bold focus:rounded-lg focus:shadow-xl"
        >
          Skip to main content
        </a>
        <ClientProviders>
          <Header />
          <main id="main-content" className="flex-1 focus:outline-none pb-14 lg:pb-0" tabIndex={-1}>
            {children}
          </main>
          <Footer />
          <MakeMyTripBottomNav />
          <GlobalInquiryFloatingWidget />
        </ClientProviders>
      </body>
    </html>
  );
}
