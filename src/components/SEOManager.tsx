import React, { useEffect } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { PageType } from '../types';
import { ARTICLES } from '../data/blogData';

export default function SEOManager() {
  const location = useLocation();
  const [searchParams] = useSearchParams();

  // Determine current active page
  const getActivePage = (): PageType => {
    const path = location.pathname;
    if (path === '/' || path === '') return 'home';
    if (path.startsWith('/articles')) {
      const parts = path.split('/').filter(Boolean);
      if (parts.length === 1) return 'listing';
      return 'details';
    }
    if (path === '/about') return 'about';
    if (path === '/contact') return 'contact';
    if (path === '/privacy') return 'privacy';
    if (path === '/terms') return 'terms';
    if (path.startsWith('/tools')) return 'tools';
    return '404';
  };

  const currentPage = getActivePage();
  const selectedCategory = searchParams.get('category');
  const selectedTag = searchParams.get('tag');
  const searchQuery = searchParams.get('search') || '';

  // Extract selectedArticleId if on details view
  const match = location.pathname.match(/^\/articles\/([^\/]+)/);
  const articleIdCandidate = match ? match[1] : null;
  const selectedArticleId = (articleIdCandidate && articleIdCandidate !== 'listing') ? articleIdCandidate : null;

  useEffect(() => {
    // 1. Get current active article if applicable
    const activeArticle = selectedArticleId 
      ? ARTICLES.find(a => a.id === selectedArticleId) 
      : null;

    // 2. Define standard fallback values
    let title = "Prime Learn Space — Premium Tech, Programming & Startup Analysis";
    let description = "An independent, readability-first publishing platform exploring advanced TypeScript, autonomous AI engineering, minimal UI design, and startup SaaS economics.";
    const siteUrl = window.location.origin;
    let canonicalUrl = siteUrl;
    let keywords = "Prime Learn Space, Tech, Programming, Startup Analysis, TypeScript, AI Engineering, Minimal UI Design, SaaS Economics";
    let schemaMarkup: any = null;

    // 3. Dynamic metadata mapping per view
    switch (currentPage) {
      case 'home':
        title = "Prime Learn Space — Premium Tech, Programming & Startup Analysis";
        description = "An independent, readability-first publishing platform exploring advanced TypeScript, autonomous AI engineering, minimal UI design, and startup SaaS economics.";
        canonicalUrl = siteUrl;
        keywords = "Prime Learn Space, Tech, Programming, Startup Analysis, TypeScript, AI Engineering, Minimal UI Design, SaaS Economics";
        
        // Home page combined website and publisher organization schema
        schemaMarkup = {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebSite",
              "@id": `${siteUrl}/#website`,
              "url": siteUrl,
              "name": "Prime Learn Space",
              "description": description,
              "publisher": {
                "@id": `${siteUrl}/#organization`
               },
              "potentialAction": {
                "@type": "SearchAction",
                "target": `${siteUrl}/?search={search_term_string}`,
                "query-input": "required name=search_term_string"
              }
            },
            {
              "@type": "Organization",
              "@id": `${siteUrl}/#organization`,
              "name": "Prime Learn Space",
              "url": siteUrl,
              "logo": {
                "@type": "ImageObject",
                "url": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=150&h=150"
              },
              "sameAs": [
                "https://twitter.com/primelearnspace",
                "https://github.com/primelearnspace"
              ]
            }
          ]
        };
        break;

      case 'listing':
        if (selectedCategory) {
          title = `${selectedCategory} Articles & Guides | Prime Learn Space`;
          description = `Browse our expert technical analyses, guidelines, and detailed tutorials focused on ${selectedCategory}.`;
          canonicalUrl = `${siteUrl}/#listing?category=${encodeURIComponent(selectedCategory)}`;
          keywords = `${selectedCategory}, Technology, Programming, Startup, Guides, Tutorials, Prime Learn Space`;
        } else if (selectedTag) {
          title = `Tag: #${selectedTag} Publications | Prime Learn Space`;
          description = `Technical write-ups, engineering notes, and reviews tagged under ${selectedTag}.`;
          canonicalUrl = `${siteUrl}/#listing?tag=${encodeURIComponent(selectedTag)}`;
          keywords = `${selectedTag}, Publications, Tags, Articles, Prime Learn Space`;
        } else if (searchQuery) {
          title = `Search Results for "${searchQuery}" | Prime Learn Space`;
          description = `Explore technical insights and publications matching key term: ${searchQuery}.`;
          canonicalUrl = `${siteUrl}/#listing?search=${encodeURIComponent(searchQuery)}`;
          keywords = `${searchQuery}, Search, Publications, Prime Learn Space`;
        } else {
          title = "Publications Directory — Full Index | Prime Learn Space";
          description = "Full index of detailed developer guides, design systems, and software economics tutorials.";
          canonicalUrl = `${siteUrl}/#listing`;
          keywords = "Directory, Publications, Guides, Design Systems, Software Economics, Tutorials, Prime Learn Space";
        }

        // Collection Page Schema
        schemaMarkup = {
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "@id": `${canonicalUrl}/#collection`,
          "url": canonicalUrl,
          "name": title,
          "description": description,
          "isPartOf": {
            "@type": "WebSite",
            "url": siteUrl,
            "name": "Prime Learn Space"
          },
          "mainEntity": {
            "@type": "ItemList",
            "itemListElement": ARTICLES.map((art, idx) => ({
              "@type": "ListItem",
              "position": idx + 1,
              "url": `${siteUrl}/#details?id=${art.id}`,
              "name": art.title
            }))
          }
        };
        break;

      case 'details':
        if (activeArticle) {
          title = `${activeArticle.title} | Prime Learn Space`;
          description = activeArticle.excerpt;
          canonicalUrl = `${siteUrl}/#details?id=${activeArticle.id}`;
          if (activeArticle.tags && activeArticle.tags.length > 0) {
            keywords = activeArticle.tags.join(', ');
          }

          // Precise TechArticle or BlogPosting Schema for detail view
          schemaMarkup = {
            "@context": "https://schema.org",
            "@type": activeArticle.isTutorial ? "TechArticle" : "BlogPosting",
            "@id": `${canonicalUrl}/#article`,
            "isPartOf": {
              "@type": "WebSite",
              "url": siteUrl,
              "name": "Prime Learn Space"
            },
            "headline": activeArticle.title,
            "description": activeArticle.excerpt,
            "image": activeArticle.featuredImage,
            "datePublished": activeArticle.publishDate,
            "dateModified": activeArticle.updatedDate,
            "author": {
              "@type": "Person",
              "name": activeArticle.author.name,
              "jobTitle": activeArticle.author.role,
              "url": `${siteUrl}/#about`
            },
            "publisher": {
              "@type": "Organization",
              "name": "Prime Learn Space",
              "logo": {
                "@type": "ImageObject",
                "url": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=150&h=150"
              }
            },
            "mainEntityOfPage": canonicalUrl,
            "wordCount": activeArticle.readingTime * 230, // estimation
            "timeRequired": `PT${activeArticle.readingTime}M`
          };
        }
        break;

      case 'about':
        title = "About Our Editorial Board & Mission | Prime Learn Space";
        description = "Learn more about the mission of Prime Learn Space to provide clean, readability-first digital publications and technical analysis.";
        canonicalUrl = `${siteUrl}/#about`;
        keywords = "About, Editorial Board, Mission, Prime Learn Space, Digital Publications, Technical Analysis";
        schemaMarkup = {
          "@context": "https://schema.org",
          "@type": "AboutPage",
          "@id": `${canonicalUrl}/#about`,
          "url": canonicalUrl,
          "name": title,
          "description": description,
          "mainEntity": {
            "@type": "Organization",
            "name": "Prime Learn Space",
            "description": "An independent digital publication exploring systems architectures, frontend compilers, and business unit economics."
          }
        };
        break;

      case 'contact':
        title = "Contact Our Editorial Staff | Prime Learn Space";
        description = "Get in touch with the editorial team at Prime Learn Space regarding technical tips, reviews, or advertising pitches.";
        canonicalUrl = `${siteUrl}/#contact`;
        keywords = "Contact, Editorial Staff, Prime Learn Space, Technical Tips, Reviews, Advertising Pitches";
        schemaMarkup = {
          "@context": "https://schema.org",
          "@type": "ContactPage",
          "@id": `${canonicalUrl}/#contact`,
          "url": canonicalUrl,
          "name": title,
          "description": description
        };
        break;

      case 'privacy':
        title = "Privacy Policy | Prime Learn Space";
        description = "Read our strict privacy policy regarding complete client-side cookie anonymity and browser state storage.";
        canonicalUrl = `${siteUrl}/#privacy`;
        keywords = "Privacy Policy, Cookies, Anonymity, Browser Storage, Prime Learn Space";
        break;

      case 'terms':
        title = "Terms of Service & Code Licenses | Prime Learn Space";
        description = "Read our terms of service regarding tech tutorial code integration licenses and comments usage guidelines.";
        canonicalUrl = `${siteUrl}/#terms`;
        keywords = "Terms of Service, Code Licenses, Tech Tutorial, Usage Guidelines, Prime Learn Space";
        break;

      case 'tools':
        {
          const toolMatch = location.pathname.match(/^\/tools\/([^\/]+)/);
          const selectedToolId = toolMatch ? toolMatch[1] : null;
          if (selectedToolId) {
            const toolName = selectedToolId.charAt(0).toUpperCase() + selectedToolId.slice(1);
            title = `Free ${toolName} Estimation Tool & Construction Material Calculator | Prime Learn Space`;
            description = `Estimate standard quantities, total dynamic costs, and detailed structural volumes with our specialized ${toolName} civil engineering calculator.`;
            canonicalUrl = `${siteUrl}/tools/${selectedToolId}`;
            keywords = `${toolName}, Estimation Tool, Construction, Material Calculator, Civil Engineering, Estimator`;
          } else {
            title = "Civil Engineering Material Calculators & Structural Estimators | Prime Learn Space";
            description = "Explore our set of technical engineering tools. Calculate concrete mix ratios, brick masonry wall counts, rebar structural steel weights, borewell drilling, and construction material costs.";
            canonicalUrl = `${siteUrl}/tools`;
            keywords = "Civil Engineering, Material Calculators, Structural Estimators, Concrete Mix, Brick Masonry, Rebar, Borewell Drilling, Construction Costs";
          }
        }
        break;

      case '404':
      default:
        title = "Page Not Found (404) | Prime Learn Space";
        description = "The requested publication path could not be resolved in our directory listings.";
        keywords = "404, Page Not Found, Error, Prime Learn Space";
        break;
    }

    // 4. Update Document Metadata
    document.title = title;

    // Description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', description);

    // Keywords
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.setAttribute('name', 'keywords');
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.setAttribute('content', keywords);

    // Canonical tag
    let linkCanonical = document.querySelector('link[rel="canonical"]');
    if (!linkCanonical) {
      linkCanonical = document.createElement('link');
      linkCanonical.setAttribute('rel', 'canonical');
      document.head.appendChild(linkCanonical);
    }
    linkCanonical.setAttribute('href', canonicalUrl);

    // Open Graph Title
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (!ogTitle) {
      ogTitle = document.createElement('meta');
      ogTitle.setAttribute('property', 'og:title');
      document.head.appendChild(ogTitle);
    }
    ogTitle.setAttribute('content', title);

    // Open Graph Description
    let ogDesc = document.querySelector('meta[property="og:description"]');
    if (!ogDesc) {
      ogDesc = document.createElement('meta');
      ogDesc.setAttribute('property', 'og:description');
      document.head.appendChild(ogDesc);
    }
    ogDesc.setAttribute('content', description);

    // Dynamic JSON-LD Schema injection
    let schemaScript = document.getElementById('dynamic-jsonld-schema');
    if (schemaScript) {
      schemaScript.remove();
    }

    if (schemaMarkup) {
      schemaScript = document.createElement('script');
      schemaScript.setAttribute('id', 'dynamic-jsonld-schema');
      schemaScript.setAttribute('type', 'application/ld+json');
      schemaScript.textContent = JSON.stringify(schemaMarkup, null, 2);
      document.head.appendChild(schemaScript);
    }

  }, [currentPage, selectedArticleId, selectedCategory, selectedTag, searchQuery]);

  return null; // This utility component has no visible UI impact but handles critical SEO logic
}
