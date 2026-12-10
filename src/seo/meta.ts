// Per-page SEO data + JSON-LD builders.
//
// This file is deliberately free of React/DOM code so it runs in two places:
//   1. In the browser  -> src/seo/SeoHead.tsx applies it on every route change.
//   2. At build time   -> scripts/prerender.mjs bakes it into each page's static HTML
//                         (so view-source, Bing, ChatGPT, Perplexity, Claude etc. see it).

import { blogsData } from "@/constants/blog-data";
import { brandingFaq, logoDesignFaq, seoFaq } from "@/constants/service-faqs";
import type { FAQItem } from "@/components/service-template/types";
import pageCopy from "./page-copy.json";
import schemaPlan from "./schema-plan.json";
import {
  ADDRESS,
  BRAND,
  CONTACT,
  FOUNDER,
  FOUNDING_YEAR,
  IDS,
  LEGAL_NAME,
  LOGO,
  MAP_URL,
  OG_IMAGE,
  SAME_AS,
  SITE_URL,
  TRAILING_SLASH,
  TWITTER_HANDLE,
} from "./site";

type RouteMeta = {
  title: string;
  description: string;
  /** Visible <h1> and its highlighted focus keyword (from src/seo/page-copy.json). */
  h1?: string;
  keyword?: string;
  /** Breadcrumb label (defaults to the page title before " |"). */
  name?: string;
  /** Service schema: what the page sells. Omit for non-service pages. */
  serviceType?: string;
  faq?: FAQItem[];
  /** Full Organization + WebSite + Founder graph is emitted only on these pages. */
  entityGraph?: boolean;
  /** Path this page is a duplicate of; used as the canonical and kept out of the sitemap. */
  canonicalTo?: string;
};

const ROUTES: Record<string, RouteMeta> = {
  "/": {
    title: `Website Design, AI Development & SEO Agency | ${BRAND}`,
    description:
      "Webkik delivers website design, web development, AI chatbot solutions, mobile apps, SEO, Google Ads, Meta Ads and digital marketing services.",
    name: "Home",
    entityGraph: true,
  },
  "/about-us": {
    title: `About Us – Digital Agency in New Delhi | ${BRAND}`,
    description: `${BRAND} is a New Delhi digital agency founded in ${FOUNDING_YEAR}. Meet the team behind our web design, AI development, SEO and performance marketing work.`,
    name: "About Us",
    entityGraph: true,
  },
  "/contact": {
    title: `Contact Us – Get a Free Quote | ${BRAND}`,
    description: `Talk to ${BRAND} about your website, app, AI or marketing project. Call ${CONTACT.telephone}, email ${CONTACT.email} or visit our Tagore Garden, New Delhi office.`,
    name: "Contact",
    entityGraph: true,
  },
  "/projects": {
    title: `Our Projects & Case Studies | ${BRAND}`,
    description:
      "Explore websites, apps, UI/UX designs and marketing campaigns Webkik has delivered for clients across India, the USA and the Middle East.",
    name: "Projects",
  },
  "/blogs": {
    title: `Web Design, SEO & Digital Marketing Blog | ${BRAND}`,
    description:
      "Practical articles on web design, development, SEO, content and social media marketing from the Webkik team.",
    name: "Blog",
  },
  "/companyprofile": {
    title: `Company Profile | ${BRAND}`,
    description: `Company profile of ${BRAND}: services, process, clients and capabilities of our New Delhi digital agency.`,
    name: "Company Profile",
  },
  "/career-page": {
    title: `Careers – Join Our Team | ${BRAND}`,
    description: `Explore open roles and internships at ${BRAND}, a growing digital agency in New Delhi working on web, AI and marketing projects.`,
    name: "Careers",
  },
  "/privacy-policy": {
    title: `Privacy Policy | ${BRAND}`,
    description: `How ${BRAND} collects, uses and protects your personal data and how we use cookies and analytics.`,
    name: "Privacy Policy",
  },
  "/t&c": {
    title: `Terms & Conditions | ${BRAND}`,
    description: `Terms and conditions for using the ${BRAND} website and engaging our services.`,
    name: "Terms & Conditions",
  },

  // ---- Services -----------------------------------------------------------
  "/web-development": {
    title: `Website Development Company in Delhi | ${BRAND}`,
    description:
      "Custom React, Next.js, Node.js, Shopify and WordPress website development. Fast, secure, SEO-ready websites built to grow your business.",
    name: "Website Development",
    serviceType: "Website Development",
  },
  "/full-stack-development": {
    title: `AI & Full-Stack Development Services | ${BRAND}`,
    description:
      "Custom full-stack applications and AI solutions, from LLM-powered chatbots to predictive analytics, that automate workflows and unlock your data.",
    name: "AI & Full-Stack Development",
    serviceType: "Full-Stack Development",
  },
  "/landing-page-development": {
    title: `Landing Page Development Services | ${BRAND}`,
    description:
      "High-speed, high-conversion landing pages for product launches, events and ad campaigns, built fast and tuned for results.",
    name: "Landing Page Development",
    serviceType: "Landing Page Development",
  },
  "/ui-ux-design": {
    title: `UI/UX Design Company for Websites & Apps | ${BRAND}`,
    description:
      "User-friendly, conversion-focused UI/UX design for websites, web apps and mobile apps. Research, wireframes, prototypes and design systems.",
    name: "UI/UX Design",
    serviceType: "UI/UX Design",
  },
  "/web-mobile-design": {
    title: `Web & Mobile App Design Agency | ${BRAND}`,
    description:
      "Interfaces designed to Apple HIG and Material Design principles for web and mobile products that users love to use.",
    name: "Web & Mobile App Design",
    serviceType: "Web and Mobile App Design",
  },
  "/mobile-app-development": {
    title: `Mobile App Development Company | ${BRAND}`,
    description:
      "iOS and Android app development for startups and businesses. Custom builds, store launch and post-release support.",
    name: "Mobile App Development",
    serviceType: "Mobile App Development",
  },
  "/mobile-development": {
    title: `Mobile App Development Company | ${BRAND}`,
    description:
      "iOS and Android app development for startups and businesses. Custom builds, store launch and post-release support.",
    name: "Mobile Development",
    canonicalTo: "/mobile-app-development", // same content as /mobile-app-development
  },
  "/native-app-development": {
    title: `Native iOS & Android App Development | ${BRAND}`,
    description:
      "Native mobile apps that feel fast, polished and ready to scale, built with Swift, Kotlin and modern tooling.",
    name: "Native App Development",
    serviceType: "Native App Development",
  },
  "/hybrid-app-development": {
    title: `Hybrid App Development (React Native & Flutter) | ${BRAND}`,
    description:
      "Cross-platform apps for iOS and Android from a single codebase, cutting cost and time-to-market without cutting quality.",
    name: "Hybrid App Development",
    serviceType: "Hybrid App Development",
  },
  "/branding": {
    title: `Branding & Brand Identity Design | ${BRAND}`,
    description:
      "Timeless brand identities: logos, guidelines and brand assets that help your business speak the right language.",
    name: "Branding",
    serviceType: "Branding and Brand Identity Design",
    faq: brandingFaq,
  },
  "/logo-design": {
    title: `Professional Logo Design Services | ${BRAND}`,
    description:
      "Simple, memorable and timeless logo design with full source files and complete ownership transferred to you.",
    name: "Logo Design",
    serviceType: "Logo Design",
    faq: logoDesignFaq,
  },
  "/creative-motion-graphic": {
    title: `Creative & Motion Graphics Services | ${BRAND}`,
    description:
      "High-impact motion graphics, social media creatives and photo editing that bring your brand to life.",
    name: "Creative & Motion Graphics",
    serviceType: "Motion Graphics and Creative Design",
  },
  "/seo": {
    title: `SEO Services – Rank Higher on Google | ${BRAND}`,
    description:
      "Technical SEO, on-page SEO, content and white-hat link building that build domain authority and drive consistent, high-intent traffic.",
    name: "SEO",
    serviceType: "Search Engine Optimization",
    faq: seoFaq,
  },
  "/performance-marketing": {
    title: `Performance Marketing: Google & Meta Ads | ${BRAND}`,
    description:
      "ROI-focused Google Ads and Meta Ads management. We optimise for revenue, ROAS and profit, not vanity metrics.",
    name: "Performance Marketing",
    serviceType: "Performance Marketing",
  },
  "/social-media-marketing": {
    title: `Social Media Marketing Agency | ${BRAND}`,
    description:
      "Data-driven Instagram, LinkedIn and YouTube strategy that turns followers into fans and likes into leads.",
    name: "Social Media Marketing",
    serviceType: "Social Media Marketing",
  },
  "/ai-chatbot-development": {
    title: `AI Chatbot Development Company | ${BRAND}`,
    description:
      "Custom AI chatbots for support, lead generation and WhatsApp automation, from GPT integrations to fully autonomous agents.",
    name: "AI Chatbot Development",
    serviceType: "AI Chatbot Development",
  },
  "/ai-agent-development": {
    title: `AI Agent Development Services | ${BRAND}`,
    description:
      "Autonomous AI agents that reason, call tools and take real action across your stack to automate business processes.",
    name: "AI Agent Development",
    serviceType: "AI Agent Development",
  },
  "/ai-website-solutions": {
    title: `AI-Powered Website Solutions | ${BRAND}`,
    description:
      "Websites with built-in personalization, content automation and smart features that learn, personalize and convert.",
    name: "AI Website Solutions",
    serviceType: "AI-Powered Website Development",
  },
  "/ai-video-generation": {
    title: `AI Video Generation Services | ${BRAND}`,
    description:
      "Storyboarding, voiceover, music and editing powered by AI: cinema-grade marketing video without a production crew.",
    name: "AI Video Generation",
    serviceType: "AI Video Production",
  },
  "/ai-video-illustrations": {
    title: `AI Illustrations & Creative Design | ${BRAND}`,
    description:
      "Original AI-assisted illustrations and video for brands, directed by designers, not left to a prompt box.",
    name: "AI Illustrations",
    serviceType: "AI Illustration and Design",
  },
};

// Title / meta description / H1 / focus keyword supplied by the SEO team (page-copy.json, generated
// from Webkik_Meta_Tags_H1.xlsx). It overrides the defaults above for every page listed there; pages
// not in the sheet (privacy policy, terms, blog list) keep the defaults.
for (const [path, c] of Object.entries(pageCopy as Record<string, { title: string; description: string; h1: string; keyword: string }>)) {
  if (!ROUTES[path]) throw new Error(`page-copy.json has a path that is not a route: ${path}`);
  Object.assign(ROUTES[path], { title: c.title, description: c.description, h1: c.h1, keyword: c.keyword });
}

// ---------------------------------------------------------------------------
// URL helpers
// ---------------------------------------------------------------------------

export function normalizePath(pathname: string): string {
  let p = pathname.split("?")[0].split("#")[0] || "/";
  if (!p.startsWith("/")) p = "/" + p;
  if (p.length > 1) p = p.replace(/\/+$/, "");
  return p || "/";
}

export function absoluteUrl(path: string): string {
  const p = normalizePath(path);
  if (p === "/") return `${SITE_URL}/`;
  return `${SITE_URL}${p}${TRAILING_SLASH ? "/" : ""}`;
}

const stripHtml = (s: string) => s.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();

const truncate = (s: string, max: number) =>
  s.length <= max ? s : s.slice(0, max - 1).replace(/\s+\S*$/, "") + "…";

// "Oct 12, 2018" -> "2018-10-12"
function toIsoDate(label: string): string | undefined {
  const t = Date.parse(`${label} 12:00:00 UTC`);
  return Number.isNaN(t) ? undefined : new Date(t).toISOString().slice(0, 10);
}

const absImage = (src: string) => (/^https?:/.test(src) ? src : `${SITE_URL}${src.startsWith("/") ? "" : "/"}${src}`);

// ---------------------------------------------------------------------------
// JSON-LD builders
// ---------------------------------------------------------------------------

/** One merged entity (Organization + ProfessionalService/LocalBusiness) with a single @id. */
function organizationNode() {
  return {
    "@type": ["Organization", "ProfessionalService"],
    "@id": IDS.org,
    name: BRAND,
    legalName: LEGAL_NAME,
    alternateName: LEGAL_NAME,
    url: `${SITE_URL}/`,
    logo: { "@type": "ImageObject", url: LOGO.url, width: LOGO.width, height: LOGO.height },
    image: OG_IMAGE.url,
    description:
      "Webkik is a New Delhi-based digital agency offering web design, AI development, mobile app development, SEO and performance marketing to startups and businesses across India.",
    slogan: "Build. Rank. Grow.",
    foundingDate: FOUNDING_YEAR,
    founder: { "@id": IDS.founder },
    address: ADDRESS,
    geo: { "@type": "GeoCoordinates", latitude: 28.6469, longitude: 77.1 },
    hasMap: MAP_URL,
    telephone: CONTACT.telephone,
    email: CONTACT.email,
    priceRange: "₹₹",
    currenciesAccepted: "INR",
    paymentAccepted: "Cash, Credit Card, Bank Transfer, UPI",
    // One ContactPoint only, and no TollFree option (the number is a mobile number).
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: CONTACT.telephone,
        email: CONTACT.email,
        contactType: "customer service",
        availableLanguage: ["English", "Hindi"],
        areaServed: "IN",
      },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:30",
        closes: "18:30",
      },
      { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "10:00", closes: "15:00" },
    ],
    sameAs: SAME_AS,
    knowsAbout: [
      "Web Design",
      "UI UX Design",
      "Website Development",
      "Mobile App Development",
      "AI Chatbot Development",
      "AI Agent Development",
      "Search Engine Optimization",
      "Performance Marketing",
      "Google Ads",
      "Meta Ads",
      "Social Media Marketing",
    ],
    areaServed: [
      { "@type": "Country", name: "India" },
      { "@type": "City", name: "New Delhi" },
    ],
    numberOfEmployees: { "@type": "QuantitativeValue", minValue: 5, maxValue: 20 },
    // NOTE: aggregateRating intentionally omitted (self-serving reviews are not eligible
    // for rich results). Add it back only if the reviews are visible on the page and genuine.
  };
}

function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": IDS.website,
    url: `${SITE_URL}/`,
    name: BRAND,
    description: "Web design, AI development and digital marketing agency in New Delhi, India.",
    publisher: { "@id": IDS.org },
    inLanguage: "en-IN",
    // No SearchAction: the site has no search.
  };
}

function founderNode() {
  return {
    "@type": "Person",
    "@id": IDS.founder,
    name: FOUNDER.name,
    jobTitle: FOUNDER.jobTitle,
    worksFor: { "@id": IDS.org },
    url: FOUNDER.linkedin,
    sameAs: [FOUNDER.linkedin],
    alumniOf: { "@type": "CollegeOrUniversity", name: "Sikkim Manipal University" },
    knowsAbout: [
      "Web Design",
      "SEO",
      "Performance Marketing",
      "AI Development",
      "Digital Marketing",
      "Mobile App Development",
      "Brand Strategy",
    ],
  };
}

function breadcrumbNode(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.path),
    })),
  };
}

const orgRef = { "@type": "Organization", "@id": IDS.org, name: BRAND, url: `${SITE_URL}/` };

function serviceNode(path: string, meta: RouteMeta) {
  return {
    "@type": "Service",
    "@id": `${absoluteUrl(path)}#service`,
    name: meta.name ?? meta.title,
    serviceType: meta.serviceType,
    description: meta.description,
    url: absoluteUrl(path),
    provider: orgRef,
    areaServed: [{ "@type": "Country", name: "India" }],
  };
}

function faqNode(path: string, faq: FAQItem[]) {
  return {
    "@type": "FAQPage",
    "@id": `${absoluteUrl(path)}#faq`,
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

export type SeoData = {
  title: string;
  description: string;
  /** undefined => no canonical (404s) */
  canonical?: string;
  robots: string;
  ogType: "website" | "article";
  ogImage: { url: string; width?: number; height?: number; alt: string };
  jsonLd: Record<string, unknown> | null;
};

const ROBOTS_INDEX = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

// <title> overrides for posts whose on-page heading is too long for search results (~60 chars).
// The visible heading on the page is unchanged.
const BLOG_SEO_TITLES: Record<number, string> = {
  2: "Why Business Websites Matter for Growth",
  4: "How to Write Content That Drives Targeted Traffic",
};

function blogSeo(id: number, path: string): SeoData | null {
  const blog = blogsData.find((b) => b.id === id);
  if (!blog) return null;
  const description = truncate(stripHtml(blog.excerpt), 155);
  const url = absoluteUrl(path);
  const published = toIsoDate(blog.date);
  return {
    title: `${BLOG_SEO_TITLES[id] ?? blog.title} | ${BRAND}`,
    description,
    canonical: url,
    robots: ROBOTS_INDEX,
    ogType: "article",
    ogImage: { url: absImage(blog.image), alt: blog.title },
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "BlogPosting",
          "@id": `${url}#article`,
          headline: truncate(blog.title, 110),
          description,
          image: absImage(blog.image),
          ...(published ? { datePublished: published, dateModified: published } : {}),
          articleSection: blog.category,
          inLanguage: "en-IN",
          mainEntityOfPage: url,
          author: orgRef,
          publisher: { ...orgRef, logo: { "@type": "ImageObject", url: LOGO.url } },
        },
        breadcrumbNode([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blogs" },
          { name: blog.title, path },
        ]),
      ],
    },
  };
}

export function getSeo(pathname: string): SeoData {
  const path = normalizePath(pathname);

  const blogMatch = path.match(/^\/blogs\/(\d+)$/);
  if (blogMatch) {
    const seo = blogSeo(Number(blogMatch[1]), path);
    if (seo) return seo;
  }

  const meta = ROUTES[path];
  if (!meta) {
    return {
      title: `Page Not Found | ${BRAND}`,
      description: "The page you are looking for does not exist.",
      robots: "noindex, nofollow",
      ogType: "website",
      ogImage: OG_IMAGE,
      jsonLd: null,
    };
  }

  // Schema plan supplied by the SEO team (Webkik_Schema_Markup_Plan.xlsx -> src/seo/schema-plan.json)
  // replaces the old auto-built graph for every page it covers. FAQPage was deliberately left out of
  // that sheet ("separate script"), so it's still appended here from the existing FAQ data.
  const plan = (schemaPlan as Record<string, Record<string, unknown>[]>)[path];
  const graph: Record<string, unknown>[] = plan
    ? [...plan]
    : (() => {
        const g: Record<string, unknown>[] = [];
        if (meta.entityGraph) g.push(organizationNode(), websiteNode(), founderNode());
        if (path !== "/") {
          g.push(
            breadcrumbNode([
              { name: "Home", path: "/" },
              { name: meta.name ?? meta.title, path },
            ])
          );
        }
        if (meta.serviceType) g.push(serviceNode(path, meta));
        return g;
      })();
  if (meta.faq?.length) graph.push(faqNode(path, meta.faq));

  return {
    title: meta.title,
    description: meta.description,
    canonical: absoluteUrl(meta.canonicalTo ?? path),
    robots: ROBOTS_INDEX,
    ogType: "website",
    ogImage: OG_IMAGE,
    jsonLd: graph.length ? { "@context": "https://schema.org", "@graph": graph } : null,
  };
}

/** The <h1> text (and highlighted keyword) for a route, or undefined if the page keeps its own heading. */
export function getH1(pathname: string): { text: string; highlight?: string } | undefined {
  const m = ROUTES[normalizePath(pathname)];
  return m?.h1 ? { text: m.h1, highlight: m.keyword && m.h1.includes(m.keyword) ? m.keyword : undefined } : undefined;
}

/** Every URL that should exist as a real page (prerendered). */
export function allPaths(): string[] {
  return [...Object.keys(ROUTES), ...blogsData.map((b) => `/blogs/${b.id}`)];
}

/** Paths that belong in sitemap.xml (skips duplicates that canonicalise elsewhere). */
export function sitemapPaths(): string[] {
  return allPaths().filter((p) => !ROUTES[p]?.canonicalTo);
}

/** Publish date (YYYY-MM-DD) of a blog post path, used as its sitemap <lastmod>. */
export function blogDate(path: string): string | undefined {
  const m = normalizePath(path).match(/^\/blogs\/(\d+)$/);
  const blog = m && blogsData.find((b) => b.id === Number(m[1]));
  return blog ? toIsoDate(blog.date) : undefined;
}

// ---------------------------------------------------------------------------
// Tag list (shared by the browser updater and the build-time HTML writer)
// ---------------------------------------------------------------------------

export type HeadTag = {
  tag: "title" | "meta" | "link" | "script";
  attrs: Record<string, string>;
  text?: string;
};

export function seoToTags(seo: SeoData): HeadTag[] {
  const t: HeadTag[] = [];
  const meta = (key: "name" | "property", name: string, content: string) =>
    t.push({ tag: "meta", attrs: { [key]: name, content } });

  t.push({ tag: "title", attrs: {}, text: seo.title });
  meta("name", "description", seo.description);
  meta("name", "robots", seo.robots);
  if (seo.canonical) t.push({ tag: "link", attrs: { rel: "canonical", href: seo.canonical } });

  meta("property", "og:type", seo.ogType);
  if (seo.canonical) meta("property", "og:url", seo.canonical);
  meta("property", "og:site_name", BRAND);
  meta("property", "og:locale", "en_IN");
  meta("property", "og:title", seo.title);
  meta("property", "og:description", seo.description);
  meta("property", "og:image", seo.ogImage.url);
  if (seo.ogImage.width) meta("property", "og:image:width", String(seo.ogImage.width));
  if (seo.ogImage.height) meta("property", "og:image:height", String(seo.ogImage.height));
  meta("property", "og:image:alt", seo.ogImage.alt);

  meta("name", "twitter:card", "summary_large_image");
  meta("name", "twitter:site", TWITTER_HANDLE);
  meta("name", "twitter:title", seo.title);
  meta("name", "twitter:description", seo.description);
  meta("name", "twitter:image", seo.ogImage.url);
  meta("name", "twitter:image:alt", seo.ogImage.alt);

  if (seo.jsonLd) {
    t.push({
      tag: "script",
      attrs: { type: "application/ld+json" },
      text: JSON.stringify(seo.jsonLd).replace(/</g, "\\u003c"),
    });
  }
  return t;
}

/** Marker attribute: every tag written by this module carries it, so it can be swapped cleanly. */
export const SEO_ATTR = "data-seo";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Build-time: serialise tags to an HTML string for the static <head>. */
export function tagsToHtml(tags: HeadTag[]): string {
  return tags
    .map(({ tag, attrs, text }) => {
      const a = Object.entries({ ...attrs, [SEO_ATTR]: "" })
        .map(([k, v]) => (v === "" ? k : `${k}="${esc(v)}"`))
        .join(" ");
      if (tag === "title") return `<title ${a}>${esc(text ?? "")}</title>`;
      if (tag === "script") return `<script ${a}>${text ?? ""}</script>`;
      return `<${tag} ${a} />`;
    })
    .join("\n    ");
}
