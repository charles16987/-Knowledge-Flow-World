import React from 'react';

export default function PrivacyView() {
  return (
    <div id="privacy-view-container" className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 transition-colors duration-200 bg-white dark:bg-zinc-950">
      
      <header className="border-b border-gray-250 dark:border-zinc-800 pb-8 mb-12 max-w-3xl mx-auto space-y-2">
        <span className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-400">Legal Agreement</span>
        <h1 className="font-sans text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
          Privacy Policy
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 text-xs">
          Last revised: June 30, 2026 · 5 min read
        </p>
      </header>

      <div className="font-sans text-[18px] leading-[1.8] text-zinc-800 dark:text-zinc-200 space-y-8 max-w-[800px] mx-auto">
        
        <p>
          At Knowledge Flow World, accessible from our dev/prod endpoints, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by Knowledge Flow World and how we use it.
        </p>

        <h2 className="font-sans text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 pt-4">1. Information We Collect</h2>
        <p>
          We operate this application as a client-side reading platform. We do not maintain user registration profiles or require password setups to read articles.
        </p>
        <p>
          If you opt-in to subscribe to our <strong>Digest Brief (Newsletter)</strong>, we collect your professional email address. This email is used solely to dispatch technical briefs and updates; we never share, sell, or license our email distribution databases to external marketing parties.
        </p>

        <h2 className="font-sans text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 pt-4">2. Local Storage Usage</h2>
        <p>
          To deliver a high-quality user experience, we save your <strong>Bookmarks</strong> list and <strong>Dark Mode</strong> theme configuration directly inside your browser's local state storage container (localStorage).
        </p>
        <p>
          These variables are fully client-side and can be wiped immediately at any time by clearing your browser's cache or cookies.
        </p>

        <h2 className="font-sans text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 pt-4">3. Log Files and Web Analytics</h2>
        <p>
          Knowledge Flow World follows a standard procedure of utilizing server log files. These files log visitors when they visit web applications hosted on Cloud Run. The information collected by log files includes internet protocol (IP) addresses, browser type, Internet Service Provider (ISP), date/time stamps, referring/exit pages, and possibly the number of clicks. These are not linked to any information that is personally identifiable.
        </p>

        <h2 className="font-sans text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 pt-4">4. Compliance and Legal Disclosures</h2>
        <p>
          We fully support privacy frameworks, including the California Consumer Privacy Act (CCPA) and the General Data Protection Regulation (GDPR). Since we do not track your identities or store data in remote servers, you maintain complete autonomy over your technical reading history.
        </p>

        <div className="border-t border-gray-150 dark:border-zinc-800 pt-6 mt-12 text-xs text-zinc-400">
          For any clarifications or data removal inquiries, please email our security officer at <span className="text-blue-600 hover:underline">security@insightjournal.com</span>.
        </div>

      </div>

    </div>
  );
}
