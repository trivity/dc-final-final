"use client";

import { useScrollReveal } from "../hooks/useScrollReveal";

export default function QuoteForm({ variant = "default" }) {
  const [ref, isVisible] = useScrollReveal();
  const isDark = variant === "dark";

  return (
    <section
      data-testid="quote-form-section"
      ref={ref}
      className={`py-16 md:py-24 ${isDark ? "bg-[#010101]" : "bg-[#F5F5F5]"}`}
    >
      <div className="max-w-3xl mx-auto px-4 md:px-8">
        <p
          className={`text-xs tracking-[0.2em] uppercase font-bold mb-4 ${
            isDark ? "text-[#FAFAFA]/60" : "text-[#010101]/60"
          }`}
        >
          Free Estimate
        </p>
        <h2
          className={`font-heading font-bold text-3xl md:text-4xl tracking-tight mb-8 ${
            isDark ? "text-[#FAFAFA]" : "text-[#010101]"
          } ${"animate-fade-up"}`}
        >
          Get Your Free Quote
        </h2>

        <div className="w-full overflow-hidden rounded-none">
          <iframe
            src="https://my.fergus.com/contact/c4bacc5d-026a-4abc-b1cf-a7deffe9998c"
            width="100%"
            height="1300"
            frameBorder="0"
            style={{ border: 0, overflow: "hidden" }}
            title="Enquiry Form"
          />
        </div>
      </div>
    </section>
  );
}
