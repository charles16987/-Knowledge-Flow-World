import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { ARTICLES } from "./src/data/blogData";

const isProd = process.env.NODE_ENV === "production";
const PORT = 3000;

// Dynamic Metadata Extractor for SEO
function getMetadataForPath(urlPath: string, hostUrl: string) {
  // Strip query parameters for route matching
  const [pathname, searchStr] = urlPath.split('?');
  const searchParams = new URLSearchParams(searchStr || '');
  
  const siteUrl = hostUrl || "https://primelearnspace.com";
  
  let title = "Prime Learn Space — Premium Tech, Programming & Startup Analysis";
  let description = "An independent, readability-first publishing platform exploring advanced TypeScript, autonomous AI engineering, minimal UI design, and startup SaaS economics.";
  let canonicalUrl = `${siteUrl}${pathname}`;
  let type = "website";
  let image = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1200&h=630";
  let schemaMarkup: any = null;
  let breadcrumbs: Array<{ name: string; url: string }> = [
    { name: "Home", url: siteUrl }
  ];

  if (pathname === '/' || pathname === '') {
    // Home Page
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
          }
        }
      ]
    };
  } else if (pathname === '/articles' || pathname === '/articles/') {
    // Articles Directory
    const selectedCategory = searchParams.get('category');
    const selectedTag = searchParams.get('tag');
    const searchQuery = searchParams.get('search');

    breadcrumbs.push({ name: "Articles", url: `${siteUrl}/articles` });

    if (selectedCategory) {
      title = `${selectedCategory} Articles & Guides | Prime Learn Space`;
      description = `Browse our expert technical analyses, guidelines, and detailed tutorials focused on ${selectedCategory}.`;
      canonicalUrl = `${siteUrl}/articles?category=${encodeURIComponent(selectedCategory)}`;
      breadcrumbs.push({ name: selectedCategory, url: canonicalUrl });
    } else if (selectedTag) {
      title = `Tag: #${selectedTag} Publications | Prime Learn Space`;
      description = `Technical write-ups, engineering notes, and reviews tagged under ${selectedTag}.`;
      canonicalUrl = `${siteUrl}/articles?tag=${encodeURIComponent(selectedTag)}`;
      breadcrumbs.push({ name: `#${selectedTag}`, url: canonicalUrl });
    } else if (searchQuery) {
      title = `Search Results for "${searchQuery}" | Prime Learn Space`;
      description = `Explore technical insights and publications matching key term: ${searchQuery}.`;
      canonicalUrl = `${siteUrl}/articles?search=${encodeURIComponent(searchQuery)}`;
      breadcrumbs.push({ name: `Search: ${searchQuery}`, url: canonicalUrl });
    } else {
      title = "Publications Directory — Full Index | Prime Learn Space";
      description = "Full index of detailed developer guides, design systems, and software economics tutorials.";
      canonicalUrl = `${siteUrl}/articles`;
    }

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
          "url": `${siteUrl}/articles/${art.id}`,
          "name": art.title
        }))
      }
    };
  } else if (pathname.startsWith('/articles/')) {
    // Article Detail View
    const articleId = pathname.split('/').filter(Boolean)[1];
    const activeArticle = ARTICLES.find(a => a.id === articleId);

    breadcrumbs.push({ name: "Articles", url: `${siteUrl}/articles` });

    if (activeArticle) {
      title = `${activeArticle.title} | Prime Learn Space`;
      description = activeArticle.excerpt;
      canonicalUrl = `${siteUrl}/articles/${activeArticle.id}`;
      type = "article";
      image = activeArticle.featuredImage;

      breadcrumbs.push({ name: activeArticle.title, url: canonicalUrl });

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
          "url": `${siteUrl}/about`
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
        "wordCount": activeArticle.readingTime * 230,
        "timeRequired": `PT${activeArticle.readingTime}M`
      };
    }
  } else if (pathname.startsWith('/tools')) {
    // Material Estimator Tools
    const toolMatch = pathname.match(/^\/tools\/([^\/]+)/);
    const selectedToolId = toolMatch ? toolMatch[1] : null;

    breadcrumbs.push({ name: "Calculators", url: `${siteUrl}/tools` });

    if (selectedToolId) {
      const toolName = selectedToolId.charAt(0).toUpperCase() + selectedToolId.slice(1);
      title = `Free ${toolName} Estimation Tool & Construction Material Calculator | Prime Learn Space`;
      description = `Estimate standard quantities, total dynamic costs, and detailed structural volumes with our specialized ${toolName} civil engineering calculator.`;
      canonicalUrl = `${siteUrl}/tools/${selectedToolId}`;
      breadcrumbs.push({ name: `${toolName} Estimator`, url: canonicalUrl });
    } else {
      title = "Civil Engineering Material Calculators & Structural Estimators | Prime Learn Space";
      description = "Explore our set of technical engineering tools. Calculate concrete mix ratios, brick masonry wall counts, rebar structural steel weights, borewell drilling, and construction material costs.";
      canonicalUrl = `${siteUrl}/tools`;
    }
  } else if (pathname === '/about') {
    title = "About Our Editorial Board & Mission | Prime Learn Space";
    description = "Learn more about the mission of Prime Learn Space to provide clean, readability-first digital publications and technical analysis.";
    canonicalUrl = `${siteUrl}/about`;
    breadcrumbs.push({ name: "About", url: canonicalUrl });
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
  } else if (pathname === '/contact') {
    title = "Contact Our Editorial Staff | Prime Learn Space";
    description = "Get in touch with the editorial team at Prime Learn Space regarding technical tips, reviews, or advertising pitches.";
    canonicalUrl = `${siteUrl}/contact`;
    breadcrumbs.push({ name: "Contact", url: canonicalUrl });
    schemaMarkup = {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      "@id": `${canonicalUrl}/#contact`,
      "url": canonicalUrl,
      "name": title,
      "description": description
    };
  } else if (pathname === '/privacy') {
    title = "Privacy Policy | Prime Learn Space";
    description = "Read our strict privacy policy regarding complete client-side cookie anonymity and browser state storage.";
    canonicalUrl = `${siteUrl}/privacy`;
    breadcrumbs.push({ name: "Privacy", url: canonicalUrl });
  } else if (pathname === '/terms') {
    title = "Terms of Service & Code Licenses | Prime Learn Space";
    description = "Read our terms of service regarding tech tutorial code integration licenses and comments usage guidelines.";
    canonicalUrl = `${siteUrl}/terms`;
    breadcrumbs.push({ name: "Terms", url: canonicalUrl });
  } else {
    title = "Page Not Found (404) | Prime Learn Space";
    description = "The requested publication path could not be resolved in our directory listings.";
  }

  // Generate breadcrumb list schema markup
  const breadcrumbListSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": breadcrumbs.map((b, idx) => ({
      "@type": "ListItem",
      "position": idx + 1,
      "name": b.name,
      "item": b.url
    }))
  };

  return { title, description, canonicalUrl, type, image, schemaMarkup, breadcrumbs, breadcrumbListSchema };
}

async function startServer() {
  const app = express();

  // Strict-Transport-Security (HSTS) and security headers
  app.use((req, res, next) => {
    res.setHeader("Strict-Transport-Security", "max-age=63072000; includeSubDomains; preload");
    next();
  });

  // Favicon handlers (both dynamic svg and png fallback)
  app.get("/favicon.svg", (req, res) => {
    res.setHeader("Content-Type", "image/svg+xml");
    res.send(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <rect width="100" height="100" rx="20" fill="#2563EB" />
      <path d="M30 70 V30 L50 50 L70 30 V70" fill="none" stroke="white" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" />
    </svg>`);
  });

  app.get("/favicon.png", (req, res) => {
    res.setHeader("Content-Type", "image/png");
    const base64Png = "iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAABmJLR0QA/wD/AP+gvaeTAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAB3RJTUUH5gcGDRExMpqZ/gAAAB1pVFh0Q29tbWVudAAAAAAAQ3JlYXRlZCB3aXRoIEdJTVBkSub2AAAAYklEQVRYw+2VwQkAIQwEs6sdS+/2bC9YIWIgCDf+S8mEMZg8Z6mAnre6HqgBqqmAKuCHpIKpQCcAn60AKmACfkoCDIDuPwD6/wXQ/1eA/j8H9H856H816H8W6F9pAKpogKppwAA01m9VbO8uVQAAAABJRU5ErkJggg==";
    res.send(Buffer.from(base64Png, 'base64'));
  });

  app.get("/favicon.ico", (req, res) => {
    res.redirect(301, "/favicon.svg");
  });

  // URL Canonicalization Middleware
  app.use((req, res, next) => {
    const host = req.headers.host || "";
    const originalUrl = req.originalUrl;

    // 1. Redirect www to non-www
    if (host.startsWith("www.")) {
      const nonWwwHost = host.slice(4);
      return res.redirect(301, `${req.protocol}://${nonWwwHost}${originalUrl}`);
    }

    // Skip canonical checks for static assets, files, or internal routes
    const isAsset = /\.(png|jpg|jpeg|gif|svg|ico|css|js|xml|txt|json)$/i.test(req.path) || req.path.startsWith("/@vite") || req.path.startsWith("/src");
    if (isAsset) {
      return next();
    }

    // 2. Remove trailing slashes (except for root path)
    if (req.path.length > 1 && req.path.endsWith("/")) {
      const query = originalUrl.slice(req.path.length);
      const safePath = req.path.slice(0, -1);
      return res.redirect(301, `${safePath}${query}`);
    }

    // 3. Force lowercase path (ignoring query parameters)
    if (req.path !== req.path.toLowerCase()) {
      const query = originalUrl.slice(req.path.length);
      return res.redirect(301, `${req.path.toLowerCase()}${query}`);
    }

    next();
  });

  let vite: any;
  if (!isProd) {
    vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "custom",
    });
    app.use(vite.middlewares);
  } else {
    // Serve static compiled assets in production
    app.use(
      express.static(path.resolve(process.cwd(), "dist/client"), {
        index: false,
      })
    );
  }

  // Automatically Generated sitemap.xml
  app.get("/sitemap.xml", (req, res) => {
    const host = `${req.protocol}://${req.get("host")}`;
    const staticPaths = [
      "",
      "/articles",
      "/tools",
      "/about",
      "/contact",
      "/privacy",
      "/terms",
    ];
    
    const tools = [
      "cement",
      "brick",
      "rebar",
      "concrete",
      "home",
      "borewell",
    ];

    let sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`;

    // Static Pages
    staticPaths.forEach((p) => {
      sitemap += `
  <url>
    <loc>${host}${p}</loc>
    <changefreq>weekly</changefreq>
    <priority>${p === "" ? "1.0" : "0.8"}</priority>
  </url>`;
    });

    // Dynamic Tools
    tools.forEach((t) => {
      sitemap += `
  <url>
    <loc>${host}/tools/${t}</loc>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>`;
    });

    // Dynamic Articles
    ARTICLES.forEach((art) => {
      sitemap += `
  <url>
    <loc>${host}/articles/${art.id}</loc>
    <lastmod>${art.updatedDate || art.publishDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>`;
    });

    sitemap += `\n</urlset>`;

    res.header("Content-Type", "application/xml");
    res.send(sitemap);
  });

  // Automatically Generated robots.txt
  app.get("/robots.txt", (req, res) => {
    const host = `${req.protocol}://${req.get("host")}`;
    res.type("text/plain");
    res.send(`User-agent: *
Allow: /
Sitemap: ${host}/sitemap.xml
`);
  });

  // Catch-all route to serve the server-rendered HTML markup
  app.get("*", async (req, res, next) => {
    const url = req.originalUrl;

    try {
      let template: string;
      let renderFn: any;

      if (!isProd) {
        // Load original index.html from workspace root in development
        template = fs.readFileSync(
          path.resolve(process.cwd(), "index.html"),
          "utf-8"
        );
        // Apply Vite's HTML transforms (injecting dev scripts, websockets, hot-reloads)
        template = await vite.transformIndexHtml(url, template);
        // Load the server-side renderer module via Vite
        const ssrModule = await vite.ssrLoadModule("/src/entry-server.tsx");
        renderFn = ssrModule.render;
      } else {
        // Load the pre-compiled production index.html template
        template = fs.readFileSync(
          path.resolve(process.cwd(), "dist/client/index.html"),
          "utf-8"
        );
        // Dynamically import the built server bundle to support both ES Module & CJS interop
        const serverBundlePath = path.resolve(process.cwd(), "dist/server/entry-server.js");
        const serverBundle = await import(serverBundlePath);
        renderFn = serverBundle.render;
      }

      // Execute React ReactDOMServer render string for the current route path
      const { html } = renderFn(url);

      // Generate the highly descriptive SEO meta headers and breadcrumbs
      const hostUrl = `${req.protocol}://${req.get("host")}`;
      const metadata = getMetadataForPath(url, hostUrl);

      // Construct dynamic schema tags
      let schemas = `<script type="application/ld+json">\n${JSON.stringify(
        metadata.breadcrumbListSchema,
        null,
        2
      )}\n</script>`;

      if (metadata.schemaMarkup) {
        schemas += `\n<script type="application/ld+json" id="dynamic-jsonld-schema">\n${JSON.stringify(
          metadata.schemaMarkup,
          null,
          2
        )}\n</script>`;
      }

      // Metadata elements block containing all crawlable SEO details requested
      const seoTagsBlock = `
    <title>${metadata.title}</title>
    <meta name="description" content="${metadata.description}" />
    <link rel="canonical" href="${metadata.canonicalUrl}" />
    <meta property="og:title" content="${metadata.title}" />
    <meta property="og:description" content="${metadata.description}" />
    <meta property="og:url" content="${metadata.canonicalUrl}" />
    <meta property="og:type" content="${metadata.type}" />
    <meta property="og:image" content="${metadata.image}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${metadata.title}" />
    <meta name="twitter:description" content="${metadata.description}" />
    <meta name="twitter:image" content="${metadata.image}" />
    ${schemas}
      `;

      let outputHtml = template;

      // Ensure any fallback or static titles are stripped out
      outputHtml = outputHtml.replace(/<title>.*?<\/title>/, "");

      // Inject constructed SEO metadata immediately before head close tag
      outputHtml = outputHtml.replace("</head>", `${seoTagsBlock}\n</head>`);

      // Fill in server-rendered React elements into the layout anchor
      outputHtml = outputHtml.replace(
        '<div id="root"></div>',
        `<div id="root">${html}</div>`
      );

      // Determine response status code based on path validity
      const [pathname] = url.split('?');
      let status = 200;

      const staticPaths = ["/", "/articles", "/tools", "/about", "/contact", "/privacy", "/terms"];
      const dynamicTools = ["cement", "brick", "rebar", "concrete", "home", "borewell"];
      
      const isStaticPath = staticPaths.includes(pathname);
      const isArticlePath = pathname.startsWith("/articles/") && ARTICLES.some(a => `/articles/${a.id}` === pathname);
      const isToolPath = pathname.startsWith("/tools/") && dynamicTools.some(t => `/tools/${t}` === pathname);

      if (!isStaticPath && !isArticlePath && !isToolPath) {
        status = 404;
      }

      res.status(status).set({ "Content-Type": "text/html" }).end(outputHtml);
    } catch (e: any) {
      if (!isProd && vite) {
        vite.ssrFixStacktrace(e);
      }
      console.error("Vite SSR Server-Side Error:", e);
      next(e);
    }
  });

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server successfully started. Running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
