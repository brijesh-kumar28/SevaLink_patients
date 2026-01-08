
import Image from "next/image";
import { Building2, UserCheck, Headphones, MapPin } from "lucide-react";

const safetyFeatures = [
  {
    icon: Building2,
    title: "Verified hospitals & users",
    description: "Every request comes from verified sources",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=400&h=200&fit=crop&auto=format",
  },
  {
    icon: UserCheck,
    title: "Secure driver profile",
    description: "Your information is protected and verified",
    image: "https://images.unsplash.com/photo-1633265486064-086b219458ec?w=400&h=200&fit=crop&auto=format",
  },
  {
    icon: Headphones,
    title: "24/7 emergency support",
    description: "Help is always just a tap away",
    image: "https://images.unsplash.com/photo-1553775282-20af80779df7?w=400&h=200&fit=crop&auto=format",
  },
  {
    icon: MapPin,
    title: "Location safety tracking",
    description: "Real-time tracking for your safety",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=200&fit=crop&auto=format",
  },
];

export function TrustSafety() {
  return (
    <section className="py-20 bg-accent/5">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-semibold mb-4">
            <span className="text-lg">🛡️</span>
            Trust & Safety
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Your Safety is Our Priority
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            We've built comprehensive safety features to protect you on every trip.
          </p>
        </div>

        {/* Safety Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {safetyFeatures.map((feature, index) => (
            <div
              key={feature.title}
              className="group text-center animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image with Icon */}
              <div className="relative mb-6">
                <div className="w-24 h-24 mx-auto rounded-full bg-accent/10 flex items-center justify-center group-hover:scale-110 transition-all duration-300 overflow-hidden shadow-lg">
                  <Image 
                    src={feature.image}
                    alt={feature.title}
                    fill
                    className="object-cover opacity-80"
                    sizes="96px"
                  />
                  <feature.icon className="w-10 h-10 text-accent relative z-10" />
                </div>
                {/* Decorative ring */}
                <div className="absolute inset-0 w-24 h-24 mx-auto rounded-full border-2 border-accent/20 group-hover:border-accent/40 group-hover:scale-125 transition-all duration-500" />
              </div>

              {/* Content */}
              <h3 className="font-display font-semibold text-lg text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-xs mx-auto">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
