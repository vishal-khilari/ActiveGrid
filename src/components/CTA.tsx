import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useWebhook } from "@/hooks/useWebhook";

const CTA = () => {
  const navigate = useNavigate();
  const { sendEvent } = useWebhook();
  
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-6 sm:space-y-8">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold px-4">
            Ready to{" "}
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Level Up
            </span>{" "}
            Your Game?
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto px-4">
            Join thousands of players already using ActiveGridX to connect, compete, and achieve their sports goals
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 px-4 w-full sm:w-auto">
            <Button size="lg" className="bg-gradient-hero shadow-glow text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 group w-full sm:w-auto" onClick={() => { sendEvent("button_clicked", { button: "start_playing_today", location: "cta" }); window.scrollTo(0, 0); navigate('/matchmaking'); }}>
              Start Playing Today
              <ArrowRight className="ml-2 h-4 sm:h-5 w-4 sm:w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 w-full sm:w-auto" onClick={() => { sendEvent("button_clicked", { button: "list_your_ground", location: "cta" }); window.scrollTo(0, 0); navigate('/booking'); }}>
              List Your Ground
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;