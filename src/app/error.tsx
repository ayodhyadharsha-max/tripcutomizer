'use client';

import React, { useEffect } from 'react';

function isChunkMismatchError(error: Error & { digest?: string }) {
  const msg = error?.message || '';
  return (
    msg.includes('Loading chunk') ||
    msg.includes('ChunkLoadError') ||
    msg.includes('Failed to fetch dynamically imported module') ||
    msg.includes('Importing a module script failed') ||
    error?.name === 'ChunkLoadError'
  );
}

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const isChunkError = isChunkMismatchError(error);

  useEffect(() => {
    if (!isChunkError) return;
    try {
      const lastReload = Number(sessionStorage.getItem('chunk_error_reload_at') || '0');
      if (Date.now() - lastReload > 10000) {
        sessionStorage.setItem('chunk_error_reload_at', String(Date.now()));
        window.location.reload();
      }
    } catch {
      window.location.reload();
    }
  }, [isChunkError]);

  const handleRetry = () => {
    if (isChunkError) {
      window.location.href = window.location.pathname + window.location.search;
    } else {
      reset();
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4 text-center">
      <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 max-w-md w-full">
        <h1 className="text-3xl font-black text-rose-600 mb-2">Something Went Wrong</h1>
        <p className="text-xs text-slate-500 mb-6">
          {isChunkError
            ? 'A new update was deployed! Click Try Again to load the latest version.'
            : error?.message || 'An unexpected error occurred while loading this page.'}
        </p>
        <div className="flex justify-center space-x-3">
          <button
            type="button"
            onClick={handleRetry}
            className="bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs px-5 py-2.5 rounded-full shadow-md transition-all cursor-pointer"
          >
            Try Again
          </button>
          <a
            href="/"
            className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs px-5 py-2.5 rounded-full transition-all"
          >
            Go Home
          </a>
        </div>
      </div>
    </div>
  );
}
