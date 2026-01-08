
import Image from "next/image";
import { 
  Truck,
  UserX, 
  HelpCircle, 
  FileWarning,
  AlertTriangle,
  TrendingDown
} from "lucide-react";

const problems = [
  {
    icon: Truck,
    title: "Ambulance Arrives Without Notice",
    description: "Emergency staff scrambles when patients arrive unexpectedly, wasting critical minutes.",
    stat: "45%",
    statLabel: "delayed admissions",
    image: "/assets/ambulance-alert.png",
  },
  {
    icon: UserX,
    title: "Staff Not Prepared",
    description: "Doctors and nurses lack advance patient information, delaying treatment decisions.",
    stat: "8 min",
    statLabel: "average delay",
    image: "/assets/staff-ready.png",
  },
  {
    icon: HelpCircle,
    title: "Bed Availability Confusion",
    description: "Manual bed tracking leads to chaos during peak hours and emergency surges.",
    stat: "30%",
    statLabel: "bed conflicts",
    image: "/assets/bed-management.png",
  },
  {
    icon: FileWarning,
    title: "Manual Calls & Paperwork",
    description: "Phone calls and paper forms slow down the entire admission process.",
    stat: "15 min",
    statLabel: "wasted per case",
    image: "/assets/digital-records.png",
  },
];

export function ProblemSection() {
  return (
    <section className="py-12 md:py-16 lg:py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 md:mb-12 lg:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-seva-orange-light border border-seva-orange/20 mb-6">
            <AlertTriangle className="w-4 h-4 text-seva-orange" />
            <span className="text-sm font-medium text-seva-orange">
              The Challenge
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Why Hospitals Struggle{" "}
            <span className="text-seva-orange">During Emergencies</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Every minute counts in emergency care. These common problems cost lives.
          </p>
        </div>

        {/* Problem Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="seva-card group relative overflow-hidden"
            >
              {/* Background Gradient on Hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-seva-orange-light to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative">
                {/* Image Container */}
                <div className="relative h-32 -mx-6 -mt-6 mb-4 overflow-hidden bg-gradient-to-br from-seva-orange-light/30 to-muted/30 rounded-t-2xl">
                  <Image 
                    src={problem.image} 
                    alt={problem.title}
                    fill
                    className="object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                    sizes="(min-width: 1024px) 260px, (min-width: 768px) 320px, 100vw"
                    priority={index === 0}
                  />
                  {/* Problem overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
                  
                  {/* Number Badge */}
                  <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-seva-orange text-white flex items-center justify-center shadow-lg">
                    <span className="text-sm font-bold">{index + 1}</span>
                  </div>
                </div>

                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-seva-orange-light flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 -mt-8 relative z-10 border-4 border-card">
                  <problem.icon className="w-6 h-6 text-seva-orange" />
                </div>

                {/* Content */}
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {problem.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {problem.description}
                </p>

                {/* Impact Stat */}
                <div className="flex items-center gap-2 pt-3 border-t border-border">
                  <TrendingDown className="w-4 h-4 text-seva-orange" />
                  <span className="text-lg font-bold text-seva-orange">{problem.stat}</span>
                  <span className="text-xs text-muted-foreground">{problem.statLabel}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
