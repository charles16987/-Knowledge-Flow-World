import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BookOpen, ArrowUp } from 'lucide-react';
import { POPULAR_CATEGORIES } from '../data/blogData';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const navigate = useNavigate();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  const handleCategoryClick = (category: string) => {
    navigate(`/articles?category=${encodeURIComponent(category)}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="main-footer" className="border-t border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 text-zinc-600 dark:text-zinc-400 py-12 md:py-16 transition-colors duration-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          
          {/* Logo & Info column */}
          <div className="flex flex-col space-y-4">
            <Link 
              id="footer-logo-btn"
              to="/"
              className="flex items-center gap-2 font-sans text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-50 self-start hover:opacity-90"
            >
              <BookOpen className="h-5 w-5 text-blue-600 dark:text-blue-500" />
              <span>Prime Learn Space</span>
            </Link>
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
                    className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-left cursor-pointer"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
              <li>
                <Link
                  to="/articles"
                  className="text-blue-600 dark:text-blue-400 hover:underline text-left font-medium"
                >
                  View All ({POPULAR_CATEGORIES.length}+)
                </Link>
              </li>
            </ul>
          </div>

          {/* Links column */}
          <div>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-zinc-900 dark:text-zinc-100 mb-4">Pages</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/articles" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  All Articles
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-gray-200 dark:border-zinc-800 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
          <p>© {new Date().getFullYear()} Prime Learn Space. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link 
              to="/privacy"
              className="hover:text-zinc-600 dark:hover:text-zinc-200"
            >
              Privacy Policy
            </Link>
            <Link 
              to="/terms"
              className="hover:text-zinc-600 dark:hover:text-zinc-200"
            >
              Terms & Conditions
            </Link>
            <button
              id="back-to-top-btn"
              onClick={scrollToTop}
              className="flex items-center gap-1 text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 cursor-pointer"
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
