'use client';

import React, { useEffect } from 'react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    const msg = error?.message || '';
    if (
      msg.includes('Loading chunk') ||
      msg.includes('ChunkLoadError') ||
      msg.includes('Failed to fetch dynamically imported module') ||
      msg.includes('Importing a module script failed')
    ) {
      try {
        const lastReload = Number(sessionStorage.getItem('global_chunk_reload_at') || '0');
        if (Date.now() - lastReload > 10000) {
          sessionStorage.setItem('global_chunk_reload_at', String(Date.now()));
          const url = new URL(window.location.href);
          url.searchParams.set('_r', String(Date.now()));
          window.location.replace(url.toString());
        }
      } catch {
        window.location.reload();
      }
    }
  }, [error]);

  return (
    <html>
      <body className="min-h-screen bg-slate-50 flex items-center justify-center p-4 text-center">
        <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 max-w-md w-full">
          <h1 className="text-3xl font-black text-rose-600 mb-2">Application Updated</h1>
          <p className="text-xs text-slate-500 mb-6">
            A new version of the app was deployed. Click below to refresh.
          </p>
          <button
            type="button"
            onClick={() => {
              const url = new URL(window.location.href);
              url.searchParams.set('_r', String(Date.now()));
              window.location.replace(url.toString());
            }}
            className="bg-brand-600 text-white font-bold text-xs px-6 py-3 rounded-full shadow-md cursor-pointer"
          >
            Refresh Application
          </button>
        </div>
      </body>
    </html>
  );
}
