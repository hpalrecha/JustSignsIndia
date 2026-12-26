import { useEffect } from "react";

export const PARTNER_PORTAL_URL = "https://erp.justsigns.co.in/";
export const PARTNER_APPLY_URL = "https://erp.justsigns.co.in/become-3m-select-partner/new";

export type Side = "distribution" | "manufacturing";
export const SIDES: Record<Side, { label: string; path: string }> = {
  distribution: { label: "Distribution", path: "/distribution" },
  manufacturing: { label: "Manufacturing", path: "/manufacturing" },
};

/** Every public page: its name, which side it belongs to, and its short menu label if it is in that side's menu. */
const PAGES: { path: string; name: string; side?: Side; menu?: string }[] = [
  { path: "/distribution", name: "Distribution overview", side: "distribution" },
  { path: "/distribution/automotive-films", name: "Automotive films", side: "distribution", menu: "Automotive films" },
  { path: "/distribution/architectural-films", name: "Architectural films", side: "distribution", menu: "Architectural films" },
  { path: "/distribution/signage-and-graphics", name: "Signage and graphics", side: "distribution", menu: "Signage and graphics" },
  { path: "/distribution/become-a-dealer", name: "Become a dealer", side: "distribution", menu: "Become a dealer" },
  { path: "/distribution/warranty-and-portal", name: "Warranty and partner portal", side: "distribution", menu: "Warranty and portal" },
  { path: "/products", name: "Full product list", side: "distribution" },
  { path: "/downloads", name: "Downloads", side: "distribution" },
  { path: "/warranty-claim", name: "Warranty claim", side: "distribution" },
  { path: "/manufacturing", name: "Manufacturing overview", side: "manufacturing" },
  { path: "/manufacturing/capabilities", name: "Capabilities", side: "manufacturing", menu: "Capabilities" },
  { path: "/manufacturing/oem-private-label-toll-coating", name: "OEM, private label and toll coating", side: "manufacturing", menu: "OEM and toll coating" },
  { path: "/manufacturing/product-development", name: "Product development process", side: "manufacturing", menu: "Development process" },
  { path: "/manufacturing/quality-and-testing", name: "Quality and testing", side: "manufacturing", menu: "Quality and testing" },
  { path: "/manufacturing/enquiry", name: "Manufacturing enquiry", side: "manufacturing" },
];

export const findPage = (path: string) => PAGES.find((p) => p.path === path);
export const sideMenu = (side: Side) => PAGES.filter((p) => p.side === side && p.menu);

/** Enquiry link that carries the page or product the visitor came from into the right form. */
export function enquiryHref(side: Side, topic?: string) {
  const params = new URLSearchParams();
  if (side === "distribution") params.set("division", "Distribution");
  if (topic) params.set("topic", topic);
  const query = params.toString();
  return `${side === "manufacturing" ? "/manufacturing/enquiry" : "/contact"}${query ? `?${query}` : ""}`;
}

function setMeta(selector: string, create: () => HTMLElement, attr: string, value: string) {
  let el = document.head.querySelector<HTMLElement>(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

/** Sets the page title, meta description and canonical URL for a public page. */
export function usePageMeta(title: string, description: string) {
  useEffect(() => {
    document.title = `${title} | Just Signs India`;
    setMeta('meta[name="description"]', () => Object.assign(document.createElement("meta"), { name: "description" }), "content", description);
    setMeta('link[rel="canonical"]', () => Object.assign(document.createElement("link"), { rel: "canonical" }), "href", window.location.origin + window.location.pathname);
  }, [title, description]);
}
