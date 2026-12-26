import { Link } from "wouter";
import { SIDES, enquiryHref, sideMenu, type Side } from "@/lib/site";

// Shared with the Manufacturing pages, so no 3M wording here.
export function SiteFooter() {
  const column = (side: Side) => (
    <div>
      <h4>{SIDES[side].label}</h4>
      <Link href={SIDES[side].path}>Overview</Link>
      {sideMenu(side).map((p) => <Link key={p.path} href={p.path}>{p.menu}</Link>)}
      <Link href={enquiryHref(side)}>{SIDES[side].label} enquiry</Link>
    </div>
  );
  return (
    <footer className="js-site js-footer">
      <div className="js-wrap js-footgrid">
        <div>
          <Link href="/" className="js-footerbrand">JUST SIGNS INDIA</Link>
          <p>
            Just Signs India Pvt. Ltd.<br />
            75, 1st Floor, Vanivilas Rd<br />
            Gandhi Bazaar, Basavanagudi<br />
            Bengaluru, Karnataka 560004
          </p>
          <a href="tel:+918043365954">080 4336 5954</a>
          <a href="mailto:hp@justsigns.co.in">hp@justsigns.co.in</a>
        </div>
        {column("distribution")}
        {column("manufacturing")}
        <div>
          <h4>Company</h4>
          <Link href="/">Home</Link>
          <Link href="/about">About us</Link>
          <Link href="/careers">Careers</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/downloads">Downloads</Link>
        </div>
      </div>
      <div className="js-wrap js-footbottom">© {new Date().getFullYear()} Just Signs India Pvt. Ltd. All rights reserved.</div>
    </footer>
  );
}
