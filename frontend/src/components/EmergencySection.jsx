"use client";


import { Phone, Clock } from "lucide-react";
import { Button } from "./ui/button";
import { useScrollReveal } from "../hooks/useScrollReveal";

export default function EmergencySection() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section
      data-testid="emergency-section"
      ref={ref}
      className="bg-[#010101] text-[#FAFAFA] py-16 md:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />
              <p className="text-xs tracking-[0.2em] uppercase font-bold text-[#FAFAFA]/60">
                24/7 Emergency Callout
              </p>
            </div>
            <h2
              className={`font-heading font-black text-3xl md:text-5xl tracking-tight mb-4 leading-tight ${
                isVisible ? "animate-fade-up" : "opacity-0"
              }`}
            >
              When your AC breaks down
              <br className="hidden sm:block" />
              at 2am, we answer.
            </h2>
            <p
              className={`text-[#FAFAFA]/70 text-base md:text-lg leading-relaxed max-w-xl ${
                isVisible ? "animate-fade-up stagger-1" : "opacity-0"
              }`}
            >
              South West summers are unforgiving. Don't suffer through the heat.
              Our emergency team is on standby around the clock to get your system running again.
            </p>
          </div>

          <div className="md:col-span-4 flex flex-col gap-4">
            <a href="tel:+61407719208" className="block">
              <Button
                data-testid="emergency-call-btn"
                className="cta-btn w-full bg-[#FAFAFA] text-[#010101] hover:bg-[#FAFAFA]/90 font-medium px-8 py-6 text-base"
              >
                <Phone className="w-4 h-4 mr-2" />
                Call Now: 0407 719 208
              </Button>
            </a>
            <div className="flex items-center gap-2 text-[#FAFAFA]/50 text-sm justify-center">
              <Clock className="w-4 h-4" />
              <span>Average response time: under 1 hour</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
