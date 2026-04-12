import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { Phone, Mail, MapPin, Clock, ArrowRight, Loader2 } from "lucide-react";
import QuoteForm from "../components/QuoteForm";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const CONTACT_INFO = [
  {
    icon: Phone,
    label: "Phone",
    value: "0407 719 208",
    href: "tel:+61407719208",
  },
  {
    icon: Mail,
    label: "Email",
    value: "dgairsw@gmail.com",
    href: "mailto:dgairsw@gmail.com",
  },
  {
    icon: MapPin,
    label: "Address",
    value: "1/5 Mummery Crescent, East Bunbury, WA 6230",
    href: null,
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Mon-Sat: 7am-6pm | Emergency: 24/7",
    href: null,
  },
];

export default function ContactPage() {
  const [ref, isVisible] = useScrollReveal();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  useEffect(() => {
    document.title = "Contact Us | DG Air Southwest - Get a Free Quote";
  }, []);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone || !form.message) {
      toast.error("Please fill in all fields.");
      return;
    }
    setLoading(true);
    try {
      await axios.post(`${API}/contact`, form);
      toast.success("Message sent! We'll get back to you soon.");
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch (err) {
      toast.error("Something went wrong. Please call us directly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div data-testid="contact-page" className="pt-20">
      {/* Header */}
      <section className="bg-[#010101] text-[#FAFAFA] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <p className="text-xs tracking-[0.2em] uppercase font-bold text-[#FAFAFA]/60 mb-4">
            Contact Us
          </p>
          <h1 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl tracking-tighter leading-tight">
            Let's talk<br />comfort.
          </h1>
        </div>
      </section>

      {/* Contact Info + Form */}
      <section ref={ref} className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
            {/* Contact Details */}
            <div
              className={`md:col-span-5 ${
                isVisible ? "animate-fade-up" : "opacity-0"
              }`}
            >
              <h2 className="font-heading font-bold text-2xl text-[#010101] mb-6">
                Get in touch
              </h2>
              <p className="text-[#010101]/70 text-base leading-relaxed mb-8">
                Ready for a free quote? Have a question about your AC system?
                Get in touch and we'll get back to you as soon as possible.
              </p>
              <div className="flex flex-col gap-5">
                {CONTACT_INFO.map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-[#010101] flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-4 h-4 text-[#FAFAFA]" />
                    </div>
                    <div>
                      <p className="text-xs tracking-[0.1em] uppercase font-bold text-[#010101]/50 mb-0.5">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          data-testid={`contact-${item.label.toLowerCase()}`}
                          className="text-base text-[#010101] font-medium hover:underline"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p
                          data-testid={`contact-${item.label.toLowerCase()}`}
                          className="text-base text-[#010101]"
                        >
                          {item.value}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Form */}
            <div
              className={`md:col-span-7 ${
                isVisible ? "animate-fade-up stagger-2" : "opacity-0"
              }`}
            >
              <div className="bg-[#F5F5F5] p-6 md:p-10">
                <h3 className="font-heading font-bold text-xl text-[#010101] mb-6">
                  Send us a message
                </h3>
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <Input
                    data-testid="contact-name-input"
                    placeholder="Your name *"
                    value={form.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    className="rounded-none h-12 text-base bg-[#FAFAFA] border-[#E5E5E5] text-[#010101] placeholder:text-[#010101]/40"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                      data-testid="contact-email-input"
                      type="email"
                      placeholder="Email *"
                      value={form.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      className="rounded-none h-12 text-base bg-[#FAFAFA] border-[#E5E5E5] text-[#010101] placeholder:text-[#010101]/40"
                    />
                    <Input
                      data-testid="contact-phone-input"
                      placeholder="Phone *"
                      value={form.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                      className="rounded-none h-12 text-base bg-[#FAFAFA] border-[#E5E5E5] text-[#010101] placeholder:text-[#010101]/40"
                    />
                  </div>
                  <Textarea
                    data-testid="contact-message-input"
                    placeholder="Your message *"
                    value={form.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    rows={5}
                    className="rounded-none text-base resize-none bg-[#FAFAFA] border-[#E5E5E5] text-[#010101] placeholder:text-[#010101]/40"
                  />
                  <Button
                    type="submit"
                    data-testid="contact-submit-btn"
                    disabled={loading}
                    className="cta-btn h-12 text-base font-medium rounded-none bg-[#010101] text-[#FAFAFA] hover:bg-[#010101]/90"
                  >
                    {loading ? (
                      <Loader2 className="w-4 h-4 animate-spin mr-2" />
                    ) : (
                      <ArrowRight className="w-4 h-4 mr-2" />
                    )}
                    {loading ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quote Form */}
      <QuoteForm variant="dark" />
    </div>
  );
}
