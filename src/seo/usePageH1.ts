import { useLocation } from "react-router-dom";
import { getH1 } from "./meta";

/** H1 text (+ highlighted keyword) for the current route, from src/seo/page-copy.json. */
export function usePageH1() {
  return getH1(useLocation().pathname);
}
