"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { ArrowRight, Loader2 } from "lucide-react";

const SERVICES = [
  "AC Installation",
  "AC Repair",
  "Maintenance & Servicing",
  "Ducted Systems",
  "Emergency Callout",
  "Other",
];

export default function QuoteForm({ variant = "default" }) {
  const [ref, isVisible] = useScrollReveal();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    suburb: "",
    service: "",
    message: "",
  });

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.suburb || !form.service) {
      toast.error("Please fill in all required fields.");
      return;
    }
    setLoading(true);
    try {
      await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      toast.success("Quote request submitted! We'll be in touch shortly.");
      setForm({ name: "", phone: "", suburb: "", service: "", message: "" });
    } catch (err) {
      toast.error("Something went wrong. Please try again or call us directly.");
    } finally {
      setLoading(false);
    }
  };

  const isDark = variant === "dark";

  return (
    <section
      data-testid="quote-form-section"
      ref={ref}
      className={`py-16 md:py-24 ${isDark ? "bg-[#010101]" : "bg-[#F5F5F5]"}`}
    >
      <div className="max-w-3xl mx-auto px-4 md:px-8">
        <p
          className={`text-xs tracking-[0.2em] uppercase font-bold mb-4 ${
            isDark ? "text-[#FAFAFA]/60" : "text-[#010101]/60"
          }`}
        >
          Free Estimate
        </p>
        <h2
          className={`font-heading font-bold text-3xl md:text-4xl tracking-tight mb-8 ${
            isDark ? "text-[#FAFAFA]" : "text-[#010101]"
          } ${isVisible ? "animate-fade-up" : "opacity-0"}`}
        >
          Get Your Free Quote
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              data-testid="quote-name-input"
              placeholder="Your name *"
              value={form.name}
              onChange={(e) => handleChange("name", e.target.value)}
              className={`rounded-none h-12 text-base ${
                isDark
                  ? "bg-[#FAFAFA]/10 border-[#FAFAFA]/20 text-[#FAFAFA] placeholder:text-[#FAFAFA]/40"
                  : "bg-[#FAFAFA] border-[#E5E5E5] text-[#010101] placeholder:text-[#010101]/40"
              }`}
            />
            <Input
              data-testid="quote-phone-input"
              placeholder="Phone number *"
              value={form.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
              className={`rounded-none h-12 text-base ${
                isDark
                  ? "bg-[#FAFAFA]/10 border-[#FAFAFA]/20 text-[#FAFAFA] placeholder:text-[#FAFAFA]/40"
                  : "bg-[#FAFAFA] border-[#E5E5E5] text-[#010101] placeholder:text-[#010101]/40"
              }`}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              data-testid="quote-suburb-input"
              placeholder="Your suburb *"
              value={form.suburb}
              onChange={(e) => handleChange("suburb", e.target.value)}
              className={`rounded-none h-12 text-base ${
                isDark
                  ? "bg-[#FAFAFA]/10 border-[#FAFAFA]/20 text-[#FAFAFA] placeholder:text-[#FAFAFA]/40"
                  : "bg-[#FAFAFA] border-[#E5E5E5] text-[#010101] placeholder:text-[#010101]/40"
              }`}
            />
            <Select
              value={form.service}
              onValueChange={(val) => handleChange("service", val)}
            >
              <SelectTrigger
                data-testid="quote-service-select"
                className={`rounded-none h-12 text-base ${
                  isDark
                    ? "bg-[#FAFAFA]/10 border-[#FAFAFA]/20 text-[#FAFAFA]"
                    : "bg-[#FAFAFA] border-[#E5E5E5] text-[#010101]"
                } ${!form.service ? (isDark ? "text-[#FAFAFA]/40" : "text-[#010101]/40") : ""}`}
              >
                <SelectValue placeholder="Service needed *" />
              </SelectTrigger>
              <SelectContent>
                {SERVICES.map((s) => (
                  <SelectItem key={s} value={s}>
                    {s}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Textarea
            data-testid="quote-message-input"
            placeholder="Tell us more about your needs (optional)"
            value={form.message}
            onChange={(e) => handleChange("message", e.target.value)}
            rows={4}
            className={`rounded-none text-base resize-none ${
              isDark
                ? "bg-[#FAFAFA]/10 border-[#FAFAFA]/20 text-[#FAFAFA] placeholder:text-[#FAFAFA]/40"
                : "bg-[#FAFAFA] border-[#E5E5E5] text-[#010101] placeholder:text-[#010101]/40"
            }`}
          />

          <Button
            type="submit"
            data-testid="quote-submit-btn"
            disabled={loading}
            className={`cta-btn h-12 text-base font-medium rounded-none ${
              isDark
                ? "bg-[#FAFAFA] text-[#010101] hover:bg-[#FAFAFA]/90"
                : "bg-[#010101] text-[#FAFAFA] hover:bg-[#010101]/90"
            }`}
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin mr-2" />
            ) : (
              <ArrowRight className="w-4 h-4 mr-2" />
            )}
            {loading ? "Submitting..." : "Submit Quote Request"}
          </Button>
        </form>
      </div>
    </section>
  );
}
