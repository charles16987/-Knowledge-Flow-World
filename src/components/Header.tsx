import React, { useState } from 'react';
import { Search, Sun, Moon, Menu, X, BookOpen } from 'lucide-react';
import { PageType } from '../types';

interface HeaderProps {
  currentPage: PageType;
  setPage: (page: PageType, articleId?: string | null) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
}

export default function Header({
  currentPage,
  setPage,
  searchQuery,
  setSearchQuery,
  darkMode,
  toggleDarkMode
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showSearchInput, setShowSearchInput] = useState(false);

  const navigationItems: { label: string; page: PageType }[] = [
    { label: 'Home', page: 'home' },
    { label: 'All Articles', page: 'listing' },
    { label: 'About', page: 'about' },
    { label: 'Contact', page: 'contact' },
  ];

  const handleNavClick = (page: PageType) => {
    setPage(page);
    setMobileMenuOpen(false);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    if (currentPage !== 'listing' && e.target.value) {
      setPage('listing');
    }
  };

  return (
    <header id="main-header" className="sticky top-0 z-40 w-full border-b border-gray-200 dark:border-gray-800 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-md transition-colors duration-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          
          {/* Logo */}
          <div className="flex items-center">
            <button 
              id="header-logo-btn"
              onClick={() => handleNavClick('home')} 
              className="flex items-center gap-2 font-sans text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 hover:opacity-90"
            >
              <BookOpen className="h-6 w-6 text-blue-600 dark:text-blue-500" />
              <span>Knowledge Flow World</span>
            </button>
          </div>

          {/* Desktop Nav */}
          <nav id="desktop-nav" className="hidden md:flex items-center space-x-8">
            {navigationItems.map((item) => (
              <button
                id={`nav-item-${item.page}`}
                key={item.page}
                onClick={() => handleNavClick(item.page)}
                className={`font-sans text-sm font-medium transition-colors hover:text-blue-600 dark:hover:text-blue-400 ${
                  currentPage === item.page
                    ? 'text-blue-600 dark:text-blue-400 font-semibold'
                    : 'text-zinc-600 dark:text-zinc-400'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Search, Bookmarks, Theme and Hamburger */}
          <div className="flex items-center gap-4">
            {/* Search Bar - Expandable */}
            <div className="relative flex items-center">
              {showSearchInput || searchQuery ? (
                <input
                  id="header-search-input"
                  type="text"
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={handleSearchChange}
                  className="w-40 sm:w-60 rounded-md border border-gray-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3 py-1.5 text-sm text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  autoFocus
                />
              ) : (
                <button
                  id="open-search-btn"
                  onClick={() => setShowSearchInput(true)}
                  className="rounded-full p-2 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900 dark:text-zinc-400"
                  aria-label="Search"
                >
                  <Search className="h-5 w-5" />
                </button>
              )}
              {(showSearchInput || searchQuery) && (
                <button
                  id="clear-search-btn"
                  onClick={() => {
                    setSearchQuery('');
                    setShowSearchInput(false);
                  }}
                  className="absolute right-2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Theme Toggle */}
            <button
              id="theme-toggle-btn"
              onClick={toggleDarkMode}
              className="rounded-full p-2 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900 dark:text-zinc-400"
              aria-label="Toggle theme"
            >
              {darkMode ? <Sun className="h-5 w-5 text-amber-400" /> : <Moon className="h-5 w-5 text-zinc-600" />}
            </button>

            {/* Mobile Menu Icon */}
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="rounded-full p-2 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900 dark:text-zinc-400 md:hidden"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Menu */}
      {mobileMenuOpen && (
        <div id="mobile-nav-panel" className="border-b border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 pt-2 pb-4 md:hidden animate-fade-in">
          <div className="flex flex-col space-y-3">
            {navigationItems.map((item) => (
              <button
                id={`mobile-nav-item-${item.page}`}
                key={item.page}
                onClick={() => handleNavClick(item.page)}
                className={`flex w-full py-2 font-sans text-base font-medium border-b border-gray-100 dark:border-zinc-900 last:border-0 ${
                  currentPage === item.page
                    ? 'text-blue-600 dark:text-blue-400 font-semibold'
                    : 'text-zinc-600 dark:text-zinc-400'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
