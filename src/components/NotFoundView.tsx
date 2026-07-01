import React from 'react';
import { PageType } from '../types';
import { AlertCircle, ArrowRight, Home } from 'lucide-react';

interface NotFoundProps {
  setPage: (page: PageType) => void;
}

export default function NotFoundView({ setPage }: NotFoundProps) {
  return (
    <div id="not-found-view-container" className="mx-auto max-w-xl px-4 py-24 text-center space-y-6 transition-colors duration-200 bg-white dark:bg-zinc-950">
      
      <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-red-50 text-red-600 dark:bg-red-950/20 dark:text-red-400">
        <AlertCircle className="h-8 w-8" />
      </div>

      <div className="space-y-2">
        <h1 className="font-sans text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
          Page Not Found
        </h1>
        <p className="font-mono text-xs text-zinc-400">
          Error Code: 404_PAGE_MISSING
        </p>
      </div>

      <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed font-sans max-w-md mx-auto">
        The publication or layout view you are searching for does not exist, has been archived under an editorial revision, or the path parameter was typed incorrectly.
      </p>

      <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center items-center">
        <button
          onClick={() => setPage('home')}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded bg-zinc-900 hover:bg-zinc-800 dark:bg-blue-600 dark:hover:bg-blue-700 text-white font-semibold text-xs px-5 py-2.5 transition-colors"
        >
          <Home className="h-4 w-4" />
          <span>Return Home</span>
        </button>
        <button
          onClick={() => setPage('listing')}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded border border-gray-300 dark:border-zinc-700 px-5 py-2.5 text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-900"
        >
          <span>Browse Directory</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

    </div>
  );
}
