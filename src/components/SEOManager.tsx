import React, { useEffect } from 'react';
import { PageType, Article } from '../types';
import { ARTICLES } from '../data/blogData';

interface SEOManagerProps {
  currentPage: PageType;
  selectedArticleId: string | null;
  selectedCategory: string | null;
  selectedTag: string | null;
  searchQuery: string;
}

export default function SEOManager({
  currentPage,
  selectedArticleId,
  selectedCategory,
  selectedTag,
  searchQuery
}: SEOManagerProps) {
  useEffect(() => {
    // 1. Get current active article if applicable
    const activeArticle = selectedArticleId 
      ? ARTICLES.find(a => a.id === selectedArticleId) 
      : null;

    // 2. Define standard fallback values
    let title = "Knowledge Flow World — Premium Tech, Programming & Startup Analysis";
    let description = "An independent, readability-first publishing platform exploring advanced TypeScript, autonomous AI engineering, minimal UI design, and startup SaaS economics.";
    const siteUrl = window.location.origin;
    let canonicalUrl = siteUrl;
    let schemaMarkup: any = null;

    // 3. Dynamic metadata mapping per view
    switch (currentPage) {
      case 'home':
        title = "Knowledge Flow World — Premium Tech, Programming & Startup Analysis";
        description = "An independent, readability-first publishing platform exploring advanced TypeScript, autonomous AI engineering, minimal UI design, and startup SaaS economics.";
        canonicalUrl = siteUrl;
        
        // Home page combined website and publisher organization schema
        schemaMarkup = {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebSite",
              "@id": `${siteUrl}/#website`,
              "url": siteUrl,
              "name": "Knowledge Flow World",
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
              "name": "Knowledge Flow World",
              "url": siteUrl,
              "logo": {
                "@type": "ImageObject",
                "url": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=150&h=150"
              },
              "sameAs": [
                "https://twitter.com/insightjournal",
                "https://github.com/insightjournal"
              ]
            }
          ]
        };
        break;

      case 'listing':
        if (selectedCategory) {
          title = `${selectedCategory} Articles & Guides | Knowledge Flow World`;
          description = `Browse our expert technical analyses, guidelines, and detailed tutorials focused on ${selectedCategory}.`;
          canonicalUrl = `${siteUrl}/#listing?category=${encodeURIComponent(selectedCategory)}`;
        } else if (selectedTag) {
          title = `Tag: #${selectedTag} Publications | Knowledge Flow World`;
          description = `Technical write-ups, engineering notes, and reviews tagged under ${selectedTag}.`;
          canonicalUrl = `${siteUrl}/#listing?tag=${encodeURIComponent(selectedTag)}`;
        } else if (searchQuery) {
          title = `Search Results for "${searchQuery}" | Knowledge Flow World`;
          description = `Explore technical insights and publications matching key term: ${searchQuery}.`;
          canonicalUrl = `${siteUrl}/#listing?search=${encodeURIComponent(searchQuery)}`;
        } else {
          title = "Publications Directory — Full Index | Knowledge Flow World";
          description = "Full index of detailed developer guides, design systems, and software economics tutorials.";
          canonicalUrl = `${siteUrl}/#listing`;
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
            "name": "Knowledge Flow World"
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
          title = `${activeArticle.title} | Knowledge Flow World`;
          description = activeArticle.excerpt;
          canonicalUrl = `${siteUrl}/#details?id=${activeArticle.id}`;

          // Precise TechArticle or BlogPosting Schema for detail view
          schemaMarkup = {
            "@context": "https://schema.org",
            "@type": activeArticle.isTutorial ? "TechArticle" : "BlogPosting",
            "@id": `${canonicalUrl}/#article`,
            "isPartOf": {
              "@type": "WebSite",
              "url": siteUrl,
              "name": "Knowledge Flow World"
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
              "name": "Knowledge Flow World",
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
        title = "About Our Editorial Board & Mission | Knowledge Flow World";
        description = "Learn more about the mission of Knowledge Flow World to provide clean, readability-first digital publications and technical analysis.";
        canonicalUrl = `${siteUrl}/#about`;
        schemaMarkup = {
          "@context": "https://schema.org",
          "@type": "AboutPage",
          "@id": `${canonicalUrl}/#about`,
          "url": canonicalUrl,
          "name": title,
          "description": description,
          "mainEntity": {
            "@type": "Organization",
            "name": "Knowledge Flow World",
            "description": "An independent digital publication exploring systems architectures, frontend compilers, and business unit economics."
          }
        };
        break;

      case 'contact':
        title = "Contact Our Editorial Staff | Knowledge Flow World";
        description = "Get in touch with the editorial team at Knowledge Flow World regarding technical tips, reviews, or advertising pitches.";
        canonicalUrl = `${siteUrl}/#contact`;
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
        title = "Privacy Policy | Knowledge Flow World";
        description = "Read our strict privacy policy regarding complete client-side cookie anonymity and browser state storage.";
        canonicalUrl = `${siteUrl}/#privacy`;
        break;

      case 'terms':
        title = "Terms of Service & Code Licenses | Knowledge Flow World";
        description = "Read our terms of service regarding tech tutorial code integration licenses and comments usage guidelines.";
        canonicalUrl = `${siteUrl}/#terms`;
        break;

      case '404':
      default:
        title = "Page Not Found (404) | Knowledge Flow World";
        description = "The requested publication path could not be resolved in our directory listings.";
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
