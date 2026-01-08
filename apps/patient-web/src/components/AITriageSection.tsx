'use client';

import { useState } from "react";
import Image from "next/image";
import { Brain, AlertTriangle, Truck, Stethoscope, Home, FlaskConical, ChevronRight } from "lucide-react";
import { Button } from '@sevalink/ui';
import aiTriageImage from "@/assets/ai-triage.png";

const severityLevels = [
  { level: "Low", color: "bg-secondary", description: "Non-urgent care needed" },
  { level: "Medium", color: "bg-amber-400", description: "Schedule care soon" },
  { level: "Critical", color: "bg-emergency", description: "Immediate attention required" },
];

const careOptions = [
  {
    icon: AlertTriangle,
    emoji: "🚑",
    title: "Ambulance",
    description: "Emergency transport with paramedics",
    eta: "8-12 mins",
    severity: "Critical",
    color: "emergency",
  },
  {
    icon: Truck,
    emoji: "🏍️",
    title: "MRU",
    description: "Micro Response Unit for rapid care",
    eta: "15-20 mins",
    severity: "Critical",
    color: "emergency",
  },
  {
    icon: Stethoscope,
    emoji: "👨‍⚕️",
    title: "Teleconsult",
    description: "Video call with a doctor",
    eta: "5 mins wait",
    severity: "Medium",
    color: "primary",
  },
  {
    icon: Home,
    emoji: "🏠",
    title: "Homecare",
    description: "Nurse or physio at your doorstep",
    eta: "2-4 hours",
    severity: "Medium",
    color: "primary",
  },
  {
    icon: FlaskConical,
    emoji: "🧪",
    title: "Lab Test",
    description: "Book diagnostic tests",
    eta: "Same day",
    severity: "Low",
    color: "secondary",
  },
];

export function AITriageSection() {
  const [selectedSeverity, setSelectedSeverity] = useState<number>(1);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <section id="ai-triage" className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            <Brain className="w-4 h-4" />
            AI-Powered Triage
          </div>
          <h2 className="font-heading text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Intelligent Care Recommendations
          </h2>
          <p className="text-muted-foreground text-lg">
            Our AI analyzes your symptoms and recommends the right level of care, 
            from emergency response to routine check-ups.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Severity Meter */}
          <div className="space-y-8">
            <div className="relative bg-card rounded-2xl p-8 shadow-card border border-border">
              {/* AI Image */}
              <div className="flex justify-center mb-8">
                <div className="relative w-48 h-48">
                  <Image
                    src={aiTriageImage}
                    alt="AI Triage System"
                    fill
                    className="object-cover rounded-2xl"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent rounded-2xl" />
                </div>
              </div>

              {/* Severity Meter */}
              <div className="space-y-4">
                <h3 className="font-heading font-semibold text-lg text-foreground text-center">
                  Severity Assessment
                </h3>
                
                {/* Meter Track */}
                <div className="relative h-4 bg-muted rounded-full overflow-hidden">
                  <div className="absolute inset-0 flex">
                    <div className="flex-1 bg-secondary/50" />
                    <div className="flex-1 bg-amber-400/50" />
                    <div className="flex-1 bg-emergency/50" />
                  </div>
                  {/* Indicator */}
                  <div
                    className="absolute top-1/2 -translate-y-1/2 w-6 h-6 bg-card border-4 border-primary rounded-full shadow-lg transition-all duration-500 cursor-pointer"
                    style={{ left: `${(selectedSeverity / 2) * 100}%`, transform: "translate(-50%, -50%)" }}
                  />
                </div>

                {/* Labels */}
                <div className="flex justify-between text-sm">
                  {severityLevels.map((level, index) => (
                    <button
                      key={level.level}
                      onClick={() => setSelectedSeverity(index)}
                      className={`flex flex-col items-center gap-1 transition-smooth ${
                        selectedSeverity === index ? "opacity-100" : "opacity-50 hover:opacity-75"
                      }`}
                    >
                      <div className={`w-3 h-3 rounded-full ${level.color}`} />
                      <span className="font-medium text-foreground">{level.level}</span>
                      <span className="text-xs text-muted-foreground">{level.description}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Current Status */}
              <div className="mt-6 p-4 bg-muted rounded-xl text-center">
                <p className="text-sm text-muted-foreground">Current Assessment</p>
                <p className={`font-heading font-bold text-xl ${
                  selectedSeverity === 2 ? "text-emergency" :
                  selectedSeverity === 1 ? "text-amber-500" : "text-secondary"
                }`}>
                  {severityLevels[selectedSeverity].level} Priority
                </p>
              </div>
            </div>
          </div>

          {/* Right - Care Options */}
          <div className="space-y-4">
            <h3 className="font-heading font-semibold text-lg text-foreground mb-4">
              Recommended Care Options
            </h3>
            
            <div className="space-y-3">
              {careOptions.map((option, index) => {
                const isRecommended = 
                  (selectedSeverity === 2 && (option.severity === "Critical")) ||
                  (selectedSeverity === 1 && (option.severity === "Medium" || option.severity === "Critical")) ||
                  (selectedSeverity === 0);
                
                return (
                  <button
                    key={index}
                    onMouseEnter={() => setHoveredCard(index)}
                    onMouseLeave={() => setHoveredCard(null)}
                    className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-smooth group ${
                      isRecommended
                        ? "bg-card border-border shadow-card hover:shadow-card-hover"
                        : "bg-muted/50 border-transparent opacity-50"
                    } ${
                      option.severity === "Critical" && isRecommended
                        ? "hover:border-emergency"
                        : isRecommended
                        ? "hover:border-primary"
                        : ""
                    }`}
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-2xl ${
                      option.severity === "Critical"
                        ? "bg-emergency/10"
                        : option.severity === "Medium"
                        ? "bg-primary/10"
                        : "bg-secondary/10"
                    }`}>
                      {option.emoji}
                    </div>
                    
                    <div className="flex-1 text-left">
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold text-foreground">{option.title}</h4>
                        {option.severity === "Critical" && isRecommended && (
                          <span className="px-2 py-0.5 text-xs font-medium bg-emergency/10 text-emergency rounded-full animate-pulse">
                            Urgent
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{option.description}</p>
                      <p className={`text-sm font-medium mt-1 ${
                        option.severity === "Critical"
                          ? "text-emergency"
                          : option.severity === "Medium"
                          ? "text-primary"
                          : "text-secondary"
                      }`}>
                        ETA: {option.eta}
                      </p>
                    </div>

                    <ChevronRight className={`w-5 h-5 transition-smooth ${
                      hoveredCard === index && isRecommended
                        ? "text-primary translate-x-1"
                        : "text-muted-foreground"
                    }`} />
                  </button>
                );
              })}
            </div>

            <Button className="w-full mt-4 bg-gradient-primary hover:opacity-90 text-primary-foreground" size="lg">
              <Brain className="w-5 h-5 mr-2" />
              Get Personalized Recommendation
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
