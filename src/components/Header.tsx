import React, { useState } from 'react';
import { Sun, Moon, Menu, X, BookOpen } from 'lucide-react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { PageType } from '../types';

interface HeaderProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

export default function Header({
  darkMode,
  toggleDarkMode
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const navigationItems: { label: string; page: PageType; path: string }[] = [
    { label: 'Home', page: 'home', path: '/' },
    { label: 'All Articles', page: 'listing', path: '/articles' },
    { label: 'Tools', page: 'tools', path: '/tools' },
    { label: 'About', page: 'about', path: '/about' },
    { label: 'Contact', page: 'contact', path: '/contact' },
  ];

  // Determine current active page based on pathname
  const getActivePage = (): PageType => {
    const path = location.pathname;
    if (path === '/' || path === '') return 'home';
    if (path.startsWith('/articles')) {
      const parts = path.split('/').filter(Boolean);
      if (parts.length === 1) return 'listing';
      return 'details';
    }
    if (path === '/tools') return 'tools';
    if (path === '/about') return 'about';
    if (path === '/contact') return 'contact';
    if (path === '/privacy') return 'privacy';
    if (path === '/terms') return 'terms';
    return '404';
  };

  const currentPage = getActivePage();

  const handleNavClick = (path: string) => {
    setMobileMenuOpen(false);
    navigate(path);
  };

  return (
    <header id="main-header" className="sticky top-0 z-40 w-full border-b border-gray-200 dark:border-gray-800 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-md transition-colors duration-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          
          {/* Logo */}
          <div className="flex items-center">
            <Link 
              id="header-logo-btn"
              to="/" 
              className="flex items-center gap-2 font-sans text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 hover:opacity-90"
            >
              <BookOpen className="h-6 w-6 text-blue-600 dark:text-blue-500" />
              <span>Prime Learn Space</span>
            </Link>
          </div>

          {/* Desktop Nav */}
          <nav id="desktop-nav" className="hidden md:flex items-center space-x-8">
            {navigationItems.map((item) => (
              <Link
                id={`nav-item-${item.page}`}
                key={item.page}
                to={item.path}
                className={`font-sans text-sm font-medium transition-colors hover:text-blue-600 dark:hover:text-blue-400 ${
                  currentPage === item.page
                    ? 'text-blue-600 dark:text-blue-400 font-semibold'
                    : 'text-zinc-600 dark:text-zinc-400'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Theme and Hamburger */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Theme Toggle */}
            <button
              id="theme-toggle-btn"
              onClick={toggleDarkMode}
              className="rounded-full p-2 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900 dark:text-zinc-400 cursor-pointer"
              aria-label="Toggle theme"
            >
              {darkMode ? <Sun className="h-5 w-5 text-amber-400" /> : <Moon className="h-5 w-5 text-zinc-600" />}
            </button>

            {/* Mobile Menu Icon */}
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="rounded-full p-2 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900 dark:text-zinc-400 md:hidden cursor-pointer"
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
                onClick={() => handleNavClick(item.path)}
                className={`flex w-full py-2 font-sans text-base font-medium border-b border-gray-100 dark:border-zinc-900 last:border-0 text-left ${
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
