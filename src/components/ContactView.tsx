import React from 'react';
import { Mail, MessageCircle } from 'lucide-react';

export default function ContactView() {
  return (
    <div
      id="contact-view-container"
      className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12 transition-colors duration-200 bg-white dark:bg-zinc-950"
    >
      {/* Header */}
      <header className="border-b border-gray-200 dark:border-zinc-800 pb-8 mb-12 text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-mono font-bold uppercase tracking-wider text-blue-600 dark:text-blue-500">
          Contact Us
        </span>

        <h1 className="font-sans text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
          We'd Love to Hear From You
        </h1>

        <p className="text-zinc-500 dark:text-zinc-400 text-sm">
          Have a question, feedback, business inquiry, or want to report an issue?
          Contact the Prime Learn Space team using the details below.
        </p>
      </header>

      <div className="max-w-xl mx-auto">
        <div className="border border-gray-200 dark:border-zinc-800 rounded-xl p-8 bg-zinc-50 dark:bg-zinc-900 space-y-6">

          <h2 className="text-xl font-bold text-center text-zinc-900 dark:text-zinc-100">
            Contact Information
          </h2>

          <div className="space-y-5">

            <div className="flex items-center gap-4">
              <Mail className="h-5 w-5 text-blue-600" />
              <a
                href="mailto:charlescharlie1671998@gmail.com"
                className="text-zinc-700 dark:text-zinc-300 hover:text-blue-600 break-all"
              >
                charlescharlie1671998@gmail.com
              </a>
            </div>

            <div className="flex items-center gap-4">
              <MessageCircle className="h-5 w-5 text-green-600" />
              <a
                href="https://wa.me/917598825487"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-700 dark:text-zinc-300 hover:text-green-600"
              >
                +91 75988 25487 (WhatsApp)
              </a>
            </div>

          </div>

          <div className="border-t border-gray-200 dark:border-zinc-800 pt-6">
            <p className="text-sm text-center text-zinc-500 dark:text-zinc-400 leading-relaxed">
              We aim to respond to all genuine inquiries within <strong>24–48 hours</strong>.
              For business partnerships, corrections, advertising, or general questions,
              please contact us via email or WhatsApp.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
