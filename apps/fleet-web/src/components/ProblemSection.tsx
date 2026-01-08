
import { AlertTriangle } from "lucide-react";
import Image from "next/image";

const problems = [
  {
    image: "/assets/problem-idle.png",
    title: "Idle Ambulances",
    description: "Vehicles sitting unused while emergencies go unserved nearby.",
    stat: "40%",
    statLabel: "avg. idle time",
  },
  {
    image: "/assets/problem-dispatch.png",
    title: "Manual Dispatch Chaos",
    description: "Phone calls, paperwork, and human error causing delays.",
    stat: "15 min",
    statLabel: "avg. dispatch delay",
  },
  {
    image: "/assets/problem-visibility.png",
    title: "No Real-Time Visibility",
    description: "No idea where your fleet is or which vehicles are available.",
    stat: "Zero",
    statLabel: "live tracking",
  },
  {
    image: "/assets/problem-payment.png",
    title: "Payment Delays",
    description: "Chasing payments and dealing with billing disputes.",
    stat: "30+ days",
    statLabel: "avg. payout wait",
  },
];

const ProblemSection = () => {
  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 text-red-600 text-sm font-semibold mb-6">
            <AlertTriangle className="w-4 h-4" />
            <span>The Challenge</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Why Ambulance Fleets{" "}
            <span className="text-red-600">Lose Revenue</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Traditional fleet operations are plagued by inefficiencies that cost you money every day.
          </p>
        </div>

        {/* Problem Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="group relative bg-card rounded-2xl shadow-card border border-border hover:border-red-600/50 hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 cursor-pointer overflow-hidden"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Image Container */}
              <div className="relative h-44 overflow-hidden">
                <Image 
                  src={problem.image} 
                  alt={problem.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/60 to-transparent" />
                
                {/* Animated pulse on image */}
                <div className="absolute inset-0 bg-red-600/0 group-hover:bg-red-600/10 transition-colors duration-500" />
                
                {/* Corner accent */}
                <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-red-600/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:rotate-12">
                  <AlertTriangle className="w-4 h-4 text-white" />
                </div>
              </div>
              
              {/* Content */}
              <div className="relative p-6 pt-2">
                {/* Title with hover effect */}
                <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-red-600 transition-colors duration-300">
                  {problem.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {problem.description}
                </p>
                
                {/* Animated Stat */}
                <div className="pt-4 border-t border-border group-hover:border-red-600/30 transition-colors duration-300">
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-3xl font-bold text-red-600 group-hover:scale-110 origin-left transition-transform duration-300">{problem.stat}</p>
                      <p className="text-xs text-muted-foreground">{problem.statLabel}</p>
                    </div>
                    {/* Animated indicator */}
                    <div className="w-12 h-12 rounded-full bg-red-600/10 flex items-center justify-center group-hover:bg-red-600 group-hover:scale-110 transition-all duration-300">
                      <div className="w-3 h-3 rounded-full bg-red-600 group-hover:bg-white animate-pulse" />
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Glowing border effect */}
              <div className="absolute inset-0 rounded-2xl border-2 border-red-600/0 group-hover:border-red-600/30 transition-colors duration-500 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
