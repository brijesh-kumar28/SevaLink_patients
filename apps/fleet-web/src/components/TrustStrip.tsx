
import { CalendarCheck, Radio, Clock, Wallet } from "lucide-react";

const trustItems = [
  {
    icon: CalendarCheck,
    text: "More emergency bookings",
    href: "#bookings",
  },
  {
    icon: Radio,
    text: "Smart auto-dispatch",
    href: "#dispatch",
  },
  {
    icon: Clock,
    text: "Reduced idle time",
    href: "#efficiency",
  },
  {
    icon: Wallet,
    text: "Faster payouts",
    href: "#payouts",
  },
];

const TrustStrip = () => {
  return (
    <section id="trust-strip" className="relative py-8 bg-primary overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
            backgroundSize: '32px 32px',
          }}
        />
      </div>
      
      <div className="container relative mx-auto px-4 lg:px-8">
        <div className="flex flex-wrap justify-center items-center gap-6 lg:gap-12">
          {trustItems.map((item, index) => (
            <a
              key={index}
              href={item.href}
              className="group flex items-center gap-3 text-primary-foreground cursor-pointer hover:scale-105 transition-all duration-300"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary-foreground/20 group-hover:bg-primary-foreground/30 group-hover:scale-110 transition-all duration-300">
                <item.icon className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
              </div>
              <span className="text-sm lg:text-base font-medium whitespace-nowrap group-hover:translate-x-1 transition-transform duration-300">
                {item.text}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustStrip;
