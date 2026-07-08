import React from 'react';
import { AUTHORS } from '../data/blogData';

export default function AboutView() {
  return (
    <div id="about-view-container" className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 transition-colors duration-200 bg-white dark:bg-zinc-950">

      {/* Header */}
      <header className="border-b border-gray-200 dark:border-zinc-800 pb-8 mb-12 text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-mono font-bold uppercase tracking-wider text-blue-600 dark:text-blue-500">
          About Prime Learn Space
        </span>

        <h1 className="font-sans text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
          Learn. Discover. Stay Informed.
        </h1>

        <p className="text-zinc-500 dark:text-zinc-400 text-sm">
          Trusted global knowledge, news, and educational content for curious readers around the world.
        </p>
      </header>

      {/* Main Content */}
      <div className="font-sans text-[18px] leading-[1.8] text-zinc-800 dark:text-zinc-200 space-y-8 max-w-3xl mx-auto">

        <p>
          <strong>Prime Learn Space</strong> is an independent online knowledge platform dedicated to providing accurate, easy-to-understand, and informative content across a wide range of topics. Our goal is to help readers learn something valuable every day through reliable articles, practical guides, and the latest news from around the world.
        </p>

        <p>
          We publish content covering technology, artificial intelligence, business, finance, education, science, health, lifestyle, government services, automobiles, real estate, sports, entertainment, travel, and many other categories. Whether you're looking for breaking news, in-depth guides, product comparisons, or educational resources, Prime Learn Space is designed to be your trusted source.
        </p>

        <h2 className="font-sans text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 pt-4">
          Our Mission
        </h2>

        <p>
          Our mission is to make knowledge accessible to everyone by publishing high-quality, well-researched, and reader-friendly content. We believe that information should be clear, factual, and useful for people of all backgrounds.
        </p>

        <h2 className="font-sans text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 pt-4">
          What We Cover
        </h2>

        <ul className="list-disc pl-6 space-y-2">
          <li>Latest World News</li>
          <li>Technology & Artificial Intelligence</li>
          <li>Business & Finance</li>
          <li>Education & Career</li>
          <li>Science & Space</li>
          <li>Health & Wellness</li>
          <li>Government Schemes & Public Services</li>
          <li>Real Estate & Construction</li>
          <li>Automobile News</li>
          <li>Travel & Lifestyle</li>
          <li>Sports & Entertainment</li>
          <li>How-to Guides and Tutorials</li>
        </ul>

        <h2 className="font-sans text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 pt-4">
          Our Values
        </h2>

        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Accuracy:</strong> We strive to verify facts using trusted and reliable sources.</li>
          <li><strong>Transparency:</strong> We clearly distinguish news, opinions, and educational content.</li>
          <li><strong>Quality:</strong> Every article is written with clarity and readability in mind.</li>
          <li><strong>Accessibility:</strong> We make complex topics simple and easy to understand.</li>
          <li><strong>Continuous Learning:</strong> We regularly update our content to reflect the latest developments.</li>
        </ul>

        <h2 className="font-sans text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 pt-4">
          Why Choose Prime Learn Space?
        </h2>

        <p>
          Prime Learn Space focuses on delivering informative, trustworthy, and engaging content without unnecessary complexity. Our platform is built for readers who value accurate information, practical learning, and a clean reading experience across desktop and mobile devices.
        </p>

        {/* Editorial Team */}
        <h2 className="font-sans text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 pt-8 border-t border-gray-200 dark:border-zinc-800 mt-12 pb-6">
          Editorial Team
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-2">
          {Object.values(AUTHORS).map((author) => (
            <div
              key={author.id}
              className="border border-gray-200 dark:border-zinc-800 p-5 rounded-lg space-y-3 flex flex-col justify-between bg-zinc-50 dark:bg-zinc-900"
            >
              <div className="flex gap-4 items-center">
                <img
                  src={author.avatar}
                  alt={author.name}
                  className="h-12 w-12 rounded-full object-cover border border-gray-200 dark:border-zinc-800"
                />
                <div>
                  <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">
                    {author.name}
                  </h3>
                  <p className="text-sm text-zinc-500">
                    {author.role}
                  </p>
                </div>
              </div>

              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                {author.bio}
              </p>

              <div className="flex gap-4 text-sm text-blue-600 dark:text-blue-400">
                {author.twitter && (
                  <a href={`https://twitter.com/${author.twitter}`} target="_blank" rel="noopener noreferrer">
                    Twitter
                  </a>
                )}
                {author.github && (
                  <a href={`https://github.com/${author.github}`} target="_blank" rel="noopener noreferrer">
                    GitHub
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>

    </div>
  );
}
