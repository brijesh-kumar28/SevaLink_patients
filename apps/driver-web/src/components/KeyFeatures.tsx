import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@sevalink/ui";
import { 
  Navigation, 
  Bell, 
  History, 
  BarChart3, 
  Star,
  Shield,
} from "lucide-react";

const features = [
  {
    icon: Navigation,
    title: "Live Navigation",
    description: "Turn-by-turn navigation optimized for emergency routes with real-time traffic updates.",
    gradient: "from-blue-500/20 to-cyan-500/20",
    iconColor: "text-blue-500",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=200&fit=crop&auto=format",
  },
  {
    icon: Bell,
    title: "Instant Alerts",
    description: "Receive push notifications for new trip requests in your area immediately.",
    gradient: "from-primary/20 to-orange-500/20",
    iconColor: "text-primary",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&h=200&fit=crop&auto=format",
  },
  {
    icon: History,
    title: "Trip History",
    description: "Access complete records of all your trips, including routes and earnings.",
    gradient: "from-purple-500/20 to-pink-500/20",
    iconColor: "text-purple-500",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=200&fit=crop&auto=format",
  },
  {
    icon: BarChart3,
    title: "Earnings Dashboard",
    description: "Track your daily, weekly, and monthly earnings with detailed breakdowns.",
    gradient: "from-accent/20 to-emerald-500/20",
    iconColor: "text-accent",
    image: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=400&h=200&fit=crop&auto=format",
  },
  {
    icon: Star,
    title: "Driver Ratings",
    description: "Build your reputation with patient reviews and maintain a high rating.",
    gradient: "from-yellow-500/20 to-orange-500/20",
    iconColor: "text-yellow-500",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=200&fit=crop&auto=format",
  },
  {
    icon: Shield,
    title: "Verified Requests",
    description: "All emergency requests are verified to ensure driver and patient safety.",
    gradient: "from-slate-500/20 to-zinc-500/20",
    iconColor: "text-slate-500",
    image: "https://images.unsplash.com/photo-1633265486064-086b219458ec?w=400&h=200&fit=crop&auto=format",
  },
];

export function KeyFeatures() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-semibold mb-4">
            Key Features
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Everything You Need to Succeed
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Powerful tools designed specifically for independent ambulance drivers.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card
              key={feature.title}
              className="animate-slide-up overflow-hidden group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image */}
              <div className="relative h-36 overflow-hidden">
                <Image 
                  src={feature.image} 
                  alt={feature.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${feature.gradient} via-card/60 to-transparent`} />
              </div>
              
              {/* Gradient Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <CardHeader className="relative pt-4">
                {/* Icon */}
                <div className={`w-12 h-12 rounded-xl bg-background shadow-sm flex items-center justify-center mb-2 group-hover:scale-110 transition-transform duration-300 -mt-10 relative z-10`}>
                  <feature.icon className={`w-6 h-6 ${feature.iconColor}`} />
                </div>
                <CardTitle className="text-foreground">{feature.title}</CardTitle>
              </CardHeader>
              
              <CardContent className="relative">
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
