import { Link } from "wouter";

/** Compact footer for inner pages (careers). */
export function SiteFooter() {
  return (
    <footer className="mt-16 bg-muted/50 py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 text-sm text-muted-foreground sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <p>© {new Date().getFullYear()} Just Signs India Pvt. Ltd. · Master Distributor of 3M Films across India</p>
        <div className="flex gap-5">
          <Link href="/about" className="hover:text-primary">About</Link>
          <Link href="/careers" className="hover:text-primary">Careers</Link>
          <Link href="/contact" className="hover:text-primary">Contact</Link>
        </div>
      </div>
    </footer>
  );
}
