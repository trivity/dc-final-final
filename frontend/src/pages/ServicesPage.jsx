import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Separator } from "../components/ui/separator";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import QuoteForm from "../components/QuoteForm";

const SERVICES_DATA = [
  {
    id: "installation",
    title: "AC Installation",
    tagline: "New systems fitted right, the first time.",
    description:
      "Whether you're building new, renovating, or upgrading an old system, we design and install air conditioning solutions that match your space, budget, and lifestyle. We work with all major brands and provide a clean, professional installation every time.",
    includes: [
      "Free on-site assessment and quote",
      "Supply and install split, multi-split & ducted systems",
      "All major brands (Daikin, Mitsubishi, Samsung, Fujitsu)",
      "Electrical and pipework included",
      "Full system commissioning and walkthrough",
      "Warranty on parts and labour",
    ],
    image:
      "https://images.unsplash.com/photo-1762529716272-b316f61502e7?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzOTB8MHwxfHNlYXJjaHwyfHxtb2Rlcm4lMjBicmlnaHQlMjBjb21mb3J0YWJsZSUyMGxpdmluZyUyMHJvb20lMjBpbnRlcmlvcnxlbnwwfHx8fDE3NzU5NTgxMjN8MA&ixlib=rb-4.1.0&q=85",
  },
  {
    id: "repairs",
    title: "AC Repairs",
    tagline: "Fast diagnosis. Lasting fixes.",
    description:
      "AC not cooling? Making strange noises? Leaking water? We diagnose and repair all types of air conditioning systems quickly and affordably. Our team carries common parts on the van so most repairs are completed on the first visit.",
    includes: [
      "Same-day and emergency repair service",
      "All brands and system types",
      "Transparent pricing - no surprises",
      "Common parts carried on-van",
      "Refrigerant leak detection and regas",
      "Electrical fault diagnosis",
    ],
    image:
      "https://images.unsplash.com/photo-1758448511421-debb41f3e621?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzOTB8MHwxfHNlYXJjaHwzfHxtb2Rlcm4lMjBicmlnaHQlMjBjb21mb3J0YWJsZSUyMGxpdmluZyUyMHJvb20lMjBpbnRlcmlvcnxlbnwwfHx8fDE3NzU5NTgxMjN8MA&ixlib=rb-4.1.0&q=85",
  },
  {
    id: "maintenance",
    title: "Maintenance & Servicing",
    tagline: "Prevention is cheaper than repair.",
    description:
      "Regular servicing extends the life of your system, improves energy efficiency, and ensures healthy air quality. We recommend servicing at least once a year - especially before summer hits the South West.",
    includes: [
      "Full system health check",
      "Filter cleaning and replacement",
      "Coil and drain cleaning",
      "Refrigerant pressure check",
      "Electrical connection inspection",
      "Performance optimisation",
    ],
    image:
      "https://images.unsplash.com/photo-1767091116911-afd6612c53c6?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzN8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBicmlnaHQlMjBob21lJTIwaW50ZXJpb3IlMjBsaXZpbmclMjByb29tJTIwY29tZm9ydGFibGV8ZW58MHx8fHwxNzc1OTU4OTcyfDA&ixlib=rb-4.1.0&q=85",
  },
  {
    id: "ducted",
    title: "Ducted Systems",
    tagline: "Whole-home comfort, designed and installed.",
    description:
      "Ducted air conditioning provides seamless, zone-controlled comfort for your entire home or business. We design, supply, and install complete ducted systems with precision, ensuring even airflow and efficient operation across every room.",
    includes: [
      "Custom ductwork design for your floor plan",
      "Zone control for individual room management",
      "Energy-efficient inverter systems",
      "Supply and installation of all components",
      "Integration with smart home controls",
      "Ongoing maintenance plans available",
    ],
    image:
      "https://images.unsplash.com/photo-1749703977772-4008c36ba7c9?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzN8MHwxfHNlYXJjaHwyfHxtb2Rlcm4lMjBicmlnaHQlMjBob21lJTIwaW50ZXJpb3IlMjBsaXZpbmclMjByb29tJTIwY29tZm9ydGFibGV8ZW58MHx8fHwxNzc1OTU4OTcyfDA&ixlib=rb-4.1.0&q=85",
  },
];

function ServiceBlock({ service, index }) {
  const [ref, isVisible] = useScrollReveal();
  const isEven = index % 2 === 0;

  return (
    <div
      ref={ref}
      id={service.id}
      data-testid={`service-detail-${service.id}`}
      className={`grid grid-cols-1 md:grid-cols-12 gap-8 items-center ${
        isVisible ? "animate-fade-up" : "opacity-0"
      }`}
    >
      <div className={`md:col-span-7 ${isEven ? "" : "md:order-2"}`}>
        <p className="text-xs tracking-[0.2em] uppercase font-bold text-[#010101]/60 mb-3">
          {service.tagline}
        </p>
        <h2 className="font-heading font-bold text-3xl md:text-4xl tracking-tight text-[#010101] mb-4">
          {service.title}
        </h2>
        <p className="text-[#010101]/80 text-base md:text-lg leading-relaxed mb-6">
          {service.description}
        </p>
        <div className="mb-8">
          <p className="text-sm font-bold text-[#010101] mb-3">What's included:</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {service.includes.map((item) => (
              <div key={item} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#010101] flex-shrink-0 mt-0.5" />
                <span className="text-sm text-[#010101]/70">{item}</span>
              </div>
            ))}
          </div>
        </div>
        <Link to="/contact">
          <Button
            data-testid={`service-cta-${service.id}`}
            className="cta-btn bg-[#010101] text-[#FAFAFA] hover:bg-[#010101]/90 font-medium px-6 rounded-none"
          >
            Get a Quote
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </Link>
      </div>
      <div className={`md:col-span-5 ${isEven ? "" : "md:order-1"}`}>
        <div className="aspect-[4/3] overflow-hidden">
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}

export default function ServicesPage() {
  useEffect(() => {
    document.title = "Services | DG Air Southwest - AC Installation, Repairs & Maintenance";
  }, []);

  return (
    <div data-testid="services-page" className="pt-20">
      {/* Header */}
      <section className="bg-[#010101] text-[#FAFAFA] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <p className="text-xs tracking-[0.2em] uppercase font-bold text-[#FAFAFA]/60 mb-4">
            Our Services
          </p>
          <h1 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl tracking-tighter leading-tight">
            Everything your<br />AC needs.
          </h1>
        </div>
      </section>

      {/* Service Blocks */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-16 md:gap-24">
          {SERVICES_DATA.map((service, idx) => (
            <div key={service.id}>
              <ServiceBlock service={service} index={idx} />
              {idx < SERVICES_DATA.length - 1 && (
                <Separator className="mt-16 md:mt-24 bg-[#E5E5E5]" />
              )}
            </div>
          ))}
        </div>
      </section>

      <QuoteForm variant="dark" />
    </div>
  );
}
