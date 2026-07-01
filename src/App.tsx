import React, { useState, useEffect } from 'react';
import { PageType, Comment } from './types';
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
  // 1. Core routing state
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);

  // 2. Listing filters state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'most_viewed' | 'most_popular' | 'recently_updated' | 'reading_time'>('newest');

  // 3. User interactive lists (Comments stored in localStorage)
  const [comments, setComments] = useState<Comment[]>(() => {
    try {
      const saved = localStorage.getItem('ij_comments');
      return saved ? JSON.parse(saved) : INITIAL_COMMENTS;
    } catch {
      return INITIAL_COMMENTS;
    }
  });

  // 4. Dark mode state
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('ij_dark_mode');
      return saved === 'true';
    } catch {
      return false;
    }
  });

  // 5. Scroll Reading Progress bar state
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

  // Scroll Progress listener for article pages
  useEffect(() => {
    const handleScroll = () => {
      if (currentPage !== 'details') {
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
  }, [currentPage]);

  // Custom Navigation function
  const navigateToPage = (
    page: PageType,
    articleId: string | null = null,
    customFilter: { type: 'category' | 'tag'; value: string } | null = null
  ) => {
    setCurrentPage(page);
    setSelectedArticleId(articleId);

    if (customFilter) {
      if (customFilter.type === 'category') {
        setSelectedCategory(customFilter.value);
        setSelectedTag(null);
      } else if (customFilter.type === 'tag') {
        setSelectedTag(customFilter.value);
        setSelectedCategory(null);
      }
    } else if (page === 'listing') {
      // Keep search but clear specific tag/category pill focus to allow full browse
      setSelectedCategory(null);
      setSelectedTag(null);
    }

    window.scrollTo({ top: 0, behavior: 'instant' as any });
  };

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

  // Render proper View component depending on route state
  const renderView = () => {
    switch (currentPage) {
      case 'home':
        return <HomeView setPage={navigateToPage} />;
      case 'listing':
        return (
          <ListingView
            setPage={navigateToPage}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            selectedTag={selectedTag}
            setSelectedTag={setSelectedTag}
            sortBy={sortBy}
            setSortBy={setSortBy}
          />
        );
      case 'details':
        if (!selectedArticleId) {
          return <NotFoundView setPage={navigateToPage} />;
        }
        return (
          <DetailsView
            articleId={selectedArticleId}
            setPage={navigateToPage}
            comments={comments}
            addComment={addComment}
          />
        );
      case 'about':
        return <AboutView />;
      case 'contact':
        return <ContactView />;
      case 'privacy':
        return <PrivacyView />;
      case 'terms':
        return <TermsView />;

      case '404':
      default:
        return <NotFoundView setPage={navigateToPage} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-zinc-950 dark:bg-zinc-950 dark:text-zinc-50 transition-colors duration-200">
      
      {/* SEO & Schema Manager */}
      <SEOManager
        currentPage={currentPage}
        selectedArticleId={selectedArticleId}
        selectedCategory={selectedCategory}
        selectedTag={selectedTag}
        searchQuery={searchQuery}
      />

      {/* Header element */}
      <Header
        currentPage={currentPage}
        setPage={navigateToPage}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
      />

      {/* Reading Progress Bar (Sticky just below the header on detail view) */}
      {currentPage === 'details' && (
        <div id="reading-progress-bar-container" className="sticky top-16 z-35 w-full h-1 bg-gray-100 dark:bg-zinc-900">
          <div
            className="h-full bg-blue-600 dark:bg-blue-500 transition-all duration-75"
            style={{ width: `${scrollPercent}%` }}
          />
        </div>
      )}

      {/* Main page view content */}
      <main id="main-content-area" className="flex-grow">
        {renderView()}
      </main>

      {/* Footer element */}
      <Footer setPage={navigateToPage} />
    </div>
  );
}
