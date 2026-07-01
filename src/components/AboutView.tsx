import React from 'react';
import { AUTHORS } from '../data/blogData';

export default function AboutView() {
  return (
    <div id="about-view-container" className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 transition-colors duration-200 bg-white dark:bg-zinc-950">
      
      {/* Header */}
      <header className="border-b border-gray-250 dark:border-zinc-800 pb-8 mb-12 text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-mono font-bold uppercase tracking-wider text-blue-600 dark:text-blue-500">About Our Journal</span>
        <h1 className="font-sans text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
          Independent Writing. Deep Tech Analysis.
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 text-sm">
          A platform dedicated to premium, readability-first writing about design, engineering, and digital business systems.
        </p>
      </header>

      {/* Main Narrative */}
      <div className="font-sans text-[18px] leading-[1.8] text-zinc-800 dark:text-zinc-200 space-y-8 max-w-3xl mx-auto">
        
        <p>
          Knowledge Flow World was founded in late 2025 as a direct alternative to the noisy, advertisement-heavy, and clickbait-driven tech publications on the web. We believe that professional writers, designers, and software engineers deserve a clean, spacious reading environment devoid of distractions.
        </p>

        <h2 className="font-sans text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 pt-4">Our Core Philosophy</h2>
        <p>
          We build with constraint. Our pages operate with plenty of breathing room, utilizing stark contrast, strict typographical scales, and optimized layout assets. We avoid the trendy "glassmorphism" visual styles and unnecessary animations to keep our page load times under 300 milliseconds. 
        </p>

        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Readability-First:</strong> We restrict content containers to 800px and apply a generous line height of 1.8 so text is incredibly easy on the eyes.</li>
          <li><strong>Zero Synthetic Noise:</strong> Every single tutorial and analysis is written by human domain experts with years of battle-tested engineering experience.</li>
          <li><strong>Architectural Honesty:</strong> We display only genuine information, avoiding mock diagnostics or simulated data dashboards.</li>
        </ul>

        {/* Editorial Board Grid */}
        <h2 className="font-sans text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 pt-8 border-t border-gray-100 dark:border-zinc-900 mt-12 pb-6">
          Editorial Board & Authors
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-2">
          {Object.values(AUTHORS).map((author) => (
            <div key={author.id} className="border border-gray-200 dark:border-zinc-800 p-5 rounded-lg space-y-3 flex flex-col justify-between bg-zinc-50/20">
              <div className="flex gap-4 items-center">
                <img
                  src={author.avatar}
                  alt={author.name}
                  className="h-12 w-12 rounded-full object-cover border border-gray-200 dark:border-zinc-800"
                />
                <div className="flex flex-col">
                  <span className="font-sans text-base font-bold text-zinc-900 dark:text-zinc-100 leading-tight">
                    {author.name}
                  </span>
                  <span className="text-xs text-zinc-400 font-mono">
                    {author.role}
                  </span>
                </div>
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed font-sans">
                {author.bio}
              </p>
              <div className="flex gap-4 text-xs font-mono pt-1 text-blue-600 dark:text-blue-400">
                {author.twitter && <a href={`https://twitter.com/${author.twitter}`} target="_blank" className="hover:underline">@{author.twitter}</a>}
                {author.github && <a href={`https://github.com/${author.github}`} target="_blank" className="hover:underline">GitHub</a>}
              </div>
            </div>
          ))}
        </div>

      </div>

    </div>
  );
}
