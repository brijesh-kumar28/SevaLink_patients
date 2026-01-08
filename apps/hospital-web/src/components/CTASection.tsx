
import { Button } from '@sevalink/ui';
import { Calendar, Users, ArrowRight, Sparkles } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-12 md:py-16 lg:py-20 bg-primary relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-secondary rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative">
        <div className="max-w-3xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-foreground/10 border border-primary-foreground/20 mb-8">
            <Sparkles className="w-4 h-4 text-primary-foreground" />
            <span className="text-sm font-medium text-primary-foreground">
              Join 200+ Hospitals
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">
            Be Ready Before the<br />
            Patient Arrives.
          </h2>

          <p className="text-lg text-primary-foreground/80 mb-10 max-w-xl mx-auto">
            Transform your hospital emergency response. Save more lives with 
            real-time coordination between ambulances, staff, and beds.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 shadow-lg hover:shadow-xl active:scale-[0.98] transition-all"
            >
              <Calendar className="w-5 h-5" />
              Schedule Live Demo
              <ArrowRight className="w-5 h-5" />
            </Button>
            <Button 
              size="lg" 
              className="bg-transparent border-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:border-primary-foreground/50"
            >
              <Users className="w-5 h-5" />
              Talk to Partnership Team
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center gap-8 mt-12 pt-12 border-t border-primary-foreground/10">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary-foreground">24/7</div>
              <div className="text-sm text-primary-foreground/70">Support Available</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary-foreground">Free</div>
              <div className="text-sm text-primary-foreground/70">Setup & Training</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary-foreground">30 Days</div>
              <div className="text-sm text-primary-foreground/70">Risk-Free Trial</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
