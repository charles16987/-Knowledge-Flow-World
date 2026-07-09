import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { POPULAR_CATEGORIES ,POPULAR_TAGS  } from '../data/blogData';

export default function Sidebar() {
  const [searchVal, setSearchVal] = useState('');
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const handleTagClick = (tag: string) => {
  navigate(`/articles?tag=${encodeURIComponent(tag)}`);
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

const selectedTag = searchParams.get('tag');
  const selectedCategory = searchParams.get('category');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchVal.trim()) {
      navigate(`/articles?search=${encodeURIComponent(searchVal.trim())}`);
    } else {
      navigate('/articles');
    }
  };

  const handleCategoryClick = (categoryName: string) => {
    navigate(`/articles?category=${encodeURIComponent(categoryName)}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <aside id="blog-sidebar" className="flex flex-col space-y-10">
      
      {/* Search Widget */}
      <div id="sidebar-search-widget" className="border-b border-gray-200 dark:border-zinc-800 pb-8">
        <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-zinc-900 dark:text-zinc-100 mb-4">Search Articles</h3>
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
            className="absolute right-3 top-2.5 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 cursor-pointer"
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
                className={`flex items-center justify-between py-1.5 text-sm text-left transition-colors cursor-pointer ${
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

      {/* Popular Tags Widget */}
<div
  id="sidebar-tags-widget"
  className="border-b border-gray-200 dark:border-zinc-800 pb-8"
>
  <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-zinc-900 dark:text-zinc-100 mb-4">
    Popular Tags
  </h3>

  <div className="flex flex-wrap gap-2">
    {POPULAR_TAGS.map((tag) => {
      const isSelected = selectedTag === tag;

      return (
        <button
          key={tag}
          onClick={() => handleTagClick(tag)}
          className={`px-3 py-1.5 rounded-full text-xs transition-colors cursor-pointer ${
            isSelected
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-blue-100 hover:text-blue-700 dark:hover:bg-zinc-700'
          }`}
        >
          #{tag}
        </button>
      );
    })}
  </div>
</div>

    </aside>
  );
}
