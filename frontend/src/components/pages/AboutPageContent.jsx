"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { ArrowRight, Heart, MapPin, Wrench, Trophy, Users, ThumbsUp } from "lucide-react";

const VALUES = [
  { icon: Heart, title: "Family-Run", text: "Owner-operated by Dylan Giancono. When you call, you talk to the person doing the work." },
  { icon: MapPin, title: "Locally Based", text: "Based in Bunbury. We know the South West climate and conditions better than anyone." },
  { icon: Wrench, title: "Hands-On", text: "No subcontractors. No shortcuts. We do the work ourselves, every single time." },
  { icon: Trophy, title: "Community", text: "Proud sponsors of local sport. We're invested in the community we serve." },
  { icon: ThumbsUp, title: "Trusted", text: "Over 50 five-star Google reviews from real customers across the South West." },
  { icon: Users, title: "All Customers", text: "Residential, commercial, strata, builders, and real estate. We service everyone." },
];

export default function AboutPageContent() {
  const [ref, isVisible] = useScrollReveal();
  const [valuesRef, valuesVisible] = useScrollReveal();

  return (
    <div data-testid="about-page" className="pt-20">
      <section className="bg-[#010101] text-[#FAFAFA] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <p className="text-xs tracking-[0.2em] uppercase font-bold text-[#FAFAFA]/60 mb-4">About Us</p>
          <h1 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl tracking-tighter leading-tight">
            Local expertise.<br />Honest service.
          </h1>
        </div>
      </section>

      <section ref={ref} className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
            <div className="md:col-span-5">
              <div className="aspect-[3/4] overflow-hidden">
                <img src="https://assets.cdn.filesafe.space/a5lR91bw2BEdJAXhXwA8/media/69daedbb982fd67a35789f8d.webp" alt="DG Air Southwest team" className="w-full h-full object-cover" />
              </div>
            </div>
            <div className={`md:col-span-7 ${"animate-fade-up"}`}>
              <h2 className="font-heading font-bold text-3xl md:text-4xl tracking-tight text-[#010101] mb-6">
                Built on trust, driven by service.
              </h2>
              <div className="flex flex-col gap-4 text-[#010101]/80 text-base md:text-lg leading-relaxed">
                <p>DG South West Air delivers professional air conditioning solutions for homes and commercial spaces throughout Bunbury and the South West. Known for quality workmanship, honest advice, and reliable service, we support our clients with tailored solutions across installation, servicing, and repairs.</p>
                <p>We work with split systems, evaporative coolers, and ducted air conditioning, helping customers create comfortable, efficient spaces with the right system for their property. With local knowledge and a practical approach, we focus on delivering dependable results and long-term value — not just a quick fix.</p>
              </div>
              <Link href="/contact" className="inline-block mt-8">
                <Button data-testid="about-cta-quote" className="cta-btn bg-[#010101] text-[#FAFAFA] hover:bg-[#010101]/90 font-medium px-6 rounded-none">
                  Work With Us <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section ref={valuesRef} className="bg-[#F5F5F5] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <p className="text-xs tracking-[0.2em] uppercase font-bold text-[#010101]/60 mb-4">Why Choose Us</p>
          <h2 className={`font-heading font-bold text-3xl md:text-4xl tracking-tight text-[#010101] mb-12 ${"animate-fade-up"}`}>
            What sets us apart
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {VALUES.map((value, idx) => (
              <div key={value.title} data-testid={`value-card-${value.title.toLowerCase().replace(/[\s-]/g, '-')}`}
                className={`bg-[#FAFAFA] border border-[#E5E5E5] p-6 ${`animate-fade-up stagger-${idx + 1}`}`}>
                <value.icon className="w-6 h-6 text-[#010101] mb-4" />
                <h3 className="font-heading font-bold text-lg text-[#010101] mb-2">{value.title}</h3>
                <p className="text-sm text-[#010101]/70 leading-relaxed">{value.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
