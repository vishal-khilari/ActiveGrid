import { Button } from "@/components/ui/button";
import { Play, MapPin, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useWebhook } from "@/hooks/useWebhook";
import { useState } from "react";
import RegistrationDialog from "./RegistrationDialog";

const Hero = () => {
  const navigate = useNavigate();
  const { sendEvent } = useWebhook();
  const [showRegistration, setShowRegistration] = useState(false);
  
  return (
    <section className="relative min-h-[calc(100vh-64px)] mt-16 overflow-hidden flex items-center">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5" />
      <div className="absolute top-20 right-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl" />
      <div className="absolute bottom-10 left-10 w-72 h-72 bg-secondary/20 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10 py-20">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border shadow-md">
            <span className="w-2 h-2 bg-success rounded-full animate-pulse" />
            <span className="text-sm font-medium">Join 10,000+ Active Players</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight px-4">
            Connect. Play.{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Compete.
            </span>
          </h1>

          {/* Description */}
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto px-4">
            The ultimate sports community platform connecting players, facilitating bookings, 
            and managing facilities all in one place.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 px-4 w-full sm:w-auto">
            <Button 
              size="lg" 
              className="bg-gradient-hero shadow-glow text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 group w-full sm:w-auto" 
              onClick={() => { 
                sendEvent("button_clicked", { button: "find_players_now", location: "hero" }); 
                setShowRegistration(true);
              }}
            >
              <Play className="mr-2 h-4 sm:h-5 w-4 sm:w-5 group-hover:scale-110 transition-transform" />
              Find Players Now
            </Button>
            <Button size="lg" variant="outline" className="text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 w-full sm:w-auto" onClick={() => { sendEvent("button_clicked", { button: "explore_grounds", location: "hero" }); navigate('/discovery'); }}>
              Explore Grounds
            </Button>
          </div>

          <RegistrationDialog open={showRegistration} onOpenChange={setShowRegistration} />

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-12">
            <div className="space-y-2">
              <div className="flex items-center justify-center gap-2 text-primary">
                <Users className="h-6 w-6" />
                <span className="text-3xl font-bold">10k+</span>
              </div>
              <p className="text-muted-foreground">Active Players</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-center gap-2 text-secondary">
                <MapPin className="h-6 w-6" />
                <span className="text-3xl font-bold">500+</span>
              </div>
              <p className="text-muted-foreground">Venues Listed</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-center gap-2 text-accent">
                <Play className="h-6 w-6" />
                <span className="text-3xl font-bold">50k+</span>
              </div>
              <p className="text-muted-foreground">Games Organized</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;