"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useScrollReveal } from "../hooks/useScrollReveal";

const SERVICES = [
  {
    id: "installation",
    title: "AC Installation",
    description: "New systems fitted right, the first time. Split, multi-split, and ducted solutions for any space.",
    image: "/images/harder-work.jpg",
    alt: "DG Air Southwest technician installing air conditioning system in Bunbury WA",
    span: "md:col-span-7",
  },
  {
    id: "repairs",
    title: "AC Repairs",
    description: "Fast diagnosis. Lasting fixes. We get your comfort back on track.",
    image: "/images/aircon-working.webp",
    alt: "Air conditioning repair service in Bunbury South West WA",
    span: "md:col-span-5",
  },
  {
    id: "maintenance",
    title: "Maintenance & Servicing",
    description: "Keep your system running at peak performance. Regular servicing prevents costly breakdowns.",
    image: "/images/airco-filters.jpg",
    alt: "AC filter cleaning and maintenance service Bunbury WA",
    span: "md:col-span-5",
  },
  {
    id: "ducted",
    title: "Ducted Systems",
    description: "Whole-home comfort, designed and installed. Seamless climate control for every room.",
    image: "/images/outside-airco-unit.jpg",
    alt: "Ducted air conditioning outdoor unit installation South West WA",
    span: "md:col-span-7",
  },
  {
    id: "airtouch5",
    title: "AirTouch 5",
    description: "We install AirTouch 5 systems to give homeowners better control over their ducted air conditioning. With smart zone management and advanced control features, it's an easy way to improve comfort, convenience, and energy efficiency throughout the home.",
    image: "/images/outside-airco-unit.jpg",
    alt: "AirTouch 5 smart air conditioning control system installation South West WA",
    span: "md:col-span-12",
  },
];

export default function ServicesSection() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section
      data-testid="services-section"
      ref={ref}
      className="bg-[#FAFAFA] py-16 md:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <p className="text-xs tracking-[0.2em] uppercase font-bold text-[#010101]/60 mb-4">
          What We Do
        </p>
        <h2
          className={`font-heading font-bold text-3xl md:text-4xl tracking-tight text-[#010101] mb-12 ${
            "animate-fade-up"
          }`}
        >
          Services
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {SERVICES.map((service, idx) => (
            <Link
              key={service.id}
              href={`/services#${service.id}`}
              data-testid={`service-card-${service.id}`}
              className={`service-card group relative ${service.span} bg-[#010101] p-8 md:p-10 min-h-[220px] flex flex-col justify-end overflow-hidden transition-all hover:scale-[1.01] ${
                `animate-fade-up stagger-${idx + 1}`
              }`}
            >
              {/* Hover image */}
              <img
                src={service.image}
                alt={service.alt}
                className="service-card-img absolute inset-0 w-full h-full object-cover"
              />
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-heading font-bold text-2xl text-[#FAFAFA]">
                    {service.title}
                  </h3>
                  <ArrowUpRight className="w-5 h-5 text-[#FAFAFA]/50 group-hover:text-[#FAFAFA] transition-colors flex-shrink-0 mt-1" />
                </div>
                <p className="text-[#FAFAFA]/70 text-base leading-relaxed max-w-md">
                  {service.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
