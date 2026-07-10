import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ARTICLES, POPULAR_CATEGORIES } from '../data/blogData';
import { Calendar, Clock, Eye, MessageSquare, ChevronLeft, ChevronRight, SlidersHorizontal } from 'lucide-react';
import Sidebar from './Sidebar';

const ITEMS_PER_PAGE = 4;

export default function ListingView() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [currentPageNum, setCurrentPageNum] = useState(1);

  const searchQuery = searchParams.get('search') || '';
  const selectedCategory = searchParams.get('category') || null;
  const selectedTag = searchParams.get('tag') || null;
  const sortBy = searchParams.get('sort') || 'newest';

  const setSearchQuery = (query: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (query) {
      newParams.set('search', query);
    } else {
      newParams.delete('search');
    }
    setSearchParams(newParams);
  };

  const setSelectedCategory = (category: string | null) => {
    const newParams = new URLSearchParams(searchParams);
    if (category) {
      newParams.set('category', category);
    } else {
      newParams.delete('category');
    }
    setSearchParams(newParams);
  };

  const setSelectedTag = (tag: string | null) => {
    const newParams = new URLSearchParams(searchParams);
    if (tag) {
      newParams.set('tag', tag);
    } else {
      newParams.delete('tag');
    }
    setSearchParams(newParams);
  };

  const setSortBy = (sort: 'newest' | 'oldest' | 'most_viewed' | 'most_popular' | 'recently_updated' | 'reading_time') => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set('sort', sort);
    setSearchParams(newParams);
  };

  // Reset page when filters change
  useEffect(() => {
    setCurrentPageNum(1);
  }, [searchQuery, selectedCategory, selectedTag, sortBy]);

  // Compute filtered & sorted articles
  const processedArticles = useMemo(() => {
    let result = [...ARTICLES];

    // 1. Filter by Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.excerpt.toLowerCase().includes(q) ||
          a.category.toLowerCase().includes(q)
      );
    }

    // 2. Filter by Category
    if (selectedCategory) {
      result = result.filter(
        (a) => a.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    // 3. Filter by Tag (if applicable)
    if (selectedTag) {
      result = result.filter(
        (a) => a.tags && a.tags.some((t) => t.toLowerCase() === selectedTag.toLowerCase())
      );
    }

    // 4. Sort Articles
    switch (sortBy) {
      case 'oldest':
        result.sort((a, b) => new Date(a.publishDate).getTime() - new Date(b.publishDate).getTime());
        break;
      case 'most_viewed':
        result.sort((a, b) => b.viewCount - a.viewCount);
        break;
      case 'most_popular':
        result.sort((a, b) => b.commentCount * 2 + b.viewCount - (a.commentCount * 2 + a.viewCount));
        break;
      case 'recently_updated':
        result.sort((a, b) => new Date(b.updatedDate).getTime() - new Date(a.updatedDate).getTime());
        break;
      case 'reading_time':
        result.sort((a, b) => a.readingTime - b.readingTime);
        break;
      case 'newest':
      default:
        result.sort((a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime());
        break;
    }

    return result;
  }, [searchQuery, selectedCategory, selectedTag, sortBy]);

  // Pagination bounds
  const totalPages = Math.ceil(processedArticles.length / ITEMS_PER_PAGE) || 1;
  const paginatedArticles = useMemo(() => {
    const startIndex = (currentPageNum - 1) * ITEMS_PER_PAGE;
    return processedArticles.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [processedArticles, currentPageNum]);

  const handleArticleClick = (id: string) => {
    navigate(`/articles/${id}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetFilters = () => {
    setSearchParams({});
  };

  return (
    <div id="listing-view-container" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 transition-colors duration-200 bg-white dark:bg-zinc-950">
      
      {/* Page Title & Breadcrumb */}
      <div className="border-b border-gray-200 dark:border-zinc-800 pb-6 mb-8">
        <div className="text-xs text-zinc-400 font-mono mb-2">
          <span>Home</span> / <span className="text-zinc-900 dark:text-zinc-100 font-semibold">Articles Directory</span>
        </div>
        <h1 className="font-sans text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
          {selectedCategory ? `${selectedCategory} Articles` : 'All Articles'}
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 mt-2 text-sm">
          Showing {processedArticles.length} publications matching your active selection parameters.
        </p>
      </div>

      {/* Filter and Search Bar Row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 dark:border-zinc-900 pb-6 mb-8">
        
        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2 items-center">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`text-xs px-3 py-1.5 rounded-full font-medium transition-colors cursor-pointer ${
              selectedCategory === null
                ? 'bg-blue-600 text-white'
                : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800'
            }`}
          >
            All Categories
          </button>
          {POPULAR_CATEGORIES.slice(0, 5).map((cat) => (
            <button
              key={cat.name}
              onClick={() => setSelectedCategory(cat.name)}
              className={`text-xs px-3 py-1.5 rounded-full font-medium transition-colors cursor-pointer ${
                selectedCategory === cat.name
                  ? 'bg-blue-600 text-white'
                  : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Sorting Dropdown */}
        <div className="flex items-center gap-2 self-start md:self-auto">
          <SlidersHorizontal className="h-4 w-4 text-zinc-400" />
          <span className="text-xs text-zinc-500 font-medium">Sort by:</span>
          <select
            id="listing-sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="rounded border border-gray-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs px-2.5 py-1.5 text-zinc-700 dark:text-zinc-300 focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="most_viewed">Most Viewed</option>
            <option value="most_popular">Most Popular</option>
            <option value="recently_updated">Recently Updated</option>
            <option value="reading_time">Reading Time</option>
          </select>
        </div>

      </div>

      {/* Main Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Side: Article Cards & Pagination */}
        <div className="lg:col-span-8 space-y-10">
          {paginatedArticles.length === 0 ? (
            <div className="text-center py-20 border border-dashed border-gray-200 dark:border-zinc-800 rounded-lg animate-fade-in">
              <p className="text-zinc-500 dark:text-zinc-400 text-base">No articles found matching the filters.</p>
              <button
                onClick={handleResetFilters}
                className="mt-4 text-sm text-blue-600 dark:text-blue-400 font-semibold hover:underline cursor-pointer"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="space-y-12">
              {paginatedArticles.map((article) => (
                <article
                  key={article.id}
                  className="group flex flex-col md:flex-row gap-6 border-b border-gray-100 dark:border-zinc-900 pb-10 last:border-0 last:pb-0 animate-fade-in"
                >
                  {/* Card Thumbnail */}
                  <div 
                    onClick={() => handleArticleClick(article.id)}
                    className="md:w-5/12 aspect-16/10 md:aspect-4/3 rounded-lg overflow-hidden bg-zinc-50 border border-gray-200 dark:border-zinc-900 flex-shrink-0 cursor-pointer"
                  >
                    <img
                      src={article.featuredImage}
                      alt={article.title}
                      className="h-full w-full object-cover group-hover:scale-102 transition-transform duration-500"
                    />
                  </div>

                  {/* Card Content */}
                  <div className="md:w-7/12 flex flex-col justify-between py-1 space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                          {article.category}
                        </span>
                        {article.isTutorial && (
                          <span className="text-[9px] font-semibold bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400 px-1.5 py-0.5 rounded">
                            TUTORIAL
                          </span>
                        )}
                      </div>
                      <button
                        onClick={() => handleArticleClick(article.id)}
                        className="font-sans text-xl font-bold text-zinc-900 dark:text-zinc-50 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-left leading-snug block cursor-pointer"
                      >
                        {article.title}
                      </button>
                      <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed line-clamp-3 font-sans">
                        {article.excerpt}
                      </p>
                      {article.tags && article.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {article.tags.map((tag) => (
                            <button
                              key={tag}
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedTag(tag);
                              }}
                              className={`text-[10px] font-mono px-2 py-0.5 rounded border transition-colors cursor-pointer ${
                                selectedTag?.toLowerCase() === tag.toLowerCase()
                                  ? 'bg-blue-50 border-blue-200 text-blue-700 dark:bg-blue-950/40 dark:border-blue-900 dark:text-blue-300'
                                  : 'bg-zinc-50 border-zinc-200 text-zinc-600 hover:bg-zinc-100 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-800'
                              }`}
                            >
                              #{tag}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="space-y-3">
                      {/* Author Line */}
                      <div className="flex items-center gap-2.5">
                        <img
                          src={article.author.avatar}
                          alt={article.author.name}
                          className="h-7 w-7 rounded-full object-cover border border-gray-100 dark:border-zinc-800"
                        />
                        <div className="flex flex-col text-[11px] leading-tight font-sans">
                          <span className="font-semibold text-zinc-800 dark:text-zinc-200">{article.author.name}</span>
                          <span className="text-zinc-400">{article.author.role}</span>
                        </div>
                      </div>

                      {/* Meta Statistics Footer */}
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-400 dark:text-zinc-500 font-mono pt-1">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5" /> {article.publishDate}
                        </span>
                        <span>·</span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" /> {article.readingTime} min read
                        </span>
                        <span className="hidden sm:inline">·</span>
                        <span className="hidden sm:flex items-center gap-1">
                          <Eye className="h-3.5 w-3.5" /> {article.viewCount} views
                        </span>
                        <span className="hidden sm:inline">·</span>
                        <span className="hidden sm:flex items-center gap-1">
                          <MessageSquare className="h-3.5 w-3.5" /> {article.commentCount} comments
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Pagination Component */}
          {totalPages > 1 && (
            <div id="listing-pagination" className="flex items-center justify-between border-t border-gray-100 dark:border-zinc-900 pt-6">
              <button
                onClick={() => setCurrentPageNum((p) => Math.max(p - 1, 1))}
                disabled={currentPageNum === 1}
                className="inline-flex items-center gap-1 rounded border border-gray-300 dark:border-zinc-700 px-3 py-1.5 text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-900 disabled:opacity-40 disabled:hover:bg-transparent cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Previous</span>
              </button>

              <div className="flex items-center gap-1.5">
                {Array.from({ length: totalPages }).map((_, idx) => {
                  const pgNum = idx + 1;
                  return (
                    <button
                      key={pgNum}
                      onClick={() => setCurrentPageNum(pgNum)}
                      className={`text-xs font-mono font-semibold h-8 w-8 rounded-md flex items-center justify-center transition-colors cursor-pointer ${
                        currentPageNum === pgNum
                          ? 'bg-blue-600 text-white'
                          : 'text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-900'
                      }`}
                    >
                      {pgNum}
                    </button>
                  );
                })}
              </div>

              <button
                onClick={() => setCurrentPageNum((p) => Math.min(p + 1, totalPages))}
                disabled={currentPageNum === totalPages}
                className="inline-flex items-center gap-1 rounded border border-gray-300 dark:border-zinc-700 px-3 py-1.5 text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-900 disabled:opacity-40 disabled:hover:bg-transparent cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        {/* Right Side: Sidebar Widget Column */}
        <div className="lg:col-span-4">
          <Sidebar />
        </div>

      </div>

    </div>
  );
}
