import { useState, useEffect } from "react";
import { AlertTriangle, Brain, Mic, Loader2, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroDashboard from "@/assets/hero-dashboard.png";

const placeholderExamples = [
  "Chest pain and shortness of breath...",
  "High fever for 3 days with headache...",
  "Sudden dizziness and nausea...",
  "Persistent cough and fatigue...",
];

const suggestedCare = [
  { icon: "🚑", label: "Emergency Ambulance", urgency: "Critical" },
  { icon: "👨‍⚕️", label: "Teleconsultation", urgency: "Medium" },
  { icon: "🧪", label: "Lab Tests", urgency: "Low" },
];

export function HeroSection() {
  const [symptomInput, setSymptomInput] = useState("");
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [showRecommendations, setShowRecommendations] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % placeholderExamples.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleAnalyze = () => {
    if (!symptomInput.trim()) return;
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      setShowRecommendations(true);
    }, 2000);
  };

  return (
    <section id="hero" className="relative bg-gradient-hero py-12 lg:py-20 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
                <Brain className="w-4 h-4" />
                AI-Powered Healthcare Guidance
              </div>
              <h1 className="font-heading text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground leading-tight">
                Not Sure What Care You Need?{" "}
                <span className="text-gradient-primary">We Guide You.</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-xl">
                SevaLink uses AI to guide you to the right care — from emergency ambulance to lab tests. 
                Your health decisions, simplified.
              </p>
            </div>

            {/* Symptom Input */}
            <div className="space-y-4">
              <div className="relative">
                <div className="flex items-center gap-3 p-4 bg-card rounded-2xl shadow-card border border-border transition-smooth focus-within:shadow-card-hover focus-within:border-primary">
                  <Brain className="w-6 h-6 text-primary flex-shrink-0" />
                  <input
                    type="text"
                    value={symptomInput}
                    onChange={(e) => {
                      setSymptomInput(e.target.value);
                      setIsTyping(true);
                      setShowRecommendations(false);
                    }}
                    onBlur={() => setIsTyping(false)}
                    placeholder={placeholderExamples[placeholderIndex]}
                    className="flex-1 bg-transparent text-foreground placeholder:text-muted-foreground outline-none text-lg"
                    onKeyDown={(e) => e.key === "Enter" && handleAnalyze()}
                  />
                  <button className="p-2 rounded-full hover:bg-muted transition-smooth">
                    <Mic className="w-5 h-5 text-muted-foreground" />
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3">
                <Button
                  size="lg"
                  className="bg-emergency hover:bg-emergency/90 text-emergency-foreground animate-pulse-emergency shadow-emergency"
                >
                  <AlertTriangle className="w-5 h-5 mr-2" />
                  Emergency Help
                </Button>
                <Button
                  size="lg"
                  onClick={handleAnalyze}
                  disabled={isAnalyzing || !symptomInput.trim()}
                  className="bg-gradient-primary hover:opacity-90 text-primary-foreground"
                >
                  {isAnalyzing ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Brain className="w-5 h-5 mr-2" />
                      Start AI Health Check
                    </>
                  )}
                </Button>
              </div>
            </div>

            {/* AI Recommendations (shows after analysis) */}
            {showRecommendations && (
              <div className="space-y-3 animate-slide-in-up">
                <p className="text-sm text-muted-foreground font-medium">Based on your symptoms, we recommend:</p>
                <div className="flex flex-wrap gap-3">
                  {suggestedCare.map((care, index) => (
                    <button
                      key={index}
                      className="flex items-center gap-2 px-4 py-3 bg-card rounded-xl border border-border shadow-card hover:shadow-card-hover transition-smooth group"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <span className="text-2xl">{care.icon}</span>
                      <div className="text-left">
                        <p className="font-medium text-foreground text-sm">{care.label}</p>
                        <p className={`text-xs ${
                          care.urgency === "Critical" ? "text-emergency" : 
                          care.urgency === "Medium" ? "text-amber-500" : "text-secondary"
                        }`}>
                          {care.urgency} Priority
                        </p>
                      </div>
                      <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-smooth ml-2" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Content - Dashboard Image */}
          <div className="relative hidden lg:block">
            <div className="relative animate-float">
              <img
                src={heroDashboard}
                alt="SevaLink Healthcare Dashboard"
                className="w-full rounded-2xl shadow-2xl"
              />
              {/* Floating Cards */}
              <div className="absolute -left-8 top-1/4 p-4 bg-card rounded-xl shadow-card border border-border animate-fade-in" style={{ animationDelay: "0.3s" }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center">
                    <span className="text-lg">👨‍⚕️</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">Dr. Available</p>
                    <p className="text-xs text-secondary">Online Now</p>
                  </div>
                </div>
              </div>
              <div className="absolute -right-4 bottom-1/3 p-4 bg-card rounded-xl shadow-card border border-border animate-fade-in" style={{ animationDelay: "0.5s" }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emergency/10 flex items-center justify-center animate-heartbeat">
                    <span className="text-lg">🚑</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">Ambulance</p>
                    <p className="text-xs text-emergency">ETA: 8 mins</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
