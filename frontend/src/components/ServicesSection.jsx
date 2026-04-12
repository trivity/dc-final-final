import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { useScrollReveal } from "../hooks/useScrollReveal";

const SERVICES = [
  {
    id: "installation",
    title: "AC Installation",
    description: "New systems fitted right, the first time. Split, multi-split, and ducted solutions for any space.",
    image: "https://images.unsplash.com/photo-1762529716272-b316f61502e7?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzOTB8MHwxfHNlYXJjaHwyfHxtb2Rlcm4lMjBicmlnaHQlMjBjb21mb3J0YWJsZSUyMGxpdmluZyUyMHJvb20lMjBpbnRlcmlvcnxlbnwwfHx8fDE3NzU5NTgxMjN8MA&ixlib=rb-4.1.0&q=85",
    span: "md:col-span-7",
  },
  {
    id: "repairs",
    title: "AC Repairs",
    description: "Fast diagnosis. Lasting fixes. We get your comfort back on track.",
    image: "https://images.unsplash.com/photo-1758448511421-debb41f3e621?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzOTB8MHwxfHNlYXJjaHwzfHxtb2Rlcm4lMjBicmlnaHQlMjBjb21mb3J0YWJsZSUyMGxpdmluZyUyMHJvb20lMjBpbnRlcmlvcnxlbnwwfHx8fDE3NzU5NTgxMjN8MA&ixlib=rb-4.1.0&q=85",
    span: "md:col-span-5",
  },
  {
    id: "maintenance",
    title: "Maintenance & Servicing",
    description: "Keep your system running at peak performance. Regular servicing prevents costly breakdowns.",
    image: "https://images.unsplash.com/photo-1767091116911-afd6612c53c6?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzN8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBicmlnaHQlMjBob21lJTIwaW50ZXJpb3IlMjBsaXZpbmclMjByb29tJTIwY29tZm9ydGFibGV8ZW58MHx8fHwxNzc1OTU4OTcyfDA&ixlib=rb-4.1.0&q=85",
    span: "md:col-span-5",
  },
  {
    id: "ducted",
    title: "Ducted Systems",
    description: "Whole-home comfort, designed and installed. Seamless climate control for every room.",
    image: "https://images.unsplash.com/photo-1749703977772-4008c36ba7c9?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzN8MHwxfHNlYXJjaHwyfHxtb2Rlcm4lMjBicmlnaHQlMjBob21lJTIwaW50ZXJpb3IlMjBsaXZpbmclMjByb29tJTIwY29tZm9ydGFibGV8ZW58MHx8fHwxNzc1OTU4OTcyfDA&ixlib=rb-4.1.0&q=85",
    span: "md:col-span-7",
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
            isVisible ? "animate-fade-up" : "opacity-0"
          }`}
        >
          Services
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {SERVICES.map((service, idx) => (
            <Link
              key={service.id}
              to={`/services#${service.id}`}
              data-testid={`service-card-${service.id}`}
              className={`service-card group relative ${service.span} bg-[#010101] p-8 md:p-10 min-h-[220px] flex flex-col justify-end overflow-hidden transition-all hover:scale-[1.01] ${
                isVisible ? `animate-fade-up stagger-${idx + 1}` : "opacity-0"
              }`}
            >
              {/* Hover image */}
              <img
                src={service.image}
                alt=""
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
