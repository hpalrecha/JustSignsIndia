import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import logoImage from "@assets/logo.png";
import { ScrollingTicker } from "./ScrollingTicker";

export function Navigation() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About Us" },
    { path: "/products", label: "Products" },
    { path: "/blog", label: "Blog" },
    { path: "/downloads", label: "Downloads" },
    { path: "/warranty-claim", label: "Warranty Claim" },
    { path: "/careers", label: "Careers" },
    { path: "/contact", label: "Contact Us" },
  ];

  const partnerUrl = "https://erp.justsigns.co.in/become-3m-select-partner/new";

  return (
    <>
      <ScrollingTicker />
      <nav className="sticky top-0 z-50 bg-background border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link 
            href="/" 
            className="flex items-center hover-elevate px-3 py-2 rounded-md" 
            data-testid="link-home"
          >
            <img 
              src={logoImage} 
              alt="Just Signs India" 
              className="h-12 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link 
                key={item.path} 
                href={item.path}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  location === item.path
                    ? "text-primary font-semibold"
                    : "text-foreground hover:text-primary"
                }`}
                data-testid={`link-nav-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={partnerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-md text-sm font-semibold text-primary hover:bg-primary/10 transition-colors"
              data-testid="link-nav-become-partner"
            >
              Become 3M Partner
            </a>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 space-y-1">
            {navItems.map((item) => (
              <Link 
                key={item.path} 
                href={item.path}
                className={`block px-4 py-3 rounded-md text-sm font-medium ${
                  location === item.path
                    ? "bg-primary/10 text-primary font-semibold"
                    : "text-foreground hover:bg-accent"
                }`}
                onClick={() => setMobileMenuOpen(false)}
                data-testid={`link-mobile-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={partnerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block px-4 py-3 rounded-md text-sm font-semibold text-primary hover:bg-primary/10"
              onClick={() => setMobileMenuOpen(false)}
              data-testid="link-mobile-become-partner"
            >
              Become 3M Partner
            </a>
          </div>
        )}
      </div>
    </nav>
    </>
  );
}
