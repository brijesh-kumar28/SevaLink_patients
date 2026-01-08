
import Image from "next/image";
import { 
  MapPin, 
  Monitor, 
  GraduationCap, 
  Lock, 
  HeadphonesIcon,
  CheckCircle2,
  Building2,
  TrendingUp
} from "lucide-react";

const trustPoints = [
  {
    icon: MapPin,
    text: "Built for Indian hospitals",
    detail: "Localized for Indian healthcare workflows",
  },
  {
    icon: Monitor,
    text: "Works on web & tablet",
    detail: "Access from any device, anywhere",
  },
  {
    icon: GraduationCap,
    text: "Minimal training required",
    detail: "Intuitive UI, learn in under 1 hour",
  },
  {
    icon: Lock,
    text: "Secure & compliant",
    detail: "HIPAA compliant, encrypted data",
  },
  {
    icon: HeadphonesIcon,
    text: "Dedicated support team",
    detail: "24/7 support, <30 min response",
  },
];

const stats = [
  { value: "200+", label: "Hospitals", icon: Building2 },
  { value: "50K+", label: "Emergency Cases", icon: TrendingUp },
  { value: "99.9%", label: "Uptime", icon: CheckCircle2 },
  { value: "<2min", label: "Avg Response", icon: MapPin },
];

export function WhyTrustUsSection() {
  return (
    <section className="py-12 md:py-16 lg:py-20 bg-muted/30 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/5 to-transparent" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent border border-primary/20 mb-6">
              <Building2 className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-accent-foreground">
                Why Choose Us
              </span>
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Why Hospitals{" "}
              <span className="seva-gradient-text">Trust Us</span>
            </h2>

            <p className="text-lg text-muted-foreground mb-8 max-w-lg">
              SevaLink is designed ground-up for the unique challenges of 
              Indian healthcare infrastructure. We understand your needs.
            </p>

            {/* Trust Points with Images */}
            <div className="space-y-3">
              {trustPoints.map((point, index) => (
                <div 
                  key={index}
                  className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border hover:border-primary/30 hover:shadow-card transition-all duration-300 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors flex-shrink-0">
                    <point.icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <span className="font-medium text-foreground block">
                      {point.text}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {point.detail}
                    </span>
                  </div>
                  <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0" />
                </div>
              ))}
            </div>
          </div>

          {/* Right - Stats with Images */}
          <div className="space-y-6">
            {/* Main Image Card */}
            <div className="relative rounded-2xl overflow-hidden shadow-elegant">
              <div className="relative h-64">
                <Image 
                  src="/assets/analytics-dashboard.png" 
                  alt="Hospital Analytics Dashboard"
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 540px, (min-width: 768px) 480px, 100vw"
                  priority
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/50 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <h4 className="text-xl font-bold text-primary-foreground mb-1">Real-time Analytics</h4>
                <p className="text-sm text-primary-foreground/80">Monitor hospital performance instantly</p>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <div 
                  key={index}
                  className="seva-card text-center py-6 group hover:border-primary/30"
                >
                  <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center mx-auto mb-3 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <stat.icon className="w-5 h-5" />
                  </div>
                  <div className="text-3xl md:text-4xl font-bold seva-gradient-text mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Secondary Image */}
            <div className="relative rounded-2xl overflow-hidden shadow-card">
              <div className="relative h-40">
                <Image 
                  src="/assets/staff-ready.png" 
                  alt="Hospital Staff"
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 520px, (min-width: 768px) 480px, 100vw"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-secondary/80 via-secondary/40 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <h4 className="text-lg font-bold text-secondary-foreground">Expert Team Ready</h4>
                <p className="text-xs text-secondary-foreground/80">Prepared before patient arrives</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

