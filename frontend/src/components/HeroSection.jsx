import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import { ArrowRight, Star, Shield, Clock, Users } from "lucide-react";
import { useScrollReveal } from "../hooks/useScrollReveal";

const TRUST_BADGES = [
  { icon: Star, label: "50+ Google Reviews" },
  { icon: Shield, label: "Fully Licensed" },
  { icon: Clock, label: "24/7 Emergency" },
  { icon: Users, label: "Family Owned" },
];

export default function HeroSection() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section
      data-testid="hero-section"
      className="relative min-h-screen flex items-center bg-[#FAFAFA] pt-20 overflow-hidden"
    >
      {/* Desktop video - right side */}
      <div className="absolute top-0 right-0 w-[45%] h-full hidden lg:flex items-center justify-center bg-[#F5F5F5]">
        <video
          autoPlay
          loop
          muted
          playsInline
          data-testid="hero-video"
          poster="/images/owner-with-aircon.webp"
          className="w-full h-full object-contain"
        >
          <source src="/images/hero-video.mp4" type="video/mp4" />
        </video>
      </div>

      <div ref={ref} className="relative max-w-7xl mx-auto px-4 md:px-8 w-full py-16 md:py-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            {/* Overline */}
            <p
              className={`text-xs tracking-[0.2em] uppercase font-bold text-[#010101]/60 mb-6 ${
                isVisible ? "animate-fade-up" : "opacity-0"
              }`}
            >
              South West WA's Trusted AC Experts
            </p>

            {/* Headline */}
            <h1
              className={`font-heading font-black text-5xl sm:text-6xl lg:text-7xl tracking-tighter text-[#010101] leading-[0.95] mb-6 ${
                isVisible ? "animate-fade-up stagger-1" : "opacity-0"
              }`}
            >
              Your Climate,
              <br />
              Perfected.
            </h1>

            {/* Subheading */}
            <p
              className={`text-base md:text-lg text-[#010101]/70 leading-relaxed max-w-xl mb-8 ${
                isVisible ? "animate-fade-up stagger-2" : "opacity-0"
              }`}
            >
              Local, family-run air conditioning experts. From installation to emergency repairs,
              we keep homes and businesses comfortable across Bunbury, Margaret River, and the entire South West.
            </p>

            {/* CTAs */}
            <div
              className={`flex flex-col sm:flex-row gap-4 mb-12 ${
                isVisible ? "animate-fade-up stagger-3" : "opacity-0"
              }`}
            >
              <Link to="/contact">
                <Button
                  data-testid="hero-cta-quote"
                  className="cta-btn bg-[#010101] text-[#FAFAFA] hover:bg-[#010101]/90 font-medium px-8 py-6 text-base"
                >
                  Get a Free Quote
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <a href="tel:+61407719208">
                <Button
                  data-testid="hero-cta-call"
                  variant="outline"
                  className="cta-btn border-[#010101] text-[#010101] hover:bg-[#010101] hover:text-[#FAFAFA] font-medium px-8 py-6 text-base"
                >
                  Call Now
                </Button>
              </a>
            </div>

            {/* Trust Badges */}
            <div
              className={`grid grid-cols-2 sm:grid-cols-4 gap-4 ${
                isVisible ? "animate-fade-up stagger-4" : "opacity-0"
              }`}
            >
              {TRUST_BADGES.map((badge) => (
                <div
                  key={badge.label}
                  data-testid={`trust-badge-${badge.label.toLowerCase().replace(/[\s+]/g, '-')}`}
                  className="flex items-center gap-2 text-[#010101]/80"
                >
                  <badge.icon className="w-4 h-4 flex-shrink-0" />
                  <span className="text-xs font-medium">{badge.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right side: Video for mobile/tablet */}
          <div className="lg:col-span-5 lg:hidden">
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
              <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              >
                <source src="/images/hero-video.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
