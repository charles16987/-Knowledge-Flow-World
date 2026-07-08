import React from 'react';

export default function TermsView() {
  return (
    <div
      id="terms-view-container"
      className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 transition-colors duration-200 bg-white dark:bg-zinc-950"
    >
      {/* Header */}
      <header className="border-b border-gray-200 dark:border-zinc-800 pb-8 mb-12 max-w-3xl mx-auto space-y-2">
        <span className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-400">
          Legal Information
        </span>

        <h1 className="font-sans text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
          Terms of Service
        </h1>

        <p className="text-zinc-500 dark:text-zinc-400 text-sm">
          Last Updated: July 2026
        </p>
      </header>

      {/* Content */}
      <div className="font-sans text-[18px] leading-[1.8] text-zinc-800 dark:text-zinc-200 space-y-8 max-w-[800px] mx-auto">

        <p>
          Welcome to <strong>Prime Learn Space</strong>. By accessing or using this
          website, you agree to comply with these Terms of Service. If you do not
          agree with these terms, please discontinue using our website.
        </p>

        <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
          1. Website Content
        </h2>

        <p>
          Prime Learn Space publishes news, educational articles, guides, reviews,
          opinions, and informational content. While we strive to provide accurate
          and up-to-date information, we do not guarantee that all content is
          complete, error-free, or current at all times.
        </p>

        <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
          2. Intellectual Property
        </h2>

        <p>
          Unless otherwise stated, all articles, images, graphics, logos, and
          website content are the property of Prime Learn Space and are protected
          by applicable copyright and intellectual property laws.
        </p>

        <p>
          You may read and share our content for personal, non-commercial use.
          Republishing or copying substantial portions of our content without
          written permission is prohibited.
        </p>

        <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
          3. User Conduct
        </h2>

        <p>
          While using our website, you agree not to:
        </p>

        <ul className="list-disc pl-6 space-y-2">
          <li>Publish spam or misleading information.</li>
          <li>Attempt to hack, damage, or disrupt our website.</li>
          <li>Violate any applicable laws or regulations.</li>
          <li>Copy or redistribute our content without permission.</li>
        </ul>

        <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
          4. Third-Party Links
        </h2>

        <p>
          Our website may contain links to third-party websites. We are not
          responsible for the content, privacy practices, or services offered by
          those external websites.
        </p>

        <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
          5. Disclaimer
        </h2>

        <p>
          All information provided on Prime Learn Space is for general
          informational purposes only. Readers should verify important information
          independently before making personal, financial, legal, medical, or
          business decisions.
        </p>

        <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
          6. Limitation of Liability
        </h2>

        <p>
          Prime Learn Space shall not be liable for any direct, indirect,
          incidental, or consequential damages arising from the use of this
          website or reliance on its content.
        </p>

        <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
          7. Changes to These Terms
        </h2>

        <p>
          We reserve the right to modify these Terms of Service at any time.
          Updates will be posted on this page with the latest revision date.
        </p>

        <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
          8. Contact Us
        </h2>

        <p>
          If you have any questions regarding these Terms of Service, please
          contact us at:
        </p>

        <div className="border-t border-gray-200 dark:border-zinc-800 pt-6">
          <p className="font-medium">
            Email:
            <a
              href="mailto:charlescharlie1671998@gmail.com"
              className="text-blue-600 hover:underline ml-2"
            >
              charlescharlie1671998@gmail.com
            </a>
          </p>
        </div>

      </div>
    </div>
  );
}
