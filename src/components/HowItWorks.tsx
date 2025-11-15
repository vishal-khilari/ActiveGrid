import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const steps = [
  {
    number: "01",
    title: "Create Your Profile",
    description: "Sign up and set your skill level, sports interests, and availability",
    color: "text-primary",
  },
  {
    number: "02",
    title: "Discover & Connect",
    description: "Find players, grounds, and equipment near you with smart recommendations",
    color: "text-secondary",
  },
  {
    number: "03",
    title: "Book & Play",
    description: "Reserve grounds, split payments with teammates, and track your progress",
    color: "text-accent",
  },
];

const HowItWorks = () => {
  const navigate = useNavigate();

  const handleStepClick = (index: number) => {
    if (index === 0) {
      navigate("/signin");
    } else if (index === 1) {
      const featuresSection = document.getElementById("features");
      featuresSection?.scrollIntoView({ behavior: "smooth" });
    } else if (index === 2) {
      window.scrollTo(0, 0);
      navigate("/booking");
    }
  };

  return (
    <section id="how-it-works" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-12 sm:mb-16 px-4">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
            Get Started in{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              3 Simple Steps
            </span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Join the community and start playing within minutes
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="space-y-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <div 
                  className="flex flex-col md:flex-row items-start md:items-center gap-4 sm:gap-6 p-5 sm:p-6 md:p-8 rounded-2xl bg-gradient-card border border-border shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
                  onClick={() => handleStepClick(index)}
                >
                  <div className={`text-5xl sm:text-6xl font-bold ${step.color} opacity-20`}>
                    {step.number}
                  </div>
                  <div className="flex-1 space-y-2">
                    <h3 className="text-xl sm:text-2xl font-semibold">{step.title}</h3>
                    <p className="text-muted-foreground text-base sm:text-lg">{step.description}</p>
                  </div>
                  {index < steps.length - 1 && (
                    <ArrowRight className={`hidden md:block h-8 w-8 ${step.color}`} />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;