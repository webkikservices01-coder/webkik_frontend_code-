import { useLocation, useNavigate, useSearchParams as useRRSearchParams, useParams } from "react-router-dom";

// Internal links use trailing slashes ("/seo/") to match the canonical URLs and the host's
// redirect rules, so strip it here: code can compare against plain "/seo".
export function usePathname(): string {
  const { pathname } = useLocation();
  return pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
}

export function useRouter() {
  const navigate = useNavigate();
  return {
    push: (href: string) => navigate(href),
    replace: (href: string) => navigate(href, { replace: true }),
    back: () => navigate(-1),
    forward: () => navigate(1),
    refresh: () => {},
  };
}

export function useSearchParams() {
  const [params] = useRRSearchParams();
  return params;
}

export { useParams };
