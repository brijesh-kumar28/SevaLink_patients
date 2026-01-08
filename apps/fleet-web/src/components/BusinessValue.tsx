
import { TrendingUp, DollarSign, Clock, Database, ArrowUpRight } from "lucide-react";
import Image from "next/image";

const benefits = [
  {
    icon: TrendingUp,
    text: "Higher utilization rate across your entire fleet",
  },
  {
    icon: DollarSign,
    text: "Lower operational costs with smart automation",
  },
  {
    icon: Clock,
    text: "Predictable revenue with consistent bookings",
  },
  {
    icon: Database,
    text: "Data-driven decisions for fleet optimization",
  },
];

const BusinessValue = () => {
  return (
    <section className="py-20 lg:py-28 bg-primary relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")`,
          }}
        />
      </div>
      
      <div className="container relative mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Content */}
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-8">
              Turn Fleet Operations Into a{" "}
              <span className="text-red-600">Scalable Business</span>
            </h2>
            
            <div className="space-y-5">
              {benefits.map((benefit, index) => (
                <div 
                  key={index} 
                  className="group flex items-start gap-4 p-4 rounded-xl bg-primary-foreground/5 hover:bg-primary-foreground/10 border border-primary-foreground/10 hover:border-primary-foreground/20 transition-all duration-300 cursor-pointer"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary-foreground/20 flex items-center justify-center group-hover:bg-red-600 group-hover:scale-110 transition-all duration-300">
                    <benefit.icon className="w-6 h-6 text-primary-foreground group-hover:text-white transition-colors duration-300" />
                  </div>
                  <div className="flex-1">
                    <p className="text-lg text-primary-foreground/90 leading-relaxed group-hover:text-primary-foreground transition-colors duration-300">
                      {benefit.text}
                    </p>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-primary-foreground/50 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
                </div>
              ))}
            </div>
          </div>
          
          {/* Right - Stats Card with Image */}
          <div className="relative">
            {/* Analytics Image Preview */}
            <div className="group relative rounded-2xl overflow-hidden mb-6 shadow-2xl hover:shadow-3xl transition-shadow duration-500">
              <Image 
                src="/assets/feature-analytics.png" 
                alt="Fleet Analytics Dashboard"
                width={500}
                height={400}
                className="w-full h-auto group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-60" />
              
              {/* Interactive overlay elements */}
              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center">
                <span className="px-3 py-1.5 rounded-full bg-green-600/90 text-white text-xs font-medium backdrop-blur-sm flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                  Live Data
                </span>
                <span className="px-3 py-1.5 rounded-full bg-primary-foreground/20 text-white text-xs font-medium backdrop-blur-sm">
                  Real-time analytics
                </span>
              </div>
            </div>
            
            {/* Stats Cards */}
            <div className="bg-card rounded-2xl p-6 lg:p-8 shadow-xl hover:shadow-2xl transition-shadow duration-500 relative overflow-hidden">
              {/* Background Decoration */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-primary/5 rounded-bl-full transform translate-x-20 -translate-y-20" />
              
              <h3 className="text-xl font-bold text-foreground mb-6 relative z-10">
                Average Partner Results
              </h3>
              
              <div className="grid grid-cols-2 gap-4 relative z-10">
                {[
                  { value: "35%", label: "Increase in bookings", color: "primary" },
                  { value: "50%", label: "Reduction in idle time", color: "success" },
                  { value: "2x", label: "Faster dispatching", color: "emergency" },
                  { value: "7 days", label: "Payout cycle", color: "primary" },
                ].map((stat, index) => (
                  <div 
                    key={index}
                    className="group/stat text-center p-5 rounded-xl bg-muted/50 hover:bg-muted border border-transparent hover:border-primary/20 hover:-translate-y-2 hover:shadow-lg transition-all duration-300 cursor-pointer"
                  >
                    <p className={`text-3xl lg:text-4xl font-bold mb-2 group-hover/stat:scale-110 transition-transform duration-300 ${
                      stat.color === 'primary' ? 'text-primary' :
                      stat.color === 'success' ? 'text-success' : 'text-emergency'
                    }`}>{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>
              
              <p className="mt-6 text-xs text-muted-foreground text-center relative z-10">
                *Based on data from 500+ active fleet partners
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BusinessValue;
