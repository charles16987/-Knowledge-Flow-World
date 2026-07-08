import React from 'react';

export default function PrivacyView() {
  return (
    <div
      id="privacy-view-container"
      className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 transition-colors duration-200 bg-white dark:bg-zinc-950"
    >
      {/* Header */}
      <header className="border-b border-gray-200 dark:border-zinc-800 pb-8 mb-12 max-w-3xl mx-auto space-y-2">
        <span className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-400">
          Legal Information
        </span>

        <h1 className="font-sans text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
          Privacy Policy
        </h1>

        <p className="text-zinc-500 dark:text-zinc-400 text-sm">
          Last Updated: July 2026
        </p>
      </header>

      {/* Content */}
      <div className="font-sans text-[18px] leading-[1.8] text-zinc-800 dark:text-zinc-200 space-y-8 max-w-[800px] mx-auto">

        <p>
          Welcome to <strong>Prime Learn Space</strong>. Your privacy is important to us.
          This Privacy Policy explains what information we collect, how we use it,
          and how we protect your data when you visit our website.
        </p>

        <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
          1. Information We Collect
        </h2>

        <p>
          We may collect basic information such as your IP address, browser type,
          device information, pages visited, and time spent on our website.
          If you contact us by email, we collect only the information you
          voluntarily provide.
        </p>

        <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
          2. Cookies
        </h2>

        <p>
          Prime Learn Space uses cookies to improve user experience,
          remember preferences, analyze website traffic, and enhance website
          performance. You can disable cookies through your browser settings.
        </p>

        <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
          3. Google AdSense & Third-Party Advertising
        </h2>

        <p>
          We may display advertisements through Google AdSense and other advertising
          partners. These partners may use cookies to show personalized or
          non-personalized ads based on your browsing activity.
        </p>

        <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
          4. Analytics
        </h2>

        <p>
          We may use analytics services such as Google Analytics to understand how
          visitors interact with our website. These services help us improve content,
          user experience, and website performance.
        </p>

        <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
          5. External Links
        </h2>

        <p>
          Our articles may contain links to third-party websites.
          We are not responsible for the privacy practices or content of those
          external websites.
        </p>

        <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
          6. Children's Privacy
        </h2>

        <p>
          Prime Learn Space does not knowingly collect personal information from
          children under the age of 13. If you believe a child has provided
          personal information, please contact us immediately.
        </p>

        <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
          7. Changes to This Policy
        </h2>

        <p>
          We may update this Privacy Policy from time to time.
          Any changes will be posted on this page with the latest update date.
        </p>

        <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
          8. Contact Us
        </h2>

        <p>
          If you have any questions regarding this Privacy Policy,
          please contact us at:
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
