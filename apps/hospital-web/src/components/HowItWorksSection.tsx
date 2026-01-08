
import { 
  Phone, 
  Bell, 
  ClipboardList, 
  BedDouble, 
  UserCheck,
  ArrowRight,
  CheckCircle2
} from "lucide-react";
import Image from "next/image";

const steps = [
  {
    icon: Phone,
    title: "Emergency Case Booked",
    description: "Patient or ambulance books emergency through app or call center",
    color: "primary",
    image: "/assets/ambulance-alert.png",
  },
  {
    icon: Bell,
    title: "Hospital Gets Alert",
    description: "Real-time notification with ETA and case severity",
    color: "primary",
    image: "/assets/alerts-notification.png",
  },
  {
    icon: ClipboardList,
    title: "Patient Data Shared",
    description: "Vital signs, medical history, and condition pre-shared",
    color: "primary",
    image: "/assets/digital-records.png",
  },
  {
    icon: BedDouble,
    title: "Bed & Doctor Assigned",
    description: "Automatic allocation based on availability and specialty",
    color: "primary",
    image: "/assets/bed-management.png",
  },
  {
    icon: UserCheck,
    title: "Faster Admission",
    description: "Patient arrives to prepared team, immediate treatment begins",
    color: "secondary",
    image: "/assets/staff-ready.png",
  },
];

export function HowItWorksSection() {
  return (
    <section className="py-12 md:py-16 lg:py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 md:mb-12 lg:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent border border-primary/20 mb-6">
            <CheckCircle2 className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-accent-foreground">
              Simple Process
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            How <span className="seva-gradient-text">SevaLink</span> Works
          </h2>
          <p className="text-lg text-muted-foreground">
            From emergency booking to patient admission in 5 seamless steps
          </p>
        </div>

        {/* Steps Flow */}
        <div className="relative">
          {/* Connection Line - Desktop */}
          <div className="hidden lg:block absolute top-24 left-[10%] right-[10%] h-1 bg-gradient-to-r from-primary via-primary to-secondary rounded-full z-0">
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary to-secondary rounded-full animate-pulse" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-4 relative z-10">
            {steps.map((step, index) => (
              <div key={index} className="relative group">
                {/* Card */}
                <div className="bg-card rounded-2xl border border-border shadow-card hover:shadow-card-hover transition-all duration-300 text-center h-full overflow-hidden">
                  {/* Image */}
                  <div className="relative h-40 overflow-hidden bg-muted/20">
                    <Image
                      src={step.image}
                      alt={step.title}
                      fill
                      className="object-cover transform group-hover:scale-110 transition-transform duration-500"
                      sizes="(min-width: 1024px) 220px, (min-width: 768px) 260px, 100vw"
                      priority={index === 0}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card/60 via-transparent to-transparent" />
                    
                    {/* Step Number Circle - Positioned on the image */}
                    <div className={`absolute -bottom-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110 shadow-lg border-4 border-card ${
                      step.color === "secondary" 
                        ? "bg-secondary text-secondary-foreground" 
                        : "bg-primary text-primary-foreground"
                    }`}>
                      <span className="text-lg font-bold">{index + 1}</span>
                    </div>
                  </div>

                  <div className="p-6 pt-8">
                    {/* Icon */}
                    <div className={`w-14 h-14 rounded-xl mx-auto mb-4 flex items-center justify-center transition-transform duration-300 group-hover:scale-110 ${
                      step.color === "secondary" 
                        ? "bg-seva-green-light text-secondary" 
                        : "bg-accent text-primary"
                    }`}>
                      <step.icon className="w-7 h-7" />
                    </div>

                    {/* Content */}
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Arrow - Mobile/Tablet */}
                {index < steps.length - 1 && (
                  <div className="lg:hidden flex justify-center my-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <ArrowRight className="w-5 h-5 text-primary rotate-90 md:rotate-0" />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
