import { useEffect } from "react";
import { useLocation } from "wouter";

// Back/forward keeps the browser's own scroll position; every other navigation starts at the top or at the #section.
let restoring = false;
window.addEventListener("popstate", () => { restoring = true; }, true);

export function ScrollManager() {
  const [location] = useLocation();
  useEffect(() => {
    if (restoring) {
      restoring = false;
      return;
    }
    const target = window.location.hash && document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView({ behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [location]);
  return null;
}
