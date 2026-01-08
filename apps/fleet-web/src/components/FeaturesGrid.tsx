
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

const features = [
  {
    image: "/assets/feature-dispatch.png",
    title: "Smart Dispatch System",
    description: "AI-powered auto-dispatch assigns the nearest available ambulance to every emergency request instantly.",
    highlight: "60% faster response",
  },
  {
    image: "/assets/feature-tracking.png",
    title: "Live Vehicle Tracking",
    description: "Real-time GPS tracking of all vehicles with route optimization and ETA predictions.",
    highlight: "24/7 visibility",
  },
  {
    image: "/assets/feature-driver.png",
    title: "Driver Management",
    description: "Complete driver profiles, shift scheduling, performance tracking, and instant communication.",
    highlight: "Full control",
  },
  {
    image: "/assets/feature-status.png",
    title: "Ambulance Status Control",
    description: "Toggle vehicle availability, track maintenance schedules, and manage fleet capacity.",
    highlight: "Real-time status",
  },
  {
    image: "/assets/feature-billing.png",
    title: "Trip & Billing Management",
    description: "Automated trip logging, fare calculation, invoicing, and transparent billing history.",
    highlight: "Zero paperwork",
  },
  {
    image: "/assets/feature-analytics.png",
    title: "Fleet Performance Analytics",
    description: "Comprehensive dashboards with utilization rates, revenue tracking, and operational insights.",
    highlight: "Data-driven decisions",
  },
];

const FeaturesGrid = () => {
  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
            <ArrowUpRight className="w-4 h-4" />
            <span>Platform Features</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Everything You Need to{" "}
            <span className="text-blue-600">Scale Your Fleet</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Powerful tools designed specifically for ambulance fleet operations.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative bg-card rounded-2xl shadow-card border border-border hover:border-primary/50 hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 cursor-pointer overflow-hidden"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Image Container */}
              <div className="relative h-48 overflow-hidden">
                <Image 
                  src={feature.image} 
                  alt={feature.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
                
                {/* Highlight Badge - Positioned on image */}
                <div className="absolute top-4 right-4">
                  <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-green-600/90 text-white text-xs font-medium backdrop-blur-sm group-hover:scale-105 transition-all duration-300 shadow-lg">
                    <span className="w-1.5 h-1.5 rounded-full bg-white mr-2 animate-pulse" />
                    {feature.highlight}
                  </span>
                </div>
                
                {/* Interactive hover overlay */}
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-500" />
              </div>
              
              {/* Content */}
              <div className="relative p-6">
                {/* Glow Effect */}
                <div className="absolute -inset-1 rounded-b-2xl bg-primary/10 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 -z-10" />
                
                <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  {feature.description}
                </p>
                
                {/* Learn More Link with Enhanced Animation */}
                <div className="pt-4 border-t border-border group-hover:border-primary/30 transition-colors duration-300">
                  <a 
                    href="#" 
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary group-hover:gap-3 transition-all duration-300"
                  >
                    <span className="relative">
                      Learn more
                      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
                    </span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                  </a>
                </div>
              </div>
              
              {/* Decorative corner glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full transform translate-x-16 -translate-y-16 group-hover:translate-x-8 group-hover:-translate-y-8 transition-transform duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesGrid;
