import React from 'react';
import { Mail, MapPin, Clock } from 'lucide-react';

export default function ContactView() {
  return (
    <div id="contact-view-container" className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12 transition-colors duration-200 bg-white dark:bg-zinc-950">
      
      {/* Header */}
      <header className="border-b border-gray-250 dark:border-zinc-800 pb-8 mb-12 text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-mono font-bold uppercase tracking-wider text-blue-600 dark:text-blue-500">Contact Us</span>
        <h1 className="font-sans text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
          Get in Touch
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 text-sm">
          Have an editorial tip, feedback, or advertising inquiry? Use the clean secure channels below to reach our staff.
        </p>
      </header>

      <div className="space-y-8 max-w-xl mx-auto">
        
        {/* Main Info Card */}
        <div className="border border-gray-200 dark:border-zinc-800 p-8 rounded-lg space-y-6 bg-zinc-50/10 dark:bg-zinc-900/10">
          <h3 className="font-sans text-xl font-bold text-zinc-900 dark:text-zinc-100 text-center">
            Inquiries Desk
          </h3>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 text-center leading-relaxed">
            We respond to all verified emails and editorial inquiries within one business day. Feel free to reach out directly through our formal communications channels.
          </p>
          
          <div className="space-y-4 pt-4 border-t border-gray-100 dark:border-zinc-900/60 max-w-sm mx-auto">
            <div className="flex items-center gap-3.5 text-sm text-zinc-650 dark:text-zinc-300">
              <Mail className="h-5 w-5 text-blue-600 dark:text-blue-500 flex-shrink-0" />
              <span className="font-mono">desk@insightjournal.com</span>
            </div>
            <div className="flex items-center gap-3.5 text-sm text-zinc-650 dark:text-zinc-300">
              <MapPin className="h-5 w-5 text-blue-600 dark:text-blue-500 flex-shrink-0" />
              <span>Financial District, San Francisco, CA</span>
            </div>
            <div className="flex items-center gap-3.5 text-sm text-zinc-650 dark:text-zinc-300">
              <Clock className="h-5 w-5 text-blue-600 dark:text-blue-500 flex-shrink-0" />
              <span>Mon - Fri, 9:00 AM - 6:00 PM PST</span>
            </div>
          </div>
        </div>

        {/* Press Releases block */}
        <div className="border border-dashed border-gray-300 dark:border-zinc-800 p-6 rounded text-center">
          <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 block mb-1">Press Releases</span>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
            If you are pitching a story, please include draft manuscripts or embargo specifications. Send drafts to <span className="text-blue-600 hover:underline font-semibold font-mono">press@insightjournal.com</span>.
          </p>
        </div>

      </div>

    </div>
  );
}
