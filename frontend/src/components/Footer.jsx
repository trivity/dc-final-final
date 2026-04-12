import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";
import { Separator } from "./ui/separator";

export default function Footer() {
  return (
    <footer data-testid="footer" className="bg-[#010101] text-[#FAFAFA]">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-5">
            <img
              src="/images/logo-text.png"
              alt="DG Air Southwest"
              className="h-14 md:h-20 w-auto mb-6"
            />
            <p className="text-[#FAFAFA]/70 text-base leading-relaxed max-w-sm">
              Your local, family-run air conditioning experts serving the South West of Western Australia.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="font-heading font-bold text-sm tracking-[0.15em] uppercase mb-6 text-[#FAFAFA]/50">
              Navigation
            </h3>
            <div className="flex flex-col gap-3">
              {[
                { href: "/", label: "Home" },
                { href: "/services", label: "Services" },
                { href: "/about", label: "About Us" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  data-testid={`footer-link-${link.label.toLowerCase().replace(/\s/g, '-')}`}
                  className="text-[#FAFAFA]/70 hover:text-[#FAFAFA] transition-colors text-base"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div className="md:col-span-4">
            <h3 className="font-heading font-bold text-sm tracking-[0.15em] uppercase mb-6 text-[#FAFAFA]/50">
              Get in Touch
            </h3>
            <div className="flex flex-col gap-4">
              <a
                href="tel:+61407719208"
                data-testid="footer-phone"
                className="flex items-center gap-3 text-[#FAFAFA]/70 hover:text-[#FAFAFA] transition-colors"
              >
                <Phone className="w-4 h-4 flex-shrink-0" />
                0407 719 208
              </a>
              <a
                href="mailto:dgairsw@gmail.com"
                data-testid="footer-email"
                className="flex items-center gap-3 text-[#FAFAFA]/70 hover:text-[#FAFAFA] transition-colors"
              >
                <Mail className="w-4 h-4 flex-shrink-0" />
                dgairsw@gmail.com
              </a>
              <div className="flex items-start gap-3 text-[#FAFAFA]/70">
                <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>1/5 Mummery Crescent,<br />East Bunbury, WA 6230</span>
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-10 bg-[#FAFAFA]/10" />

        {/* Bottom Row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-[#FAFAFA]/40">
            &copy; {new Date().getFullYear()} DG Air Southwest. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="https://www.instagram.com/dgairsouthwest/"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="footer-instagram"
              className="text-[#FAFAFA]/50 hover:text-[#FAFAFA] transition-colors text-sm font-medium"
            >
              Instagram
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=100092355480230"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="footer-facebook"
              className="text-[#FAFAFA]/50 hover:text-[#FAFAFA] transition-colors text-sm font-medium"
            >
              Facebook
            </a>
            <a
              href="https://www.google.com/search?q=DG+Air+South+West+Bunbury+reviews"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="footer-google-reviews"
              className="text-[#FAFAFA]/50 hover:text-[#FAFAFA] transition-colors text-sm font-medium"
            >
              Google Reviews
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
