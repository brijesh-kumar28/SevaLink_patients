
import { Button } from '@sevalink/ui';
import { Building2, Users, Play, ArrowRight } from "lucide-react";
import Image from "next/image";

export function HeroSection() {
  return (
    <section className="relative pt-24 lg:pt-32 pb-16 lg:pb-24 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-seva-blue-light via-background to-seva-green-light opacity-50" />
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent" />
      
      <div className="seva-container relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left Content */}
          <div className="animate-slide-up">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 
            rounded-full bg-accent border border-primary/20 mb-6">
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
              <span className="text-sm font-medium text-accent-foreground">
                Trusted by 200+ Hospitals Across India
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
              Manage Emergency Patients{" "}
              <span className="seva-gradient-text">Faster.</span>
              <br />
              Save More Lives.
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8 max-w-xl">
              A hospital SaaS that connects ambulances, emergency cases, doctors, 
              and beds in real time. Be prepared before the patient arrives.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button variant="default" size="lg" className="group">
                <Building2 className="w-5 h-5" />
                Request Hospital Demo
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button variant="outline" size="lg" className="group">
                <Users className="w-5 h-5" />
                Partner with SevaLink
              </Button>
            </div>

            {/* Video CTA */}
            <button className="inline-flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors group">
              <div className="w-12 h-12 rounded-full bg-accent border-2 border-primary/20 flex items-center justify-center group-hover:border-primary group-hover:bg-primary/10 transition-all">
                <Play className="w-5 h-5 text-primary fill-primary" />
              </div>
              <span className="font-medium">Watch how it works (2 min)</span>
            </button>
          </div>

          {/* Right Visual */}
          <div className="relative lg:pl-8 animate-fade-in">
            {/* Main Dashboard Image */}
            <div className="relative rounded-2xl overflow-hidden shadow-card-hover border border-border/50 bg-card">
              <Image
                src="/assets/hero-dashboard.png"
                alt="SevaLink Hospital Dashboard showing ambulance tracking, patient queue, and bed availability"
                className="w-full h-auto"
                width={1200}
                height={675}
                priority
              />
              
              
              {/* Floating Stats Cards */}
              <div className="absolute -left-4 top-1/4 animate-float">
                <div className="bg-card rounded-xl shadow-card p-4 border border-border">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-secondary/20 flex items-center justify-center">
                      <span className="text-secondary text-lg">🚑</span>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Live Ambulances</p>
                      <p className="text-lg font-bold text-foreground">12 Active</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -right-4 bottom-1/4 animate-float" style={{ animationDelay: "1s" }}>
                <div className="bg-card rounded-xl shadow-card p-4 border border-border">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-seva-green-light flex items-center justify-center">
                      <span className="text-secondary text-lg">🛏️</span>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Beds Available</p>
                      <p className="text-lg font-bold text-secondary">34 / 120</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Background Decoration */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] rounded-full bg-gradient-to-br from-primary/5 to-secondary/5 blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
