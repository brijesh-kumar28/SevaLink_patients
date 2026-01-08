
import Image from "next/image";
import { Button } from '@sevalink/ui';
import { Car, Phone } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/assets/brand/hero-ambulance.jpg"
          alt="Ambulance on duty"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/95 via-foreground/80 to-foreground/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/50 to-transparent" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 border border-primary/30 backdrop-blur-sm mb-6 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm font-medium text-primary-foreground/90">Now accepting new drivers</span>
          </div>

          {/* Headline */}
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6 animate-slide-up">
            Get More Emergency Trips.{" "}
            <span className="text-primary">Get Paid Faster.</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 leading-relaxed animate-slide-up" style={{ animationDelay: "0.1s" }}>
            SevaLink connects independent ambulance drivers with verified emergency requests and hospitals. Start earning on your own terms.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <Button variant="default" size="lg" className="gap-3">
              <Car className="w-5 h-5" />
              Join as Driver
            </Button>
            <Button variant="outline" size="lg" className="gap-3">
              <Phone className="w-5 h-5" />
              Talk to Support
            </Button>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-8 mt-12 pt-8 border-t border-primary-foreground/20 animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <div>
              <div className="text-3xl font-display font-bold text-primary">5,000+</div>
              <div className="text-sm text-primary-foreground/70">Active Drivers</div>
            </div>
            <div>
              <div className="text-3xl font-display font-bold text-primary">50K+</div>
              <div className="text-sm text-primary-foreground/70">Trips Completed</div>
            </div>
            <div>
              <div className="text-3xl font-display font-bold text-primary">100+</div>
              <div className="text-sm text-primary-foreground/70">Partner Hospitals</div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 right-0 w-1/3 h-32 bg-gradient-to-t from-background to-transparent z-10" />
    </section>
  );
}
