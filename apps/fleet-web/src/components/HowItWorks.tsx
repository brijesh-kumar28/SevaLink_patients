
import { Phone, Truck, Bell, MapPin, CheckCircle, ArrowRight } from "lucide-react";
import Image from "next/image";

const steps = [
  {
    icon: Phone,
    title: "Emergency Request",
    description: "Request received from hospital, patient, or SevaLink network",
    status: "Incoming",
    image: "/assets/step-request.png",
    color: "emergency",
  },
  {
    icon: Truck,
    title: "Auto-Assignment",
    description: "Nearest available ambulance automatically assigned",
    status: "Processing",
    image: "/assets/step-assign.png",
    color: "primary",
  },
  {
    icon: Bell,
    title: "Driver Notified",
    description: "Driver receives instant notification with trip details",
    status: "Alert Sent",
    image: "/assets/step-notify.png",
    color: "primary",
  },
  {
    icon: MapPin,
    title: "Live Tracking",
    description: "Real-time GPS tracking enabled for all parties",
    status: "Tracking",
    image: "/assets/step-tracking.png",
    color: "primary",
  },
  {
    icon: CheckCircle,
    title: "Trip Complete",
    description: "Trip logged, rated, and payout processed automatically",
    status: "Complete",
    image: "/assets/step-complete.png",
    color: "success",
  },
];

const HowItWorks = () => {
  return (
    <section className="py-20 lg:py-28 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
            <ArrowRight className="w-4 h-4" />
            <span>How It Works</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Seamless Fleet Operations,{" "}
            <span className="text-blue-600">End-to-End</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            From emergency request to payout — every step automated, tracked, and optimized.
          </p>
        </div>

        {/* Steps - Vertical Layout for Better Visibility */}
        <div className="max-w-5xl mx-auto space-y-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Step Card */}
              <div className={`group relative bg-card rounded-3xl overflow-hidden shadow-lg border-2 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 ${
                step.color === "emergency" 
                  ? "border-red-600/30 hover:border-red-600" 
                  : step.color === "success" 
                    ? "border-green-600/30 hover:border-green-600" 
                    : "border-primary/30 hover:border-primary"
              }`}>
                {/* Animated Background Glow */}
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
                  step.color === "emergency" 
                    ? "bg-gradient-to-r from-red-600/5 via-transparent to-red-600/5" 
                    : step.color === "success" 
                      ? "bg-gradient-to-r from-green-600/5 via-transparent to-green-600/5" 
                      : "bg-gradient-to-r from-primary/5 via-transparent to-primary/5"
                }`} />

                <div className={`flex flex-col lg:flex-row ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                  {/* Image Section */}
                  <div className="relative lg:w-1/2 h-64 lg:h-80 overflow-hidden">
                    <Image 
                      src={step.image} 
                      alt={step.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    {/* Image Overlay */}
                    <div className={`absolute inset-0 transition-opacity duration-500 ${
                      step.color === "emergency" 
                        ? "bg-gradient-to-t from-red-600/40 to-transparent" 
                        : step.color === "success" 
                          ? "bg-gradient-to-t from-green-600/40 to-transparent" 
                          : "bg-gradient-to-t from-primary/40 to-transparent"
                    }`} />
                    
                    {/* Step Number Badge */}
                    <div className={`absolute top-4 left-4 w-14 h-14 rounded-2xl flex items-center justify-center text-white text-xl font-bold shadow-xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6 ${
                      step.color === "emergency" 
                        ? "bg-red-600" 
                        : step.color === "success" 
                          ? "bg-green-600" 
                          : "bg-primary"
                    }`}>
                      {index + 1}
                    </div>

                    {/* Floating Status on Image */}
                    <div className={`absolute bottom-4 right-4 px-4 py-2 rounded-xl text-white text-sm font-semibold backdrop-blur-md transition-all duration-300 group-hover:scale-105 ${
                      step.color === "emergency" 
                        ? "bg-red-600/80" 
                        : step.color === "success" 
                          ? "bg-green-600/80" 
                          : "bg-primary/80"
                    }`}>
                      <span className={`inline-block w-2 h-2 rounded-full mr-2 ${
                        step.color === "emergency" ? "bg-white animate-ping" : "bg-white"
                      }`} />
                      {step.status}
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="lg:w-1/2 p-8 lg:p-12 flex flex-col justify-center relative z-10">
                    {/* Icon */}
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 ${
                      step.color === "emergency" 
                        ? "bg-red-600/20 group-hover:bg-red-600" 
                        : step.color === "success" 
                          ? "bg-green-600/20 group-hover:bg-green-600" 
                          : "bg-primary/10 group-hover:bg-primary"
                    }`}>
                      <step.icon className={`w-8 h-8 transition-colors duration-300 group-hover:text-white ${
                        step.color === "emergency" 
                          ? "text-emergency" 
                          : step.color === "success" 
                            ? "text-success" 
                            : "text-primary"
                      }`} />
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl lg:text-3xl font-bold text-foreground mb-4 group-hover:translate-x-2 transition-transform duration-300">
                      {step.title}
                    </h3>

                    {/* Description */}
                    <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                      {step.description}
                    </p>

                    {/* Feature Highlights */}
                    <div className="flex flex-wrap gap-3">
                      {step.color === "emergency" && (
                        <>
                          <span className="px-3 py-1.5 bg-emergency/10 text-emergency rounded-full text-sm font-medium">24/7 Active</span>
                          <span className="px-3 py-1.5 bg-emergency/10 text-emergency rounded-full text-sm font-medium">Instant Alert</span>
                        </>
                      )}
                      {step.color === "primary" && index === 1 && (
                        <>
                          <span className="px-3 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium">AI-Powered</span>
                          <span className="px-3 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium">Location Based</span>
                        </>
                      )}
                      {step.color === "primary" && index === 2 && (
                        <>
                          <span className="px-3 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium">Push Notification</span>
                          <span className="px-3 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium">SMS Backup</span>
                        </>
                      )}
                      {step.color === "primary" && index === 3 && (
                        <>
                          <span className="px-3 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium">Real-time GPS</span>
                          <span className="px-3 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium">ETA Updates</span>
                        </>
                      )}
                      {step.color === "success" && (
                        <>
                          <span className="px-3 py-1.5 bg-success/10 text-success rounded-full text-sm font-medium">Auto Payout</span>
                          <span className="px-3 py-1.5 bg-success/10 text-success rounded-full text-sm font-medium">Trip Rating</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Connection Arrow */}
              {index < steps.length - 1 && (
                <div className="flex justify-center py-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center animate-bounce ${
                    steps[index + 1].color === "success" 
                      ? "bg-green-600/20" 
                      : "bg-primary/20"
                  }`}>
                    <ArrowRight className={`w-6 h-6 rotate-90 ${
                      steps[index + 1].color === "success" 
                        ? "text-green-600" 
                        : "text-primary"
                    }`} />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom Summary */}
        <div className="max-w-3xl mx-auto text-center mt-16">
          <div className="bg-gradient-to-r from-primary/10 via-success/10 to-primary/10 rounded-2xl p-8 border border-primary/20">
            <p className="text-xl font-semibold text-foreground mb-2">
              Complete Trip Cycle in Under <span className="text-primary">5 Minutes</span>
            </p>
            <p className="text-muted-foreground">
              From request to payout — fully automated, zero manual intervention needed.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
