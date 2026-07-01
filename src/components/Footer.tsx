import React, { useState } from 'react';
import { PageType } from '../types';
import { BookOpen, ArrowUp } from 'lucide-react';
import { POPULAR_CATEGORIES, POPULAR_TAGS } from '../data/blogData';

interface FooterProps {
  setPage: (page: PageType, articleId?: string | null, customFilter?: { type: 'category' | 'tag', value: string } | null) => void;
}

export default function Footer({ setPage }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  const handleCategoryClick = (category: string) => {
    setPage('listing', null, { type: 'category', value: category });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTagClick = (tag: string) => {
    setPage('listing', null, { type: 'tag', value: tag });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePageClick = (page: PageType) => {
    setPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="main-footer" className="border-t border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 text-zinc-600 dark:text-zinc-400 py-12 md:py-16 transition-colors duration-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          
          {/* Logo & Info column */}
          <div className="flex flex-col space-y-4">
            <button 
              id="footer-logo-btn"
              onClick={() => handlePageClick('home')}
              className="flex items-center gap-2 font-sans text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-50 self-start hover:opacity-90"
            >
              <BookOpen className="h-5 w-5 text-blue-600 dark:text-blue-500" />
              <span>Knowledge Flow World</span>
            </button>
            <p className="text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
              An independent, professional publishing platform exploring software engineering, TypeScript, design, and business economics. Readability-first, always.
            </p>
          </div>

          {/* Categories column */}
          <div>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-zinc-900 dark:text-zinc-100 mb-4">Categories</h3>
            <ul className="space-y-2 text-sm">
              {POPULAR_CATEGORIES.slice(0, 5).map((cat) => (
                <li key={cat.name}>
                  <button
                    onClick={() => handleCategoryClick(cat.name)}
                    className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-left"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
              <li>
                <button
                  onClick={() => handlePageClick('listing')}
                  className="text-blue-600 dark:text-blue-400 hover:underline text-left font-medium"
                >
                  View All ({POPULAR_CATEGORIES.length}+)
                </button>
              </li>
            </ul>
          </div>

          {/* Links column */}
          <div>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-zinc-900 dark:text-zinc-100 mb-4">Pages</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => handlePageClick('home')} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => handlePageClick('listing')} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  All Articles
                </button>
              </li>
              <li>
                <button onClick={() => handlePageClick('about')} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => handlePageClick('contact')} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  Contact
                </button>
              </li>
              <li>
                <button onClick={() => handlePageClick('privacy')} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button onClick={() => handlePageClick('terms')} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  Terms of Service
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter subscription */}
          <div className="flex flex-col space-y-4">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-zinc-900 dark:text-zinc-100 mb-2">Weekly Newsletter</h3>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Get our curated technical guides, design insights, and economics reviews sent directly to your inbox.
            </p>
            {subscribed ? (
              <div className="rounded bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800 p-3 text-sm text-emerald-800 dark:text-emerald-300">
                Thank you for subscribing!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  placeholder="name@domain.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded border border-gray-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3 py-1.5 text-sm text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
                <button
                  type="submit"
                  className="rounded bg-blue-600 hover:bg-blue-700 text-white px-4 py-1.5 text-sm font-medium transition-colors"
                >
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-gray-200 dark:border-zinc-800 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
          <p>© {new Date().getFullYear()} Knowledge Flow World. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => handlePageClick('privacy')}
              className="hover:text-zinc-600 dark:hover:text-zinc-200"
            >
              Privacy Policy
            </button>
            <button 
              onClick={() => handlePageClick('terms')}
              className="hover:text-zinc-600 dark:hover:text-zinc-200"
            >
              Terms & Conditions
            </button>
            <button
              id="back-to-top-btn"
              onClick={scrollToTop}
              className="flex items-center gap-1 text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
