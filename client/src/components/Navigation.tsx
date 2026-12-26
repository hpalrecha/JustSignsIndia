import { useState } from "react";
import { Link, useLocation } from "wouter";
import logoImage from "@assets/site/logo.png";
import { SIDES, enquiryHref, findPage, sideMenu, type Side } from "@/lib/site";

const COMMON = [
  { path: "/", label: "Home" },
  { path: "/about", label: "About us" },
  { path: "/careers", label: "Careers" },
  { path: "/contact", label: "Contact" },
];

const slug = (s: string) => s.toLowerCase().replace(/\s+/g, "-");

/** The switch stays on top of every page; the menu below it follows the side the visitor is on. */
export function Navigation() {
  const [location] = useLocation();
  const [open, setOpen] = useState(false);
  const page = findPage(location);
  const side = page?.side;
  const close = () => setOpen(false);
  const current = (path: string) => (location === path || (path === "/careers" && location.startsWith("/careers/")) ? "page" : undefined);

  const commonLinks = (className?: string) =>
    COMMON.map((c) => (
      <Link key={c.path} href={c.path} onClick={close} className={className} aria-current={current(c.path)} data-testid={`link-nav-${slug(c.label)}`}>{c.label}</Link>
    ));

  return (
    <div className="js-headerwrap" data-side={side}>
      <div className="js-site js-topbar">
        <div className="js-wrap js-topflex">
          <nav className="js-switch" aria-label="Choose Distribution or Manufacturing">
            {(Object.keys(SIDES) as Side[]).map((s) => (
              <Link key={s} href={SIDES[s].path} onClick={close} aria-current={side === s ? "true" : undefined} data-testid={`link-switch-${s}`}>{SIDES[s].label}</Link>
            ))}
          </nav>
          {side && <nav className="js-toplinks" aria-label="Company">{commonLinks()}</nav>}
        </div>
      </div>
      <header className="js-site js-header">
        <div className="js-wrap js-nav">
          <Link href="/" onClick={close} className="js-logo" aria-label="Just Signs India home" data-testid="link-home">
            <img src={logoImage} alt="Just Signs India" />
          </Link>
          <button type="button" className="js-menutoggle" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)} data-testid="button-mobile-menu">
            {open ? "Close" : "Menu"}
          </button>
          <nav id="site-nav" aria-label={side ? SIDES[side].label : "Main"} className={`js-navlinks${open ? " is-open" : ""}`}>
            {side ? (
              <>
                {sideMenu(side).map((p) => (
                  <Link key={p.path} href={p.path} onClick={close} aria-current={current(p.path)} data-testid={`link-nav-${slug(p.menu!)}`}>{p.menu}</Link>
                ))}
                <span className="js-menuonly">{commonLinks()}</span>
                <Link
                  href={enquiryHref(side, page && page.path !== SIDES[side].path && page.path !== "/manufacturing/enquiry" ? page.name : undefined)}
                  onClick={close}
                  className="js-btn js-btn-primary"
                  data-testid="link-nav-enquire"
                >
                  Enquire
                </Link>
              </>
            ) : (
              commonLinks()
            )}
          </nav>
        </div>
      </header>
    </div>
  );
}
