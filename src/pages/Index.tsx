import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import { useWebhook } from "@/hooks/useWebhook";
import { useEffect } from "react";

const Index = () => {
  const { sendEvent } = useWebhook();

  useEffect(() => {
    sendEvent("page_loaded", { page: "home" });
  }, [sendEvent]);
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <Features />
      <HowItWorks />
      <CTA />
      <Footer />
    </div>
  );
};

export default Index;