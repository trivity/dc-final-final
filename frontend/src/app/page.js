import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import EmergencySection from "@/components/EmergencySection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ServiceAreasSection from "@/components/ServiceAreasSection";
import WhyChooseUsSection from "@/components/WhyChooseUsSection";
import QuoteForm from "@/components/QuoteForm";

export default function Home() {
  return (
    <div data-testid="home-page">
      <HeroSection />
      <ServicesSection />
      <EmergencySection />
      <TestimonialsSection />
      <ServiceAreasSection />
      <WhyChooseUsSection />
      <QuoteForm />
    </div>
  );
}
