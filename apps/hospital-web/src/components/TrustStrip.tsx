
import { 
  Zap, 
  Clock, 
  HardDrive, 
  Shield,
  CheckCircle2
} from "lucide-react";

const trustItems = [
  {
    icon: Zap,
    text: "Live ambulance alerts",
    stat: "Real-time",
  },
  {
    icon: Clock,
    text: "Faster emergency admissions",
    stat: "3x Faster",
  },
  {
    icon: HardDrive,
    text: "No hardware installation",
    stat: "100% Cloud",
  },
  {
    icon: Shield,
    text: "Secure medical data",
    stat: "HIPAA Ready",
  },
];

export function TrustStrip() {
  return (
    <section className="relative py-8 bg-gradient-to-r from-primary via-primary to-secondary overflow-hidden">
      {/* Animated background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIwOS0xLjc5MS00LTQtNHMtNCAxLjc5MS00IDQgMS43OTEgNCA0IDQgNC0xLjc5MSA0LTR6bTAtMTBjMC0yLjIwOS0xLjc5MS00LTQtNHMtNCAxLjc5MS00IDQgMS43OTEgNCA0IDQgNC0xLjc5MSA0LTR6Ii8+PC9nPjwvZz48L3N2Zz4=')]" />
      </div>
      
      <div className="seva-container relative">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {trustItems.map((item, index) => (
            <div 
              key={index} 
              className="flex flex-col items-center text-center text-primary-foreground group"
            >
              {/* Icon with pulse effect */}
              <div className="relative mb-3">
                <div className="w-14 h-14 rounded-2xl bg-primary-foreground/10 backdrop-blur-sm flex items-center justify-center group-hover:bg-primary-foreground/20 transition-all duration-300 group-hover:scale-110">
                  <item.icon className="w-7 h-7" />
                </div>
                <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-secondary flex items-center justify-center">
                  <CheckCircle2 className="w-3 h-3 text-secondary-foreground" />
                </div>
              </div>
              
              {/* Stat badge */}
              <div className="text-xs font-bold bg-primary-foreground/20 px-3 py-1 rounded-full mb-2">
                {item.stat}
              </div>
              
              {/* Text */}
              <span className="font-medium text-sm lg:text-base">
                {item.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
