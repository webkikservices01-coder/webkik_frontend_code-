// Single source of truth for brand facts used in <head> tags and JSON-LD.
// Change a value here and it updates on every page (runtime + prerendered HTML).

export const SITE_URL = "https://webkik.co.in";

// Sitemap, canonicals and internal links all use trailing slashes ("/seo/").
// Confirmed against the live host (Hostinger): /seo 301-redirects to /seo/, so keep this true.
export const TRAILING_SLASH = true;

export const BRAND = "Webkik"; // the ONE brand name used in titles, OG and schema
export const LEGAL_NAME = "Webkik Services";

export const FOUNDING_YEAR = "2015"; // same year everywhere (site copy, llms.txt, schema)

export const OG_IMAGE = {
  url: `${SITE_URL}/og-image.png`,
  width: 1200,
  height: 630,
  alt: "Webkik – Website Design, AI Development & SEO Agency in New Delhi",
};

export const LOGO = { url: `${SITE_URL}/logo.png`, width: 164, height: 62 };

export const CONTACT = {
  telephone: "+91-9868698698",
  email: "hello@webkik.co.in",
};

export const ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: "WZ-52, Second Floor, Near Pillar No-432, Tagore Garden",
  addressLocality: "New Delhi",
  addressRegion: "Delhi",
  postalCode: "110027",
  addressCountry: "IN",
};

// Google Maps link to the Google Business Profile listing ("Webkik Services · Delhi, India").
// If you later copy the short "Share" link from the GBP (maps.app.goo.gl/...), paste it here.
export const MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Webkik Services Delhi India");

// Organization-level profiles ONLY (no personal profiles).
// TODO: add your real Clutch and Crunchbase profile URLs to EXTRA_PROFILES, e.g.
//   "https://clutch.co/profile/webkik-services", "https://www.crunchbase.com/organization/webkik"
export const EXTRA_PROFILES: string[] = [];

export const SAME_AS = [
  "https://www.instagram.com/webkik_services/",
  "https://in.linkedin.com/company/webkik-services",
  "https://www.facebook.com/webkikservices/",
  ...EXTRA_PROFILES,
];

export const FOUNDER = {
  name: "Shubham Khurana",
  jobTitle: "Founder & Director",
  linkedin: "https://www.linkedin.com/in/shubham-webkik", // stays on the Person entity only
};

export const IDS = {
  org: `${SITE_URL}/#organization`,
  website: `${SITE_URL}/#website`,
  founder: `${SITE_URL}/#founder`,
};

export const TWITTER_HANDLE = "@webkik";
