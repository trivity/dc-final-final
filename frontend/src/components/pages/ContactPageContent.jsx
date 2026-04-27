"use client";

import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const CONTACT_INFO = [
  { icon: Phone, label: "Phone", value: "+61407719208", href: "tel:+61407719208" },
  { icon: Mail, label: "Email", value: "dgairsw@gmail.com", href: "mailto:dgairsw@gmail.com" },
  { icon: MapPin, label: "Address", value: "69 Spencer Street, Bunbury, WA, 6230", href: null },
  { icon: Clock, label: "Hours", value: "Monday – Friday: 7am – 4pm\nSaturday: Closed\nSunday: Closed", href: null },
];

export default function ContactPageContent() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <div data-testid="contact-page" className="pt-20">
      <section className="bg-[#010101] text-[#FAFAFA] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <p className="text-xs tracking-[0.2em] uppercase font-bold text-[#FAFAFA]/60 mb-4">Contact Us</p>
          <h1 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl tracking-tighter leading-tight">
            Let&apos;s talk<br />comfort.
          </h1>
        </div>
      </section>

      <section ref={ref} className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
            <div className={`md:col-span-5 ${"animate-fade-up"}`}>
              <h2 className="font-heading font-bold text-2xl text-[#010101] mb-6">Get in touch</h2>
              <p className="text-[#010101]/70 text-base leading-relaxed mb-8">
                Ready for a free quote? Have a question about your AC system? Get in touch and we&apos;ll get back to you as soon as possible.
              </p>
              <div className="flex flex-col gap-5">
                {CONTACT_INFO.map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-[#010101] flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-4 h-4 text-[#FAFAFA]" />
                    </div>
                    <div>
                      <p className="text-xs tracking-[0.1em] uppercase font-bold text-[#010101]/50 mb-0.5">{item.label}</p>
                      {item.href ? (
                        <a href={item.href} data-testid={`contact-${item.label.toLowerCase()}`} className="text-base text-[#010101] font-medium hover:underline">{item.value}</a>
                      ) : (
                        <p data-testid={`contact-${item.label.toLowerCase()}`} className="text-base text-[#010101] whitespace-pre-line">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className={`md:col-span-7 ${"animate-fade-up stagger-2"}`}>
              <div className="bg-[#F5F5F5] p-6 md:p-10">
                <h3 className="font-heading font-bold text-xl text-[#010101] mb-6">Send us a message</h3>
                <iframe
                  src="https://my.fergus.com/contact/c4bacc5d-026a-4abc-b1cf-a7deffe9998c"
                  width="100%"
                  height="1300"
                  frameBorder="0"
                  style={{ border: 0, overflow: "hidden" }}
                  title="Contact Enquiry Form"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
