import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { PageType } from '../types';
import { POPULAR_CATEGORIES } from '../data/blogData';

interface SidebarProps {
  setPage: (page: PageType, articleId?: string | null, customFilter?: { type: 'category' | 'tag', value: string } | null) => void;
  onSearch?: (query: string) => void;
  selectedCategory?: string | null;
  selectedTag?: string | null;
}

export default function Sidebar({ setPage, onSearch, selectedCategory, selectedTag }: SidebarProps) {
  const [searchVal, setSearchVal] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(searchVal);
    } else {
      setPage('listing', null, null);
      // Wait a moment for listing to load, set state or search
      setTimeout(() => {
        const searchInput = document.getElementById('header-search-input') as HTMLInputElement;
        if (searchInput) {
          searchInput.value = searchVal;
          searchInput.dispatchEvent(new Event('change', { bubbles: true }));
        }
      }, 50);
    }
  };

  const handleCategoryClick = (categoryName: string) => {
    setPage('listing', null, { type: 'category', value: categoryName });
  };

  return (
    <aside id="blog-sidebar" className="flex flex-col space-y-10">
      
      {/* Search Widget */}
      <div id="sidebar-search-widget" className="border-b border-gray-200 dark:border-zinc-800 pb-8">
        <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-zinc-900 dark:text-zinc-100 mb-4">Search Journal</h3>
        <form onSubmit={handleSearchSubmit} className="relative">
          <input
            type="text"
            placeholder="Type key terms..."
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
            className="w-full rounded border border-gray-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 pl-3 pr-10 py-2 text-sm text-zinc-900 dark:text-zinc-100 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="absolute right-3 top-2.5 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
          >
            <Search className="h-4 w-4" />
          </button>
        </form>
      </div>

      {/* Categories Widget */}
      <div id="sidebar-categories-widget" className="border-b border-gray-200 dark:border-zinc-800 pb-8">
        <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-zinc-900 dark:text-zinc-100 mb-4">Categories</h3>
        <div className="flex flex-col space-y-2">
          {POPULAR_CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.name;
            return (
              <button
                key={cat.name}
                onClick={() => handleCategoryClick(cat.name)}
                className={`flex items-center justify-between py-1.5 text-sm text-left transition-colors ${
                  isSelected 
                    ? 'text-blue-600 dark:text-blue-400 font-semibold' 
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                }`}
              >
                <span>{cat.name}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full ${cat.color}`}>
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Advertisement Placeholder */}
      <div id="sidebar-ad-widget" className="border border-dashed border-gray-300 dark:border-zinc-800 p-4 rounded text-center">
        <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 block mb-1">Sponsored</span>
        <div className="bg-zinc-100 dark:bg-zinc-900 h-28 flex items-center justify-center rounded">
          <p className="text-xs text-zinc-400 dark:text-zinc-500 px-4">
            Cloud Sandbox Environment<br />
            <span className="text-blue-500 hover:underline cursor-pointer font-semibold text-[11px]">Deploy in 2 seconds →</span>
          </p>
        </div>
      </div>

    </aside>
  );
}
