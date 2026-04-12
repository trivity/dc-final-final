import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "./ui/button";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";
import { Menu, Phone } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <header
      data-testid="navbar"
      className="fixed top-0 left-0 right-0 z-50 glass-header bg-[#FAFAFA]/80 border-b border-[#E5E5E5]"
    >
      <nav className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between h-16 md:h-20">
        <Link
          to="/"
          data-testid="nav-logo"
          className="flex items-center"
        >
          <img
            src="/images/logo-nav.png"
            alt="DG Air Southwest"
            className="h-10 md:h-14 w-auto invert"
          />
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              data-testid={`nav-link-${link.label.toLowerCase()}`}
              className={`text-sm font-medium tracking-wide transition-colors hover:text-[#010101] ${
                location.pathname === link.href
                  ? "text-[#010101]"
                  : "text-[#010101]/60"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <a
            href="tel:+61407719208"
            data-testid="nav-phone"
            className="flex items-center gap-2 text-sm font-medium text-[#010101]"
          >
            <Phone className="w-4 h-4" />
            0407 719 208
          </a>
          <Link to="/contact">
            <Button
              data-testid="nav-cta-quote"
              className="cta-btn bg-[#010101] text-[#FAFAFA] hover:bg-[#010101]/90 font-medium px-6"
            >
              Get a Free Quote
            </Button>
          </Link>
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon" data-testid="nav-mobile-toggle">
              <Menu className="w-6 h-6 text-[#010101]" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="bg-[#FAFAFA] border-[#E5E5E5]">
            <div className="flex flex-col gap-6 mt-10">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setOpen(false)}
                  data-testid={`nav-mobile-link-${link.label.toLowerCase()}`}
                  className="text-lg font-medium text-[#010101] font-heading"
                >
                  {link.label}
                </Link>
              ))}
              <a
                href="tel:+61407719208"
                className="flex items-center gap-2 text-lg font-medium text-[#010101]"
              >
                <Phone className="w-5 h-5" />
                0407 719 208
              </a>
              <Link to="/contact" onClick={() => setOpen(false)}>
                <Button
                  data-testid="nav-mobile-cta"
                  className="w-full bg-[#010101] text-[#FAFAFA] font-medium"
                >
                  Get a Free Quote
                </Button>
              </Link>
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
}
