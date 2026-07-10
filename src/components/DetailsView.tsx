import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Comment } from '../types';
import { ARTICLES } from '../data/blogData';
import { 
  Calendar, Clock, Eye, MessageSquare, Share2, Twitter, 
  Linkedin, Facebook, Link as LinkIcon, Check, ChevronLeft, ChevronRight,
  HelpCircle, MessageCircle, AlertTriangle, Lightbulb, Info
} from 'lucide-react';
import Sidebar from './Sidebar';

interface DetailsViewProps {
  comments: Comment[];
  addComment: (comment: Omit<Comment, 'id' | 'createdAt'>) => void;
}

export default function DetailsView({
  comments,
  addComment,
}: DetailsViewProps) {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [shareUrl, setShareUrl] = useState('');
  const article = ARTICLES.find(a => a.id === id) || ARTICLES[0];

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setShareUrl(window.location.href);
    }
  }, [article.id]);

  // Next and Previous Articles
  const currentIndex = ARTICLES.findIndex(a => a.id === article.id);
  const prevArticle = currentIndex > 0 ? ARTICLES[currentIndex - 1] : null;
  const nextArticle = currentIndex < ARTICLES.length - 1 ? ARTICLES[currentIndex + 1] : null;

  // Related Articles (same category, excluding self)
  const relatedArticles = ARTICLES.filter(
    a => a.id !== article.id && a.category === article.category
  ).slice(0, 3);

  // Track scroll position to update active TOC section
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120;
      for (const section of article.toc) {
        const el = document.getElementById(section.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [article]);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };



  const handleArticleClick = (id: string) => {
    navigate(`/articles/${id}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategoryClick = (category: string) => {
    navigate(`/articles?category=${encodeURIComponent(category)}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div id="details-view-container" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 transition-colors duration-200 bg-white dark:bg-zinc-950">
      
      {/* 1. Breadcrumb Navigation */}
      <nav id="details-breadcrumb" className="text-xs text-zinc-400 font-mono mb-6 flex flex-wrap items-center gap-1.5">
        <button onClick={() => navigate('/')} className="hover:text-zinc-600 dark:hover:text-zinc-200 cursor-pointer">Home</button>
        <span>/</span>
        <button onClick={() => navigate('/articles')} className="hover:text-zinc-600 dark:hover:text-zinc-200 cursor-pointer">Articles</button>
        <span>/</span>
        <button onClick={() => handleCategoryClick(article.category)} className="hover:text-zinc-600 dark:hover:text-zinc-200 cursor-pointer">{article.category}</button>
        <span>/</span>
        <span className="text-zinc-900 dark:text-zinc-100 font-semibold truncate max-w-xs">{article.title}</span>
      </nav>

      {/* 2. Headline Area */}
      <header className="space-y-6 mb-8 max-w-4xl">
        <button
          onClick={() => handleCategoryClick(article.category)}
          className="inline-flex rounded bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-950/40 dark:text-blue-400"
        >
          {article.category}
        </button>
        <h1 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 leading-[1.15]">
          {article.title}
        </h1>
        
        {article.tags && article.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {article.tags.map((tag) => (
              <button
                key={tag}
                onClick={() => navigate(`/articles?tag=${encodeURIComponent(tag)}`)}
                className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:bg-blue-50 dark:hover:bg-blue-950/30 hover:text-blue-600 dark:hover:text-blue-400 border border-transparent hover:border-blue-100 dark:hover:border-blue-900/50 transition-all cursor-pointer"
              >
                #{tag}
              </button>
            ))}
          </div>
        )}
        
        {/* Author Bio Line */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-b border-gray-100 dark:border-zinc-900 py-4">
          <div className="flex items-center gap-3">
            <img
              src={article.author.avatar}
              alt={article.author.name}
              className="h-11 w-11 rounded-full object-cover border border-gray-200 dark:border-zinc-800"
            />
            <div className="flex flex-col">
              <span className="font-sans text-sm font-semibold text-zinc-800 dark:text-zinc-200 leading-tight">
                {article.author.name}
              </span>
              <span className="text-xs text-zinc-400">
                {article.author.role}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-400 dark:text-zinc-500 font-mono">
            <span className="flex items-center gap-1">
              <Calendar className="h-4 w-4" /> Published {article.publishDate}
            </span>
            <span className="hidden sm:inline">·</span>
            <span>Last updated {article.updatedDate}</span>
            <span className="hidden sm:inline">·</span>
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" /> {article.readingTime} min read
            </span>
          </div>
        </div>
      </header>

      {/* 3. Large Featured Image */}
      <div id="details-featured-image-wrapper" className="w-full aspect-16/9 rounded-xl overflow-hidden bg-zinc-50 border border-gray-200 dark:border-zinc-800 shadow-sm mb-12">
        <img
          src={article.featuredImage}
          alt={article.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* 4. Three-Column Grid Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* LEFT COLUMN: Sticky Navigation, Share & Bookmark */}
        <div className="lg:col-span-2 hidden lg:block">
          <div className="sticky top-24 space-y-8">
            {/* Table of Contents Widget */}
            <div id="details-toc-box">
              <h4 className="font-sans text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-4">Table of Contents</h4>
              <nav className="flex flex-col space-y-2.5 text-xs font-medium">
                {article.toc.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className={`transition-colors hover:text-blue-600 dark:hover:text-blue-400 leading-snug ${
                      activeSection === section.id
                        ? 'text-blue-600 dark:text-blue-400 font-semibold border-l-2 border-blue-600 dark:border-blue-500 pl-2 -ml-2'
                        : 'text-zinc-500 dark:text-zinc-450'
                    }`}
                  >
                    {section.text}
                  </a>
                ))}
              </nav>
            </div>

            {/* Social Share Box */}
            <div id="details-share-box" className="border-t border-gray-100 dark:border-zinc-900 pt-6 space-y-4">
              <h4 className="font-sans text-xs font-semibold uppercase tracking-wider text-zinc-400">Share Article</h4>
              <div className="flex gap-2.5">
                {/* Twitter */}
                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(article.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  referrerPolicy="no-referrer"
                  className="rounded-md border border-gray-200 dark:border-zinc-800 p-2 text-zinc-500 hover:text-blue-400 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-900"
                  aria-label="Share on Twitter"
                >
                  <Twitter className="h-4 w-4" />
                </a>
                {/* LinkedIn */}
                <a
                  href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(shareUrl)}&title=${encodeURIComponent(article.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  referrerPolicy="no-referrer"
                  className="rounded-md border border-gray-200 dark:border-zinc-800 p-2 text-zinc-500 hover:text-blue-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-900"
                  aria-label="Share on LinkedIn"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                {/* Facebook */}
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  referrerPolicy="no-referrer"
                  className="rounded-md border border-gray-200 dark:border-zinc-800 p-2 text-zinc-500 hover:text-blue-700 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-900"
                  aria-label="Share on Facebook"
                >
                  <Facebook className="h-4 w-4" />
                </a>
                {/* Copy Link */}
                <button
                  onClick={handleCopyLink}
                  className="rounded-md border border-gray-200 dark:border-zinc-800 p-2 text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-900"
                  aria-label="Copy link to clipboard"
                >
                  {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <LinkIcon className="h-4 w-4" />}
                </button>
              </div>

              {/* Print button */}
              <button
                onClick={handlePrint}
                className="w-full text-center text-[10px] font-mono text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 block"
              >
                Print Article (PDF)
              </button>
            </div>
          </div>
        </div>

        {/* MIDDLE COLUMN: Article Typography Body */}
        <div className="lg:col-span-7">
          <article id="article-body-text" className="font-sans text-[18px] leading-[1.8] text-zinc-800 dark:text-zinc-200 max-w-[800px] space-y-8">
            
            {/* Introduction Paragraph */}
            <p className="text-zinc-900 dark:text-zinc-100 font-medium text-lg leading-relaxed first-letter:text-5xl first-letter:font-extrabold first-letter:mr-3 first-letter:float-left first-letter:text-blue-600 dark:first-letter:text-blue-400">
              {article.introduction}
            </p>

            {/* Custom Content Sections rendering */}
            {article.sections.map((sec) => (
              <section id={sec.id} key={sec.id} className="space-y-4 pt-4 first:pt-0">
                <h2 className="font-sans text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 mt-8 mb-4 border-b border-gray-100 dark:border-zinc-900 pb-2">
                  {sec.title}
                </h2>
                {sec.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} className="text-zinc-700 dark:text-zinc-350">
                    {p}
                  </p>
                ))}

                {/* Optional List block */}
                {sec.hasList && sec.listItems && (
                  sec.listType === "number" ? (
                    <ol className="list-decimal pl-6 space-y-2 text-zinc-700 dark:text-zinc-350 font-sans">
                      {sec.listItems.map((item, idx) => <li key={idx}>{item}</li>)}
                    </ol>
                  ) : (
                    <ul className="list-disc pl-6 space-y-2 text-zinc-700 dark:text-zinc-350 font-sans">
                      {sec.listItems.map((item, idx) => <li key={idx}>{item}</li>)}
                    </ul>
                  )
                )}

                {/* Optional Code block */}
                {sec.codeBlock && (
                  <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-zinc-800 my-6">
                    <div className="bg-zinc-50 dark:bg-zinc-900 px-4 py-1.5 border-b border-gray-200 dark:border-zinc-800 flex justify-between items-center">
                      <span className="text-xs font-mono font-semibold text-zinc-500 dark:text-zinc-400 uppercase">
                        {sec.codeBlock.language}
                      </span>
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(sec.codeBlock!.code);
                        }}
                        className="text-xs font-mono text-blue-600 dark:text-blue-400 hover:underline"
                      >
                        Copy
                      </button>
                    </div>
                    <pre className="bg-zinc-950 p-4 overflow-x-auto text-sm text-zinc-200 font-mono leading-relaxed">
                      <code>{sec.codeBlock.code}</code>
                    </pre>
                  </div>
                )}

                {/* Optional Tip Box */}
                {sec.tipBox && (
                  <div className="rounded-lg border-l-4 border-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/10 p-5 my-6">
                    <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-400 mb-2 font-bold text-sm">
                      <Lightbulb className="h-5 w-5" />
                      <span>Pro-Tip Accent</span>
                    </div>
                    <p className="text-sm text-emerald-900 dark:text-emerald-300 leading-relaxed font-sans">
                      {sec.tipBox}
                    </p>
                  </div>
                )}

                {/* Optional Warning Box */}
                {sec.warningBox && (
                  <div className="rounded-lg border-l-4 border-amber-500 bg-amber-50/50 dark:bg-amber-950/10 p-5 my-6">
                    <div className="flex items-center gap-2 text-amber-800 dark:text-amber-400 mb-2 font-bold text-sm">
                      <AlertTriangle className="h-5 w-5" />
                      <span>Warning Safeguard</span>
                    </div>
                    <p className="text-sm text-amber-900 dark:text-amber-300 leading-relaxed font-sans">
                      {sec.warningBox}
                    </p>
                  </div>
                )}

                {/* Optional Info Box */}
                {sec.infoBox && (
                  <div className="rounded-lg border-l-4 border-blue-500 bg-blue-50/50 dark:bg-blue-950/10 p-5 my-6">
                    <div className="flex items-center gap-2 text-blue-800 dark:text-blue-400 mb-2 font-bold text-sm">
                      <Info className="h-5 w-5" />
                      <span>Important Takeaway</span>
                    </div>
                    <p className="text-sm text-blue-900 dark:text-blue-300 leading-relaxed font-sans">
                      {sec.infoBox}
                    </p>
                  </div>
                )}

                {/* Optional Custom Table block */}
                {sec.table && (
                  <div className="overflow-x-auto my-6 border border-gray-200 dark:border-zinc-800 rounded-lg">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 font-semibold border-b border-gray-200 dark:border-zinc-800">
                          {sec.table.headers.map((head, hIdx) => (
                            <th key={hIdx} className="px-4 py-3 font-semibold">{head}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200 dark:divide-zinc-800 text-zinc-700 dark:text-zinc-350">
                        {sec.table.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-900/10">
                            {row.map((cell, cIdx) => (
                              <td key={cIdx} className="px-4 py-3">{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}

            {/* Infographic Visualizer */}
            {article.infographic && (
              <div className="border border-gray-200 dark:border-zinc-800 rounded-xl p-6 bg-zinc-50/50 dark:bg-zinc-900/20 my-10 space-y-4">
                <h3 className="font-sans text-sm font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Visual Infographic: {article.infographic.title}
                </h3>
                <div className="space-y-4">
                  {article.infographic.data.map((item, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="flex justify-between text-xs font-mono font-semibold text-zinc-700 dark:text-zinc-300">
                        <span>{item.label}</span>
                        <span>{item.value}%</span>
                      </div>
                      <div className="h-3 w-full bg-gray-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-1000"
                          style={{
                            width: `${item.value}%`,
                            backgroundColor: item.color || '#3B82F6'
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-[11px] text-zinc-400 font-mono text-center pt-2">
                  Source: Empirical tests & user telemetry, Prime Learn Space Board 2026.
                </p>
              </div>
            )}

            {/* Related Images */}
            <div className="grid grid-cols-2 gap-4 my-8">
              <div className="aspect-16/10 rounded-lg overflow-hidden bg-zinc-50 border border-gray-200 dark:border-zinc-800">
                <img 
                  src="https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&q=80&w=600&h=400" 
                  alt="Modern workstation setup" 
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="aspect-16/10 rounded-lg overflow-hidden bg-zinc-50 border border-gray-200 dark:border-zinc-800">
                <img 
                  src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=600&h=400" 
                  alt="Digital network infrastructure" 
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Inline FAQs */}
            {article.faq && article.faq.length > 0 && (
              <div className="border-t border-gray-200 dark:border-zinc-800 pt-8 my-10 space-y-6">
                <div className="flex items-center gap-2 mb-4">
                  <HelpCircle className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  <h3 className="font-sans text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                    Frequently Asked Questions
                  </h3>
                </div>
                <div className="space-y-4">
                  {article.faq.map((item, idx) => (
                    <div key={idx} className="bg-zinc-50 dark:bg-zinc-900/40 border border-gray-100 dark:border-zinc-900/50 p-5 rounded-lg space-y-2">
                      <h4 className="font-sans text-sm font-bold text-zinc-900 dark:text-zinc-100">
                        Q: {item.question}
                      </h4>
                      <p className="text-sm text-zinc-600 dark:text-zinc-455 leading-relaxed font-sans">
                        {item.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Conclusion */}
            <div className="pt-4 border-t border-gray-100 dark:border-zinc-900">
              <h3 className="font-sans text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 mb-3">Conclusion</h3>
              <p className="text-zinc-700 dark:text-zinc-350">
                {article.conclusion}
              </p>
            </div>

            {/* Article Tags */}
            {article.tags && article.tags.length > 0 && (
              <div className="pt-6 border-t border-gray-100 dark:border-zinc-900">
                <span className="text-xs font-mono text-zinc-400 dark:text-zinc-500 uppercase tracking-wider block mb-2">Explore Related Topics</span>
                <div className="flex flex-wrap gap-2">
                  {article.tags.map((tag) => (
                    <button
                      key={tag}
                      onClick={() => navigate(`/articles?tag=${encodeURIComponent(tag)}`)}
                      className="text-xs font-mono px-2.5 py-1 rounded bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:bg-blue-50 dark:hover:bg-blue-950/30 hover:text-blue-600 dark:hover:text-blue-400 border border-zinc-200 dark:border-zinc-800 hover:border-blue-200 dark:hover:border-blue-900/50 transition-all cursor-pointer"
                    >
                      #{tag}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Call To Action Box */}
            <div className="rounded-xl border border-blue-200 dark:border-blue-900/50 bg-blue-50/30 dark:bg-blue-950/10 p-6 sm:p-8 text-center space-y-4 my-10">
              <h3 className="font-sans text-xl font-extrabold text-zinc-900 dark:text-zinc-100">
                {article.cta.title}
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-lg mx-auto">
                {article.cta.description}
              </p>
              <div>
                <a
                  href={article.cta.link}
                  className="inline-flex rounded bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm px-6 py-2.5 transition-colors"
                >
                  {article.cta.buttonText}
                </a>
              </div>
            </div>

            <div className="pt-6 border-b border-gray-150 dark:border-zinc-900 pb-2"></div>

            {/* 5. Author Biography Footer */}
            <div className="bg-zinc-50 dark:bg-zinc-900/40 border border-gray-200 dark:border-zinc-800 rounded-xl p-6 flex flex-col sm:flex-row gap-6 items-start">
              <img
                src={article.author.avatar}
                alt={article.author.name}
                className="h-16 w-16 rounded-full object-cover border border-gray-200 dark:border-zinc-800 flex-shrink-0"
              />
              <div className="space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <h4 className="font-sans text-base font-bold text-zinc-900 dark:text-zinc-100">
                    Written by {article.author.name}
                  </h4>
                  <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider">{article.author.role}</span>
                </div>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                  {article.author.bio}
                </p>
                <div className="flex gap-4 text-xs font-mono pt-1 text-blue-600 dark:text-blue-400">
                  {article.author.twitter && <a href={`https://twitter.com/${article.author.twitter}`} target="_blank" rel="noopener noreferrer" className="hover:underline">@{article.author.twitter}</a>}
                  {article.author.github && <a href={`https://github.com/${article.author.github}`} target="_blank" rel="noopener noreferrer" className="hover:underline">GitHub</a>}
                </div>
              </div>
            </div>

            {/* 6. Previous / Next Article Navigation Footer */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-b border-gray-100 dark:border-zinc-900 py-6">
              {prevArticle ? (
                <button
                  onClick={() => handleArticleClick(prevArticle.id)}
                  className="group p-4 rounded-lg border border-gray-100 dark:border-zinc-900 hover:border-gray-200 dark:hover:border-zinc-800 text-left space-y-1 block"
                >
                  <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider flex items-center gap-1">
                    <ChevronLeft className="h-3.5 w-3.5" /> Previous Publication
                  </span>
                  <span className="font-sans text-xs font-bold text-zinc-800 dark:text-zinc-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 block line-clamp-1">
                    {prevArticle.title}
                  </span>
                </button>
              ) : <div />}

              {nextArticle ? (
                <button
                  onClick={() => handleArticleClick(nextArticle.id)}
                  className="group p-4 rounded-lg border border-gray-100 dark:border-zinc-900 hover:border-gray-200 dark:hover:border-zinc-800 text-right space-y-1 block"
                >
                  <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider flex items-center gap-1 justify-end">
                    Next Publication <ChevronRight className="h-3.5 w-3.5" />
                  </span>
                  <span className="font-sans text-xs font-bold text-zinc-800 dark:text-zinc-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 block line-clamp-1">
                    {nextArticle.title}
                  </span>
                </button>
              ) : <div />}
            </div>

            {/* 7. Related Articles Grid */}
            {relatedArticles.length > 0 && (
              <div className="space-y-6 pt-4">
                <h3 className="font-sans text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                  Recommended Publications
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {relatedArticles.map((rel) => (
                    <div key={rel.id} className="group space-y-2">
                      <div
                        onClick={() => handleArticleClick(rel.id)}
                        className="aspect-16/10 rounded-lg overflow-hidden bg-zinc-50 border border-gray-200 dark:border-zinc-900 cursor-pointer"
                      >
                        <img
                          src={rel.featuredImage}
                          alt={rel.title}
                          className="h-full w-full object-cover group-hover:scale-102 transition-transform duration-300"
                        />
                      </div>
                      <span className="text-[9px] uppercase font-mono font-bold tracking-wider text-blue-600 dark:text-blue-400 block">
                        {rel.category}
                      </span>
                      <button
                        onClick={() => handleArticleClick(rel.id)}
                        className="font-sans text-xs font-bold text-zinc-900 dark:text-zinc-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-left line-clamp-2 block"
                      >
                        {rel.title}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* No comments section */}

          </article>
        </div>

        {/* RIGHT COLUMN: Sticky Sidebar Widgets */}
        <div className="lg:col-span-3">
          <div className="sticky top-24">
            <Sidebar />
          </div>
        </div>

      </div>

    </div>
  );
}
