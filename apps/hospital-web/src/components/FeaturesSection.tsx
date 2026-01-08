
import Image from "next/image";
import { 
  Truck, 
  BedDouble, 
  Users, 
  FileText, 
  BarChart3, 
  Bell,
  ArrowUpRight
} from "lucide-react";

const features = [
  {
    icon: Truck,
    title: "Emergency Integration",
    description: "Real-time connection with ambulance services. Get alerts before patients arrive.",
    color: "primary",
    image: "/assets/ambulance-alert.png",
  },
  {
    icon: BedDouble,
    title: "Smart Bed Management",
    description: "Track bed availability across wards. Automatic allocation during emergencies.",
    color: "secondary",
    image: "/assets/bed-management.png",
  },
  {
    icon: Users,
    title: "Doctor Availability",
    description: "Know which specialists are on-duty. Auto-assign based on case requirements.",
    color: "primary",
    image: "/assets/staff-ready.png",
  },
  {
    icon: FileText,
    title: "Digital Patient Records",
    description: "Paperless admission process. Access complete patient history instantly.",
    color: "secondary",
    image: "/assets/digital-records.png",
  },
  {
    icon: BarChart3,
    title: "Hospital Analytics",
    description: "Track emergency response times, bed utilization, and staff performance.",
    color: "primary",
    image: "/assets/analytics-dashboard.png",
  },
  {
    icon: Bell,
    title: "Real-time Alerts",
    description: "Push notifications for emergencies, bed requests, and critical updates.",
    color: "secondary",
    image: "/assets/alerts-notification.png",
  },
];

export function FeaturesSection() {
  return (
    <section className="py-12 md:py-16 lg:py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 md:mb-12 lg:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-seva-green-light border border-secondary/20 mb-6">
            <span className="text-sm font-medium text-secondary">
              ✨ Key Features
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Everything Your Hospital Needs
          </h2>
          <p className="text-lg text-muted-foreground">
            Comprehensive tools designed specifically for Indian hospitals
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="seva-card group cursor-pointer relative overflow-hidden"
            >
              {/* Feature Image */}
              <div className="relative h-52 -mx-6 -mt-6 mb-5 overflow-hidden bg-muted/20 rounded-t-2xl">
                <Image 
                  src={feature.image} 
                  alt={feature.title}
                  fill
                  className="object-cover transform group-hover:scale-110 transition-transform duration-500"
                  sizes="(min-width: 1024px) 320px, (min-width: 768px) 360px, 100vw"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-card/60 via-transparent to-transparent" />
                
                {/* Floating Icon Badge */}
                <div className={`absolute bottom-4 left-4 w-14 h-14 rounded-xl flex items-center justify-center shadow-lg transition-all duration-300 group-hover:scale-110 ${
                  feature.color === "secondary" 
                    ? "bg-secondary text-secondary-foreground" 
                    : "bg-primary text-primary-foreground"
                }`}>
                  <feature.icon className="w-7 h-7" />
                </div>
              </div>

              <div className="flex items-start justify-between mb-3">
                {/* Content */}
                <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>

                {/* Arrow */}
                <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                  <ArrowUpRight className="w-5 h-5" />
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>

              {/* Interactive Stats */}
              <div className="mt-4 pt-4 border-t border-border flex items-center gap-4">
                <div className="flex items-center gap-1.5">
                  <div className={`w-2 h-2 rounded-full animate-pulse ${
                    feature.color === "secondary" ? "bg-secondary" : "bg-primary"
                  }`} />
                  <span className="text-xs text-muted-foreground">Active</span>
                </div>
                <div className="text-xs text-muted-foreground">
                  Used by 200+ hospitals
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
