"use client";

import { useRef, useState, useEffect, useCallback } from "react";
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
    text: "Called for a repair on a 40-degree day. They were here within the hour. Absolute lifesavers!",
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
      className="flex-shrink-0 w-[340px] bg-[#FAFAFA] border border-[#E5E5E5] p-6 mx-3 select-none"
    >
      <div className="flex gap-1 mb-3">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-[#010101] text-[#010101]" />
        ))}
      </div>
      <p className="text-[#010101] text-base leading-relaxed mb-4">
        &quot;{review.text}&quot;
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
  const scrollRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const animationRef = useRef(null);
  const positionRef = useRef(0);
  const speedRef = useRef(0.5);

  // Triple the reviews for seamless infinite loop
  const tripled = [...REVIEWS, ...REVIEWS, ...REVIEWS];

  const cardWidth = 340 + 24; // card width + margin
  const totalWidth = REVIEWS.length * cardWidth;

  // Continuous auto-scroll animation (never pauses on hover)
  const animate = useCallback(() => {
    if (!isDragging && scrollRef.current) {
      positionRef.current += speedRef.current;

      // Seamless reset: when we've scrolled past one full set, jump back
      if (positionRef.current >= totalWidth) {
        positionRef.current -= totalWidth;
      }

      scrollRef.current.style.transform = `translateX(-${positionRef.current}px)`;
    }
    animationRef.current = requestAnimationFrame(animate);
  }, [isDragging, totalWidth]);

  useEffect(() => {
    animationRef.current = requestAnimationFrame(animate);
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [animate]);

  // Drag handlers
  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.clientX);
    setScrollLeft(positionRef.current);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    const diff = startX - e.clientX;
    positionRef.current = scrollLeft + diff;

    // Keep within bounds for seamless loop
    if (positionRef.current < 0) {
      positionRef.current += totalWidth;
    } else if (positionRef.current >= totalWidth) {
      positionRef.current -= totalWidth;
    }

    if (scrollRef.current) {
      scrollRef.current.style.transform = `translateX(-${positionRef.current}px)`;
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Touch handlers
  const handleTouchStart = (e) => {
    setIsDragging(true);
    setStartX(e.touches[0].clientX);
    setScrollLeft(positionRef.current);
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    const diff = startX - e.touches[0].clientX;
    positionRef.current = scrollLeft + diff;

    if (positionRef.current < 0) {
      positionRef.current += totalWidth;
    } else if (positionRef.current >= totalWidth) {
      positionRef.current -= totalWidth;
    }

    if (scrollRef.current) {
      scrollRef.current.style.transform = `translateX(-${positionRef.current}px)`;
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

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
              "animate-fade-up"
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

      {/* Infinite scroll carousel with drag support */}
      <div
        className="relative overflow-hidden cursor-grab active:cursor-grabbing"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div
          ref={scrollRef}
          className="flex will-change-transform"
          style={{ transform: 'translateX(0px)' }}
        >
          {tripled.map((review, idx) => (
            <ReviewCard key={`${review.name}-${idx}`} review={review} />
          ))}
        </div>
      </div>
    </section>
  );
}
