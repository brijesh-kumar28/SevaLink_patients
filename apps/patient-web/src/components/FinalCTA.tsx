'use client';

import { AlertTriangle, ArrowRight, Heart } from "lucide-react";
import { Button } from '@sevalink/ui';


export function FinalCTA() {
  return (
    <section id="cta" className="relative py-20 lg:py-32 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        {/* Heartbeat pulse rings */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="w-96 h-96 rounded-full border border-primary/10 animate-pulse-ring" />
          <div className="absolute inset-0 w-96 h-96 rounded-full border border-primary/10 animate-pulse-ring" style={{ animationDelay: "0.5s" }} />
          <div className="absolute inset-0 w-96 h-96 rounded-full border border-primary/10 animate-pulse-ring" style={{ animationDelay: "1s" }} />
        </div>
        
        {/* Floating elements */}
        <div className="absolute top-20 left-20 w-3 h-3 rounded-full bg-emergency/30 animate-float" />
        <div className="absolute top-40 right-40 w-2 h-2 rounded-full bg-primary/30 animate-float" style={{ animationDelay: "0.5s" }} />
        <div className="absolute bottom-40 left-1/4 w-4 h-4 rounded-full bg-secondary/30 animate-float" style={{ animationDelay: "1s" }} />
        <div className="absolute bottom-20 right-20 w-2 h-2 rounded-full bg-primary/30 animate-float" style={{ animationDelay: "1.5s" }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Heartbeat Icon */}
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-emergency/10 mb-8">
            <Heart className="w-10 h-10 text-emergency animate-heartbeat" />
          </div>

          {/* Heading */}
          <h2 className="font-heading text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground mb-6 leading-tight">
            From Emergency to Recovery —{" "}
            <span className="text-gradient-primary">Guided by AI.</span>
          </h2>

          <p className="text-lg lg:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            Join thousands of families who trust SevaLink for their healthcare needs. 
            Emergency is always one click away.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              className="w-full sm:w-auto h-14 px-8 text-lg bg-emergency hover:bg-emergency/90 text-emergency-foreground animate-pulse-emergency shadow-emergency"
            >
              <AlertTriangle className="w-5 h-5 mr-2" />
              Emergency Help
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto h-14 px-8 text-lg border-2 hover:bg-primary hover:text-primary-foreground transition-smooth"
            >
              Create Free Account
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>

          {/* Trust Badges */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center">
                <span className="text-sm">✓</span>
              </div>
              <span className="text-sm">24/7 Available</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center">
                <span className="text-sm">🔒</span>
              </div>
              <span className="text-sm">HIPAA Compliant</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center">
                <span className="text-sm">⚡</span>
              </div>
              <span className="text-sm">Avg 8 min response</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center">
                <span className="text-sm">💚</span>
              </div>
              <span className="text-sm">50K+ Lives Saved</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
