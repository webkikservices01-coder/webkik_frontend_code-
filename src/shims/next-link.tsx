import React from "react";
import { Link as RouterLink } from "react-router-dom";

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
    <RouterLink to={href} onClick={onClick} {...rest}>
      {children}
    </RouterLink>
  );
}
