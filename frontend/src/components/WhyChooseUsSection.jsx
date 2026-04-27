"use client";

import { useScrollReveal } from "../hooks/useScrollReveal";
import { Heart, MapPin, Wrench, Trophy, Users, ThumbsUp } from "lucide-react";

const VALUES = [
  { icon: Heart, title: "Family-Run", text: "Owner-operated by Dylan Giancono. When you call, you talk to the person doing the work." },
  { icon: MapPin, title: "Locally Based", text: "Based in Bunbury. We know the South West climate and conditions better than anyone." },
  { icon: Wrench, title: "Hands-On", text: "No subcontractors. No shortcuts. We do the work ourselves, every single time." },
  { icon: Trophy, title: "Community", text: "Proud sponsors of local sport. We're invested in the community we serve." },
  { icon: ThumbsUp, title: "Trusted", text: "Over 50 five-star Google reviews from real customers across the South West." },
  { icon: Users, title: "All Customers", text: "Residential, commercial, strata, builders, and real estate. We service everyone." },
];

export default function WhyChooseUsSection() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section ref={ref} data-testid="why-choose-us-section" className="bg-[#F5F5F5] py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <p className="text-xs tracking-[0.2em] uppercase font-bold text-[#010101]/60 mb-4">Why Choose Us</p>
        <h2 className={`font-heading font-bold text-3xl md:text-4xl tracking-tight text-[#010101] mb-12 ${"animate-fade-up"}`}>
          What sets us apart
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {VALUES.map((value, idx) => (
            <div key={value.title} data-testid={`why-card-${value.title.toLowerCase().replace(/[\s-]/g, '-')}`}
              className={`bg-[#FAFAFA] border border-[#E5E5E5] p-6 ${`animate-fade-up stagger-${idx + 1}`}`}>
              <value.icon className="w-6 h-6 text-[#010101] mb-4" />
              <h3 className="font-heading font-bold text-lg text-[#010101] mb-2">{value.title}</h3>
              <p className="text-sm text-[#010101]/70 leading-relaxed">{value.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
