import React from "react";
import { Link as RouterLink } from "react-router-dom";
import { TRAILING_SLASH } from "@/seo/site";

type LinkProps = {
  href: string;
  className?: string;
  target?: string;
  rel?: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
  children?: React.ReactNode;
  [key: string]: unknown;
};

const isExternal = (href: string) =>
  /^(https?:)?\/\//.test(href) || href.startsWith("mailto:") || href.startsWith("tel:");

// "/seo" -> "/seo/" (keeps ?query and #hash). Avoids a 301 hop on every internal click/crawl.
export function withTrailingSlash(href: string): string {
  if (!TRAILING_SLASH) return href;
  const m = href.match(/^([^?#]*)(.*)$/)!;
  const [, path, rest] = m;
  if (!path || path === "/" || path.endsWith("/") || /\.[a-z0-9]+$/i.test(path)) return href;
  return `${path}/${rest}`;
}

export default function Link({ href, children, onClick, ...rest }: LinkProps) {
  if (isExternal(href)) {
    return (
      <a href={href} onClick={onClick} {...rest}>
        {children}
      </a>
    );
  }

  if (href.startsWith("#")) {
    const handleHashClick: React.MouseEventHandler<HTMLAnchorElement> = (e) => {
      e.preventDefault();
      const id = href.slice(1);
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      if (history.pushState) history.pushState(null, "", href);
      onClick?.(e);
    };
    return (
      <a href={href} onClick={handleHashClick} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <RouterLink to={withTrailingSlash(href)} onClick={onClick} {...rest}>
      {children}
    </RouterLink>
  );
}
