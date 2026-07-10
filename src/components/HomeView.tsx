import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ARTICLES, POPULAR_CATEGORIES } from '../data/blogData';
import { 
  ArrowRight, 
  Clock, 
  Calendar, 
  TrendingUp, 
  Sparkles, 
  Calculator, 
  Layers, 
  Hammer, 
  Construction, 
  Coins, 
  Wrench 
} from 'lucide-react';
import { TOOLS_DATA } from './ToolsView';

const TOOL_ICONS: Record<string, React.ReactNode> = {
  cement: <Layers className="h-5 w-5 text-blue-600 dark:text-blue-400" />,
  brick: <Construction className="h-5 w-5 text-amber-600 dark:text-amber-400" />,
  steel: <Hammer className="h-5 w-5 text-zinc-600 dark:text-zinc-400" />,
  mix: <Wrench className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />,
  building: <Calculator className="h-5 w-5 text-purple-600 dark:text-purple-400" />,
  borewell: <Coins className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />,
};

export default function HomeView() {
  const navigate = useNavigate();

  // Find the most recently updated or published article to show as the Featured Publication
  const featuredArticle = [...ARTICLES].sort((a, b) => {
    const dateA = new Date(a.updatedDate || a.publishDate).getTime();
    const dateB = new Date(b.updatedDate || b.publishDate).getTime();
    return dateB - dateA;
  })[0] || ARTICLES[0];

  const latestArticles = [...ARTICLES].sort((a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime()).slice(0, 3);
  const trendingArticles = ARTICLES.filter(a => a.trending).slice(0, 3);

  const handleArticleClick = (id: string) => {
    navigate(`/articles/${id}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategoryClick = (categoryName: string) => {
    navigate(`/articles?category=${encodeURIComponent(categoryName)}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToolClick = (id: string) => {
    navigate(`/tools/${id}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="home-view-container" className="space-y-20 py-8 transition-colors duration-200 bg-white dark:bg-zinc-950">
      
      {/* 1. Hero Section */}
      <section id="hero-section" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-b border-gray-200 dark:border-zinc-800 pb-16">
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              <Sparkles className="h-3.5 w-3.5" /> Featured Publication
            </span>
            <button
              onClick={() => handleArticleClick(featuredArticle.id)}
              className="text-left group block cursor-pointer"
            >
              <h1 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200 leading-[1.15]">
                {featuredArticle.title}
              </h1>
            </button>
            <p className="text-zinc-600 dark:text-zinc-400 text-lg leading-relaxed max-w-2xl font-sans">
              {featuredArticle.excerpt}
            </p>
            <div className="flex items-center gap-4 text-xs text-zinc-500 dark:text-zinc-400 font-mono pt-2">
              <div className="flex items-center gap-2">
                <img
                  src={featuredArticle.author.avatar}
                  alt={featuredArticle.author.name}
                  className="h-7 w-7 rounded-full object-cover border border-gray-200 dark:border-zinc-800"
                />
                <span className="font-semibold text-zinc-800 dark:text-zinc-200">{featuredArticle.author.name}</span>
              </div>
              <span>·</span>
              <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {featuredArticle.publishDate}</span>
              <span>·</span>
              <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {featuredArticle.readingTime} min read</span>
            </div>
            <div className="pt-4">
              <button
                id="hero-read-more-btn"
                onClick={() => handleArticleClick(featuredArticle.id)}
                className="inline-flex items-center gap-2 rounded bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm px-5 py-2.5 transition-colors cursor-pointer"
              >
                <span>Read Full Article</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div 
              onClick={() => handleArticleClick(featuredArticle.id)}
              className="relative overflow-hidden rounded-lg aspect-16/10 lg:aspect-4/3 cursor-pointer group border border-gray-200 dark:border-zinc-800 shadow-sm"
            >
              <img
                src={featuredArticle.featuredImage}
                alt={featuredArticle.title}
                className="h-full w-full object-cover group-hover:scale-102 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Trending & Popular Categories Row */}
      <section id="trending-section" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Trending Articles */}
          <div className="lg:col-span-8 space-y-6">
            <div className="flex items-center gap-2 border-b border-gray-100 dark:border-zinc-800 pb-3">
              <TrendingUp className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              <h2 className="font-sans text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">Trending Articles</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {trendingArticles.map((article, index) => (
                <div key={article.id} className="space-y-3 group animate-fade-in">
                  <span className="font-mono text-3xl font-extrabold text-zinc-200 dark:text-zinc-800 block">
                    0{index + 1}
                  </span>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-blue-600 dark:text-blue-400 block tracking-wider mb-1">
                      {article.category}
                    </span>
                    <button
                      onClick={() => handleArticleClick(article.id)}
                      className="font-sans text-base font-bold text-zinc-900 dark:text-zinc-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-left leading-snug line-clamp-2 cursor-pointer"
                    >
                      {article.title}
                    </button>
                  </div>
                  <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed line-clamp-2">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center gap-2 text-[11px] text-zinc-400 font-mono">
                    <span>{article.author.name}</span>
                    <span>·</span>
                    <span>{article.readingTime} min read</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Popular Categories */}
          <div className="lg:col-span-4 space-y-6">
            <div className="border-b border-gray-100 dark:border-zinc-800 pb-3">
              <h2 className="font-sans text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">Popular Categories</h2>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {POPULAR_CATEGORIES.slice(0, 6).map((cat) => (
                <button
                  key={cat.name}
                  onClick={() => handleCategoryClick(cat.name)}
                  className="flex flex-col items-start p-4 rounded-lg border border-gray-100 dark:border-zinc-900 text-left transition-all hover:border-gray-300 dark:hover:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/30 cursor-pointer"
                >
                  <span className="font-sans text-sm font-semibold text-zinc-800 dark:text-zinc-200 block">
                    {cat.name}
                  </span>
                  <span className="text-xs text-zinc-400 mt-1">
                    {cat.count} articles
                  </span>
                </button>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 2.5 Interactive Construction & Estimation Tools Section */}
      <section id="tools-preview-section" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 border-t border-gray-200 dark:border-zinc-800 pt-16">
        <div className="space-y-8 animate-fade-in">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 dark:border-zinc-800 pb-3">
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                <Calculator className="h-3.5 w-3.5 animate-pulse" /> Interactive Estimators
              </span>
              <h2 className="font-sans text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
                Professional Construction Tools
              </h2>
            </div>
            <button
              onClick={() => {
                navigate('/tools');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1.5 text-sm text-blue-600 dark:text-blue-400 hover:underline font-semibold cursor-pointer self-start sm:self-center"
            >
              <span>Explore all tools</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TOOLS_DATA.map((tool) => (
              <div 
                key={tool.id} 
                onClick={() => handleToolClick(tool.id)}
                className="group flex flex-col justify-between p-6 rounded-xl border border-gray-100 dark:border-zinc-900 bg-zinc-50/30 dark:bg-zinc-900/10 hover:border-blue-200 dark:hover:border-blue-900/40 hover:bg-white dark:hover:bg-zinc-950 transition-all duration-300 shadow-sm cursor-pointer hover:shadow-md hover:-translate-y-0.5"
              >
                <div className="space-y-4">
                  {/* Category & Icon Header */}
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase font-mono font-bold tracking-wider px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400">
                      {tool.category}
                    </span>
                    <div className="p-2 rounded-lg bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 shadow-sm group-hover:scale-110 transition-transform duration-300">
                      {TOOL_ICONS[tool.id] || <Calculator className="h-5 w-5 text-blue-600" />}
                    </div>
                  </div>

                  {/* Title & Excerpt */}
                  <div className="space-y-2">
                    <h3 className="font-sans text-lg font-bold text-zinc-900 dark:text-zinc-50 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
                      {tool.title}
                    </h3>
                    <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed line-clamp-3 font-sans">
                      {tool.excerpt}
                    </p>
                  </div>
                </div>

                {/* Specs list & Action Button */}
                <div className="space-y-4 pt-4 mt-4 border-t border-gray-100 dark:border-zinc-900">
                  <div className="flex flex-wrap gap-1.5">
                    {tool.specs.slice(0, 2).map((spec, i) => (
                      <span key={i} className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-50/40 dark:bg-blue-950/20 text-blue-700 dark:text-blue-300 border border-blue-100/50 dark:border-blue-900/20">
                        {spec}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-xs font-semibold text-blue-600 dark:text-blue-400 group-hover:translate-x-1 transition-transform duration-300">
                    <span>Calculate Now</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Latest Articles in Full-Width Grid */}
      <section id="latest-section" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 border-t border-gray-200 dark:border-zinc-800 pt-16">
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-gray-100 dark:border-zinc-800 pb-3">
            <h2 className="font-sans text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">Latest Articles</h2>
            <button
              onClick={() => {
                navigate('/articles');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-sm text-blue-600 dark:text-blue-400 hover:underline font-semibold cursor-pointer"
            >
              View all articles
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {latestArticles.map((article) => (
              <div key={article.id} className="group space-y-3">
                <div 
                  onClick={() => handleArticleClick(article.id)}
                  className="aspect-16/10 rounded-lg overflow-hidden bg-zinc-50 border border-gray-100 dark:border-zinc-900 cursor-pointer"
                >
                  <img
                    src={article.featuredImage}
                    alt={article.title}
                    className="h-full w-full object-cover group-hover:scale-102 transition-transform duration-300"
                  />
                </div>
                <div className="space-y-2">
                  <span className="text-[10px] uppercase font-mono font-semibold tracking-wider text-blue-600 dark:text-blue-400">
                    {article.category}
                  </span>
                  <button
                    onClick={() => handleArticleClick(article.id)}
                    className="font-sans text-lg font-bold text-zinc-900 dark:text-zinc-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-left leading-snug block font-sans cursor-pointer"
                  >
                    {article.title}
                  </button>
                  <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed line-clamp-2">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center gap-2 text-xs text-zinc-400 font-mono">
                    <span>{article.author.name}</span>
                    <span>·</span>
                    <span>{article.publishDate}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
