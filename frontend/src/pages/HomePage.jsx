import { useEffect } from "react";
import HeroSection from "../components/HeroSection";
import ServicesSection from "../components/ServicesSection";
import EmergencySection from "../components/EmergencySection";
import TestimonialsSection from "../components/TestimonialsSection";
import ServiceAreasSection from "../components/ServiceAreasSection";
import QuoteForm from "../components/QuoteForm";

export default function HomePage() {
  useEffect(() => {
    document.title = "DG Air Southwest | Air Conditioning Bunbury & South West WA";
  }, []);

  return (
    <div data-testid="home-page">
      <HeroSection />
      <ServicesSection />
      <EmergencySection />
      <TestimonialsSection />
      <ServiceAreasSection />
      <QuoteForm />
    </div>
  );
}
