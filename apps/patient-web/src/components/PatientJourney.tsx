'use client';

import { useState, useEffect } from "react";
import { CheckCircle2, Circle, ChevronRight } from "lucide-react";

const journeySteps = [
  {
    id: 1,
    title: "Symptoms Checked",
    description: "AI analyzed your health concerns",
    icon: "🔍",
  },
  {
    id: 2,
    title: "Service Selected",
    description: "Chose the right care option",
    icon: "✅",
  },
  {
    id: 3,
    title: "Provider Assigned",
    description: "Matched with healthcare professional",
    icon: "👨‍⚕️",
  },
  {
    id: 4,
    title: "Live Tracking",
    description: "Real-time updates on care delivery",
    icon: "📍",
  },
  {
    id: 5,
    title: "Care Delivered",
    description: "Received quality healthcare",
    icon: "💊",
  },
  {
    id: 6,
    title: "Records Saved",
    description: "Visit added to health timeline",
    icon: "📋",
  },
];

export function PatientJourney() {
  const [activeStep, setActiveStep] = useState(1);
  const [isAnimating, setIsAnimating] = useState(true);

  useEffect(() => {
    if (!isAnimating) return;
    
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev >= journeySteps.length ? 1 : prev + 1));
    }, 2000);

    return () => clearInterval(interval);
  }, [isAnimating]);

  return (
    <section id="journey" className="py-16 lg:py-24 bg-background overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="font-heading text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Your Care Journey
          </h2>
          <p className="text-muted-foreground text-lg">
            From symptom check to recovery — we&apos;re with you every step of the way.
          </p>
        </div>

        {/* Journey Timeline - Desktop */}
        <div className="hidden lg:block relative">
          {/* Progress Line */}
          <div className="absolute top-16 left-0 right-0 h-1 bg-muted rounded-full">
            <div
              className="h-full bg-gradient-primary rounded-full transition-all duration-500"
              style={{ width: `${((activeStep - 1) / (journeySteps.length - 1)) * 100}%` }}
            />
          </div>

          {/* Steps */}
          <div className="relative flex justify-between">
            {journeySteps.map((step) => {
              const isActive = step.id === activeStep;
              const isCompleted = step.id < activeStep;

              return (
                <button
                  key={step.id}
                  onClick={() => {
                    setActiveStep(step.id);
                    setIsAnimating(false);
                  }}
                  className="flex flex-col items-center group"
                >
                  {/* Icon Circle */}
                  <div
                    className={`relative w-32 h-32 rounded-2xl flex items-center justify-center text-4xl mb-4 transition-all duration-500 ${
                      isActive
                        ? "bg-gradient-primary shadow-lg scale-110"
                        : isCompleted
                        ? "bg-primary/20"
                        : "bg-muted group-hover:bg-muted/80"
                    }`}
                  >
                    {step.icon}
                    
                    {/* Status indicator */}
                    <div className="absolute -bottom-2 left-1/2 -translate-x-1/2">
                      {isCompleted ? (
                        <CheckCircle2 className="w-6 h-6 text-secondary fill-secondary" />
                      ) : isActive ? (
                        <div className="w-6 h-6 rounded-full bg-primary animate-pulse" />
                      ) : (
                        <Circle className="w-6 h-6 text-muted-foreground" />
                      )}
                    </div>
                  </div>

                  {/* Text */}
                  <h3 className={`font-heading font-semibold text-sm mb-1 transition-smooth ${
                    isActive ? "text-primary" : "text-foreground"
                  }`}>
                    {step.title}
                  </h3>
                  <p className="text-xs text-muted-foreground text-center max-w-24">
                    {step.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Journey Timeline - Mobile */}
        <div className="lg:hidden space-y-4">
          {journeySteps.map((step) => {
            const isActive = step.id === activeStep;
            const isCompleted = step.id < activeStep;

            return (
              <button
                key={step.id}
                onClick={() => {
                  setActiveStep(step.id);
                  setIsAnimating(false);
                }}
                className={`w-full flex items-center gap-4 p-4 rounded-xl transition-smooth ${
                  isActive
                    ? "bg-primary/10 border-2 border-primary"
                    : "bg-card border border-border"
                }`}
              >
                {/* Icon */}
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-2xl ${
                  isActive
                    ? "bg-gradient-primary"
                    : isCompleted
                    ? "bg-secondary/20"
                    : "bg-muted"
                }`}>
                  {step.icon}
                </div>

                {/* Content */}
                <div className="flex-1 text-left">
                  <h3 className={`font-heading font-semibold ${
                    isActive ? "text-primary" : "text-foreground"
                  }`}>
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </div>

                {/* Status */}
                {isCompleted ? (
                  <CheckCircle2 className="w-6 h-6 text-secondary" />
                ) : isActive ? (
                  <div className="w-6 h-6 rounded-full bg-primary animate-pulse" />
                ) : (
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                )}
              </button>
            );
          })}
        </div>

        {/* Auto-play toggle */}
        <div className="flex justify-center mt-8">
          <button
            onClick={() => setIsAnimating(!isAnimating)}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-muted text-sm text-muted-foreground hover:text-foreground transition-smooth"
          >
            <div className={`w-2 h-2 rounded-full ${isAnimating ? "bg-secondary animate-pulse" : "bg-muted-foreground"}`} />
            {isAnimating ? "Auto-playing" : "Click to resume"}
          </button>
        </div>
      </div>
    </section>
  );
}
