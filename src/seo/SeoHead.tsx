import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { SEO_ATTR, getSeo, seoToTags } from "./meta";

/**
 * Keeps <head> in sync with the current route (title, description, canonical, OG, JSON-LD).
 * Rendered once in Layout. Tags written by the build-time prerender carry the same
 * data-seo marker, so on first load they are replaced (never duplicated).
 */
export default function SeoHead() {
  const { pathname } = useLocation();

  useEffect(() => {
    const tags = seoToTags(getSeo(pathname));

    document.head.querySelectorAll(`[${SEO_ATTR}]`).forEach((el) => el.remove());

    for (const { tag, attrs, text } of tags) {
      const el = document.createElement(tag);
      for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
      el.setAttribute(SEO_ATTR, "");
      if (text !== undefined) el.textContent = text;
      document.head.appendChild(el);
    }
  }, [pathname]);

  return null;
}
