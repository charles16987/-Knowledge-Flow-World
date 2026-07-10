import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation, useSearchParams, useNavigate } from 'react-router-dom';
import { Search, Globe, X } from 'lucide-react';
import { Comment } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import ListingView from './components/ListingView';
import DetailsView from './components/DetailsView';
import AboutView from './components/AboutView';
import ContactView from './components/ContactView';
import PrivacyView from './components/PrivacyView';
import TermsView from './components/TermsView';
import NotFoundView from './components/NotFoundView';
import SEOManager from './components/SEOManager';
import ToolsView from './components/ToolsView';

// Initial pre-loaded mock comments to make the blog feel active immediately
const INITIAL_COMMENTS: Comment[] = [
  {
    id: "comment-1",
    articleId: "ai-agents-software-engineering",
    authorName: "Marcus Vance",
    authorEmail: "mvance@cyber.org",
    content: "The breakdown of multi-agent consensus vs single-agent loops matches my findings exactly. We implemented a secondary audit agent on our code parser and saw error rates drop dramatically.",
    createdAt: "2026-06-20 14:32"
  },
  {
    id: "comment-2",
    articleId: "ai-agents-software-engineering",
    authorName: "Siddharth Mehta",
    authorEmail: "sid@stack.dev",
    content: "Excellent and balanced view. The warning about production container sandbox isolation cannot be overstated! I had an agent wipe my local configs when testing an automated clean script.",
    createdAt: "2026-06-25 09:15"
  },
  {
    id: "comment-3",
    articleId: "typescript-advanced-generic-patterns",
    authorName: "Clara Dubois",
    authorEmail: "clara.dubois@tech.fr",
    content: "That template literal spacing scale tip is brilliant. Saved me from writing dozens of duplicate UI prop interfaces today.",
    createdAt: "2026-06-18 11:45"
  }
];

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  // Search & Translate popup states
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isTranslateOpen, setIsTranslateOpen] = useState(false);

  // Search queries & handlers
  const searchQuery = searchParams.get('search') || '';

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const newParams = new URLSearchParams(searchParams);
    
    if (value) {
      newParams.set('search', value);
    } else {
      newParams.delete('search');
    }

    if (location.pathname !== '/articles') {
      navigate(`/articles?${newParams.toString()}`);
    } else {
      setSearchParams(newParams);
    }
  };

  const handleClearSearch = () => {
    const newParams = new URLSearchParams(searchParams);
    newParams.delete('search');
    setSearchParams(newParams);
  };

  // Escape key listener to close modals
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsSearchOpen(false);
        setIsTranslateOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Dynamic initialization of Google Translate Widget
  useEffect(() => {
    // 1. Define the callback on window object
    (window as any).googleTranslateElementInit = () => {
      new (window as any).google.translate.TranslateElement(
        {
          pageLanguage: 'en',
          autoDisplay: false,
        },
        'google_translate_element'
      );
    };

    // 2. Inject Google Translate script if not present
    const existingScript = document.getElementById('google-translate-script');
    if (!existingScript) {
      const addScript = document.createElement('script');
      addScript.id = 'google-translate-script';
      addScript.src = '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
      document.body.appendChild(addScript);
    } else if ((window as any).google && (window as any).google.translate) {
      // Re-initialize if already loaded but component re-mounted
      try {
        (window as any).googleTranslateElementInit();
      } catch (err) {
        console.error("Error re-initializing Google Translate widget:", err);
      }
    }
  }, []);

  // 1. User interactive lists (Comments started with defaults for SSR)
  const [comments, setComments] = useState<Comment[]>(INITIAL_COMMENTS);

  // 2. Dark mode state (defaults to true for SSR)
  const [darkMode, setDarkMode] = useState<boolean>(true);

  // Load from localStorage on client-side mount
  useEffect(() => {
    try {
      const savedComments = localStorage.getItem('ij_comments');
      if (savedComments) {
        setComments(JSON.parse(savedComments));
      }
    } catch (e) {
      console.error("Failed to read comments from localStorage:", e);
    }

    try {
      const savedDarkMode = localStorage.getItem('ij_dark_mode');
      if (savedDarkMode !== null) {
        setDarkMode(savedDarkMode === 'true');
      }
    } catch (e) {
      console.error("Failed to read dark mode from localStorage:", e);
    }
  }, []);

  // 3. Scroll Reading Progress bar state
  const [scrollPercent, setScrollPercent] = useState(0);

  // Sync comments to storage
  useEffect(() => {
    try {
      localStorage.setItem('ij_comments', JSON.stringify(comments));
    } catch (e) {
      console.error("Failed to write comments to localStorage", e);
    }
  }, [comments]);

  // Sync dark mode class and preference to storage
  useEffect(() => {
    try {
      localStorage.setItem('ij_dark_mode', String(darkMode));
    } catch (e) {
      console.error("Failed to write dark mode to localStorage", e);
    }

    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const isDetailsPage = location.pathname.startsWith('/articles/') && location.pathname !== '/articles' && location.pathname !== '/articles/';

  // Scroll Progress listener for article pages
  useEffect(() => {
    const handleScroll = () => {
      if (!isDetailsPage) {
        setScrollPercent(0);
        return;
      }
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const percentage = (window.scrollY / totalHeight) * 100;
        setScrollPercent(Math.min(percentage, 100));
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isDetailsPage, location.pathname]);

  // Scroll to top on path changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as any });
  }, [location.pathname]);

  const addComment = (newComment: Omit<Comment, 'id' | 'createdAt'>) => {
    const comment: Comment = {
      ...newComment,
      id: `comment-${Date.now()}`,
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };
    setComments((prev) => [comment, ...prev]);
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-zinc-950 dark:bg-zinc-950 dark:text-zinc-50 transition-colors duration-200">
      
      {/* SEO & Schema Manager */}
      <SEOManager />

      {/* Header element */}
      <Header
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
      />

      {/* Reading Progress Bar (Sticky just below the header on detail view) */}
      {isDetailsPage && (
        <div id="reading-progress-bar-container" className="sticky top-16 z-35 w-full h-1 bg-gray-100 dark:bg-zinc-900">
          <div
            className="h-full bg-blue-600 dark:bg-blue-500 transition-all duration-75"
            style={{ width: `${scrollPercent}%` }}
          />
        </div>
      )}

      {/* Main page view content */}
      <main id="main-content-area" className="flex-grow">
        <Routes>
          <Route path="/" element={<HomeView />} />
          <Route path="/articles" element={<ListingView />} />
          <Route path="/articles/:id" element={<DetailsView comments={comments} addComment={addComment} />} />
          <Route path="/tools" element={<ToolsView />} />
          <Route path="/tools/:id" element={<ToolsView />} />
          <Route path="/about" element={<AboutView />} />
          <Route path="/contact" element={<ContactView />} />
          <Route path="/privacy" element={<PrivacyView />} />
          <Route path="/terms" element={<TermsView />} />
          <Route path="*" element={<NotFoundView />} />
        </Routes>
      </main>

      {/* Footer element */}
      <Footer />

      {/* 1. Dedicated Search Popup Modal (OUTSIDE HEADER ELEMENT) */}
      <div
        id="search-popup-modal"
        className={`fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4 bg-zinc-950/70 backdrop-blur-sm transition-all duration-300 ${
          isSearchOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsSearchOpen(false)}
      >
        <div
          className={`w-full max-w-lg bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800 shadow-2xl p-6 space-y-4 transition-all duration-300 transform ${
            isSearchOpen ? 'translate-y-0 scale-100' : '-translate-y-4 scale-95'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-gray-150 dark:border-zinc-800 pb-3">
            <div className="flex items-center gap-2">
              <Search className="h-5 w-5 text-blue-600 dark:text-blue-500" />
              <h3 className="font-sans text-sm font-bold text-zinc-900 dark:text-zinc-50">Search Articles</h3>
            </div>
            <button
              id="close-search-modal-btn"
              onClick={() => setIsSearchOpen(false)}
              className="rounded-full p-1.5 text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Search Field */}
          <div className="space-y-2">
            <div className="relative flex items-center">
              <input
                id="modal-search-input"
                type="text"
                placeholder="Type keywords (e.g., AI, Career, News)..."
                value={searchQuery}
                onChange={handleSearchChange}
                className="w-full rounded-lg border border-gray-300 dark:border-zinc-750 bg-white dark:bg-zinc-950 pl-10 pr-10 py-3 text-sm text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-colors"
                autoFocus={isSearchOpen}
              />
              <Search className="absolute left-3.5 h-4 w-4 text-zinc-400 dark:text-zinc-500" />
              {searchQuery && (
                <button
                  id="modal-clear-search-btn"
                  onClick={handleClearSearch}
                  className="absolute right-3.5 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            {searchQuery && (
              <p className="text-[11px] text-zinc-400 font-mono italic">
                Viewing matching publications in real-time.
              </p>
            )}
          </div>

          <div className="text-[10px] text-zinc-400 font-mono text-center pt-2 border-t border-gray-150 dark:border-zinc-800">
            Press Esc to close search popup
          </div>
        </div>
      </div>

      {/* 2. Dedicated Language Translator Popup Modal (OUTSIDE HEADER ELEMENT) */}
      <div
        id="translate-popup-modal"
        className={`fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4 bg-zinc-950/70 backdrop-blur-sm transition-all duration-300 ${
          isTranslateOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsTranslateOpen(false)}
      >
        <div
          className={`w-full max-w-md bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800 shadow-2xl p-6 space-y-4 transition-all duration-300 transform ${
            isTranslateOpen ? 'translate-y-0 scale-100' : '-translate-y-4 scale-95'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-gray-150 dark:border-zinc-800 pb-3">
            <div className="flex items-center gap-2">
              <Globe className="h-5 w-5 text-blue-600 dark:text-blue-500" />
              <h3 className="font-sans text-sm font-bold text-zinc-900 dark:text-zinc-50">Language Translator</h3>
            </div>
            <button
              id="close-translate-modal-btn"
              onClick={() => setIsTranslateOpen(false)}
              className="rounded-full p-1.5 text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Translation Widget Section */}
          <div className="space-y-3 bg-zinc-50 dark:bg-zinc-955 p-4 rounded-lg border border-gray-150 dark:border-zinc-850">
            <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
              Select your preferred language below to translate the entire website instantly:
            </p>
            
            <div className="pt-2 flex items-center justify-center">
              {/* Persistent translation container */}
              <div id="google_translate_element" className="min-h-8 flex items-center" />
            </div>
          </div>

          {/* Helper footer */}
          <div className="text-[10px] text-zinc-400 font-mono text-center pt-2 border-t border-gray-150 dark:border-zinc-800">
            Powered by Google Translate · English is Default
          </div>
        </div>
      </div>

      {/* Floating Bottom Center Mini Navigation Dock (OUTSIDE HEADER ELEMENT) */}
      <div 
        id="bottom-floating-mini-nav"
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md px-4 py-2 rounded-full border border-gray-200/80 dark:border-zinc-800/80 shadow-2xl flex items-center gap-2.5 transition-all duration-300"
      >
        {/* Search Action */}
        <button
          id="dock-search-btn"
          onClick={() => setIsSearchOpen(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-850 text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-zinc-100 transition-colors text-xs font-sans font-semibold cursor-pointer animate-pulse-subtle"
          title="Search articles..."
        >
          <Search className="h-3.5 w-3.5 text-blue-500" />
          <span>Search</span>
        </button>

        {/* Divider */}
        <span className="h-4 w-px bg-gray-200 dark:bg-zinc-800" />

        {/* Translate Action */}
        <button
          id="dock-translate-btn"
          onClick={() => setIsTranslateOpen(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-850 text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-zinc-100 transition-colors text-xs font-sans font-semibold cursor-pointer"
          title="Translate page..."
        >
          <Globe className="h-3.5 w-3.5 text-emerald-500" />
          <span>Translate</span>
        </button>
      </div>

    </div>
  );
}
