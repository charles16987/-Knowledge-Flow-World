import React from 'react';

export default function TermsView() {
  return (
    <div id="terms-view-container" className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 transition-colors duration-200 bg-white dark:bg-zinc-950">
      
      <header className="border-b border-gray-250 dark:border-zinc-800 pb-8 mb-12 max-w-3xl mx-auto space-y-2">
        <span className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-400">Legal Agreement</span>
        <h1 className="font-sans text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
          Terms of Service
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 text-xs">
          Last revised: June 30, 2026 · 4 min read
        </p>
      </header>

      <div className="font-sans text-[18px] leading-[1.8] text-zinc-800 dark:text-zinc-200 space-y-8 max-w-[800px] mx-auto">
        
        <p>
          Welcome to Knowledge Flow World. These Terms of Service govern your access to and use of our web application. By exploring our digital publications, bookmarking articles, or joining our newsletter databases, you agree to comply with these guidelines.
        </p>

        <h2 className="font-sans text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 pt-4">1. Intellectual Property</h2>
        <p>
          Unless otherwise stated, Knowledge Flow World and its respective writers and researchers own the intellectual property rights for all editorial materials, code blocks, checklists, and visual guides published on this platform.
        </p>
        <p>
          You are permitted to read our articles, print individual pages for self-study, and copy code snippets for integration inside your local application software, provided you do not repurpose our written commentary for commercial publishing websites.
        </p>

        <h2 className="font-sans text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 pt-4">2. Interactive Code Usage Disclaimer</h2>
        <p>
          All advanced generic patterns, compilation tutorials, performance checklists, and mathematical equations are provided "as is" with zero warranty or guarantees of flawless execution.
        </p>
        <p>
          You assume complete responsibility for auditing and verifying any code snippets inside isolated sandboxes or testing pipelines before deploying them into business production. We are not liable for any service crashes, compiler errors, or data loss.
        </p>

        <h2 className="font-sans text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 pt-4">3. Prohibited Reader Behavior</h2>
        <p>
          By interacting with our comments module, you agree to:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Refrain from posting promotional ads, backlinks, or referral spam.</li>
          <li>Refrain from harassment, hate speech, or offensive language.</li>
          <li>Ensure comments relate specifically to the tech topics of the article.</li>
        </ul>

        <h2 className="font-sans text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 pt-4">4. Revisions and Amendments</h2>
        <p>
          We reserve the right to revise these Terms of Service at any time. When modifications are finalized, we will update the "Last revised" timestamp at the top of this document.
        </p>

        <div className="border-t border-gray-150 dark:border-zinc-800 pt-6 mt-12 text-xs text-zinc-400">
          Should you have any legal questions regarding our terms, please direct them to <span className="text-blue-600 hover:underline">legal@insightjournal.com</span>.
        </div>

      </div>

    </div>
  );
}
