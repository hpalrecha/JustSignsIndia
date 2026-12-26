import type { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { Navigation } from "@/components/Navigation";
import { SiteFooter } from "@/components/SiteFooter";
import { SIDES, findPage } from "@/lib/site";

/** Building blocks for the public corporate pages. Styles live in site.css. */

export function SiteLayout({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return (
    <>
      <Navigation />
      <main className="js-site js-main" data-side={findPage(location)?.side}>{children}</main>
      <SiteFooter />
    </>
  );
}

/** Shows someone who lands on an inside page which side they are on, with a way back Home. */
export function Breadcrumbs() {
  const [location] = useLocation();
  const page = findPage(location);
  if (!page?.side) return null;
  const side = SIDES[page.side];
  return (
    <nav className="js-crumbs" aria-label="Breadcrumb">
      <Link href="/">Home</Link>
      {page.path === side.path ? <span aria-current="page">{side.label}</span> : <><Link href={side.path}>{side.label}</Link><span aria-current="page">{page.name}</span></>}
    </nav>
  );
}

/** Reminder of details still needed. Visible on localhost only; never included in the live site. */
export function ToAdd({ children }: { children: ReactNode }) {
  return import.meta.env.DEV ? <p className="js-toadd"><strong>To add before launch:</strong> {children}</p> : null;
}

export function Btn({ href, kind = "primary", children }: { href: string; kind?: "primary" | "secondary" | "light"; children: ReactNode }) {
  const className = `js-btn js-btn-${kind}`;
  if (/^https?:/.test(href)) return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
  if (href.startsWith("#")) return <a className={className} href={href}>{children}</a>;
  return <Link className={className} href={href}>{children}</Link>;
}

export function Hero({ title, body, actions, image, alt, focus, stock }: { title: string; body?: string; actions?: ReactNode; image: string; alt: string; focus?: string; stock?: boolean }) {
  return (
    <section className="js-hero">
      <div className="js-wrap js-hero-grid">
        <div>
          <Breadcrumbs />
          <h1>{title}</h1>
          {body && <p>{body}</p>}
          {actions && <div className="js-actions">{actions}</div>}
        </div>
        <figure>
          <div className="js-hero-image"><img src={image} alt={alt} style={{ objectPosition: focus }} /></div>
          {stock && <StockNote />}
        </figure>
      </div>
    </section>
  );
}

/** Shown under licensed stock photos so they are not mistaken for our own facility. Remove once real photos are in place. */
export function StockNote() {
  return <figcaption className="js-stocknote">Representative image</figcaption>;
}

/** Text-only hero for inner pages. */
export function PageHero({ title, body, testId }: { title: string; body: string; testId: string }) {
  const [location] = useLocation();
  return (
    <section className="js-site js-hero js-hero-text" data-side={findPage(location)?.side}>
      <div className="js-wrap">
        <Breadcrumbs />
        <h1 data-testid={`text-${testId}-hero-title`}>{title}</h1>
        <p data-testid={`text-${testId}-hero-subtitle`}>{body}</p>
      </div>
    </section>
  );
}

export function Intro({ title, body }: { title: string; body?: string }) {
  return (
    <div className="js-intro">
      <h2>{title}</h2>
      {body && <p>{body}</p>}
    </div>
  );
}

export function Section({ id, soft, children }: { id?: string; soft?: boolean; children: ReactNode }) {
  return <section id={id} className={`js-section${soft ? " js-soft" : ""}`}><div className="js-wrap">{children}</div></section>;
}

export type CardItem = { title: string; body: string };

export function CardGrid({ items, columns = 3 }: { items: CardItem[]; columns?: 2 | 3 }) {
  return (
    <div className={`js-grid${columns}`}>
      {items.map((item) => (
        <article className="js-card" key={item.title}>
          <h3>{item.title}</h3>
          <p>{item.body}</p>
        </article>
      ))}
    </div>
  );
}

export function Cta({ title, body, href, label }: { title: string; body: string; href: string; label: string }) {
  return (
    <section className="js-cta">
      <div className="js-wrap js-cta-inner">
        <div><h2>{title}</h2><p>{body}</p></div>
        <Btn href={href} kind="light">{label}</Btn>
      </div>
    </section>
  );
}

export type LinkCardItem = { title: string; body: string; href: string; label: string; image?: string; alt?: string; focus?: string };

/** Cards that each lead to a page. */
export function LinkCards({ items, columns = 3 }: { items: LinkCardItem[]; columns?: 2 | 3 }) {
  return (
    <div className={`js-grid${columns}`}>
      {items.map((c) => (
        <article className={`js-card${c.image ? " js-product" : ""}`} key={c.title}>
          {c.image && <img src={c.image} alt={c.alt} style={{ objectPosition: c.focus }} loading="lazy" />}
          <div>
            <h3>{c.title}</h3>
            <p>{c.body}</p>
            <Btn href={c.href} kind="secondary">{c.label}</Btn>
          </div>
        </article>
      ))}
    </div>
  );
}
