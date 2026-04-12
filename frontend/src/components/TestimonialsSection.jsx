"use client";


import { Star } from "lucide-react";
import { useScrollReveal } from "../hooks/useScrollReveal";

const REVIEWS = [
  {
    name: "Sarah M.",
    location: "Bunbury",
    text: "Dylan and the team installed our new split system in a day. Professional, clean, and great value. Highly recommend!",
  },
  {
    name: "Mark T.",
    location: "Eaton",
    text: "Called for an emergency repair on a 40-degree day. They were here within the hour. Absolute lifesavers!",
  },
  {
    name: "Lisa K.",
    location: "Margaret River",
    text: "Best AC service in the South West. Family business that actually cares about their customers.",
  },
  {
    name: "James P.",
    location: "Dalyellup",
    text: "Had our ducted system serviced. On time, fair pricing, and explained everything clearly. Will use again.",
  },
  {
    name: "Rachel H.",
    location: "Bunbury",
    text: "DG Air Southwest fitted our office with a new system. The whole team was impressed with the professionalism.",
  },
  {
    name: "Tom W.",
    location: "Collie",
    text: "Prompt, reliable, and they even cleaned up after themselves! Can't ask for more than that.",
  },
];

function ReviewCard({ review }) {
  return (
    <div
      data-testid={`review-card-${review.name.replace(/\s/g, '-').toLowerCase()}`}
      className="flex-shrink-0 w-[340px] bg-[#FAFAFA] border border-[#E5E5E5] p-6 mx-3"
    >
      <div className="flex gap-1 mb-3">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-[#010101] text-[#010101]" />
        ))}
      </div>
      <p className="text-[#010101] text-base leading-relaxed mb-4">
        "{review.text}"
      </p>
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-[#010101] flex items-center justify-center text-[#FAFAFA] text-xs font-bold">
          {review.name.charAt(0)}
        </div>
        <div>
          <p className="text-sm font-medium text-[#010101]">{review.name}</p>
          <p className="text-xs text-[#010101]/60">{review.location}</p>
        </div>
      </div>
    </div>
  );
}

export default function TestimonialsSection() {
  const [ref, isVisible] = useScrollReveal();
  const doubled = [...REVIEWS, ...REVIEWS];

  return (
    <section
      data-testid="testimonials-section"
      ref={ref}
      className="bg-[#F5F5F5] py-16 md:py-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 mb-10">
        <p className="text-xs tracking-[0.2em] uppercase font-bold text-[#010101]/60 mb-4">
          What Our Customers Say
        </p>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <h2
            className={`font-heading font-bold text-3xl md:text-4xl tracking-tight text-[#010101] ${
              isVisible ? "animate-fade-up" : "opacity-0"
            }`}
          >
            50+ Five-Star Reviews
          </h2>
          <a
            href="https://www.google.com/search?q=DG+Air+South+West+Bunbury+reviews"
            target="_blank"
            rel="noopener noreferrer"
            data-testid="testimonials-google-link"
            className="text-sm font-medium text-[#010101]/60 hover:text-[#010101] transition-colors underline underline-offset-4"
          >
            View all on Google
          </a>
        </div>
      </div>

      {/* Marquee */}
      <div className="relative">
        <div className="flex marquee-track animate-marquee">
          {doubled.map((review, idx) => (
            <ReviewCard key={`${review.name}-${idx}`} review={review} />
          ))}
        </div>
      </div>
    </section>
  );
}
