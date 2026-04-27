"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "./ui/button";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";
import { Menu, Phone, ChevronDown } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  {
    href: "/services",
    label: "Services",
    dropdown: [
      { href: "/services#installation", label: "Installation" },
      { href: "/services#repairs", label: "Repairs" },
      { href: "/services#maintenance", label: "Maintenance" },
      { href: "/services#ducted", label: "Ducted Systems" },
      { href: "/services#airtouch5", label: "AirTouch 5" },
    ],
  },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header
      data-testid="navbar"
      className="fixed top-0 left-0 right-0 z-50 glass-header bg-[#FAFAFA]/80 border-b border-[#E5E5E5]"
    >
      <nav className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between h-16 md:h-20">
        <Link
          href="/"
          data-testid="nav-logo"
          className="font-heading font-black text-xl md:text-2xl text-[#010101] tracking-tight"
        >
          DG Air Southwest
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) =>
            link.dropdown ? (
              <div
                key={link.href}
                className="relative group"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <Link
                  href={link.href}
                  data-testid={`nav-link-${link.label.toLowerCase()}`}
                  className={`flex items-center gap-1 text-sm font-medium tracking-wide transition-colors hover:text-[#010101] ${
                    pathname === link.href || pathname.startsWith("/services")
                      ? "text-[#010101]"
                      : "text-[#010101]/60"
                  }`}
                >
                  {link.label}
                  <ChevronDown className={`w-3 h-3 transition-transform ${servicesOpen ? "rotate-180" : ""}`} />
                </Link>
                {servicesOpen && (
                  <div className="absolute top-full left-0 pt-2 z-50">
                    <div className="bg-[#FAFAFA] border border-[#E5E5E5] shadow-lg min-w-[200px]">
                      {link.dropdown.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          data-testid={`nav-dropdown-${item.label.toLowerCase().replace(/\s/g, '-')}`}
                          className="block px-4 py-3 text-sm text-[#010101]/70 hover:text-[#010101] hover:bg-[#F5F5F5] transition-colors border-b border-[#E5E5E5] last:border-b-0"
                          onClick={() => setServicesOpen(false)}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                data-testid={`nav-link-${link.label.toLowerCase()}`}
                className={`text-sm font-medium tracking-wide transition-colors hover:text-[#010101] ${
                  pathname === link.href ? "text-[#010101]" : "text-[#010101]/60"
                }`}
              >
                {link.label}
              </Link>
            )
          )}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <a href="tel:+61407719208" data-testid="nav-phone" className="flex items-center gap-2 text-sm font-medium text-[#010101]">
            <Phone className="w-4 h-4" />
            +61407719208
          </a>
          <Link href="/contact">
            <Button data-testid="nav-cta-quote" className="cta-btn bg-[#010101] text-[#FAFAFA] hover:bg-[#010101]/90 font-medium px-6">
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
              {NAV_LINKS.map((link) =>
                link.dropdown ? (
                  <div key={link.href} className="flex flex-col gap-2">
                    <Link href={link.href} onClick={() => setOpen(false)}
                      data-testid={`nav-mobile-link-${link.label.toLowerCase()}`}
                      className="text-lg font-medium text-[#010101] font-heading">
                      {link.label}
                    </Link>
                    <div className="pl-4 flex flex-col gap-2 border-l-2 border-[#E5E5E5]">
                      {link.dropdown.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setOpen(false)}
                          className="text-sm text-[#010101]/60 hover:text-[#010101] transition-colors"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link key={link.href} href={link.href} onClick={() => setOpen(false)}
                    data-testid={`nav-mobile-link-${link.label.toLowerCase()}`}
                    className="text-lg font-medium text-[#010101] font-heading">
                    {link.label}
                  </Link>
                )
              )}
              <a href="tel:+61407719208" className="flex items-center gap-2 text-lg font-medium text-[#010101]">
                <Phone className="w-5 h-5" /> +61407719208
              </a>
              <Link href="/contact" onClick={() => setOpen(false)}>
                <Button data-testid="nav-mobile-cta" className="w-full bg-[#010101] text-[#FAFAFA] font-medium">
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
