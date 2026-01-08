
import { Button } from '@sevalink/ui';
import { Truck, Calendar, Users, ArrowRight } from "lucide-react";

const FinalCTA = () => {
  return (
    <section className="py-20 lg:py-28 bg-background relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-red-600/5 rounded-full blur-3xl" />
      </div>
      
      <div className="container relative mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          {/* Icon */}
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-blue-600 mb-8">
            <Truck className="w-10 h-10 text-white" />
          </div>
          
          {/* Headline */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground mb-6 leading-tight">
            Put Every Ambulance to Work.{" "}
            <span className="text-red-600">Every Minute.</span>
          </h2>
          
          <p className="text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            Join 500+ fleet partners who are already maximizing their ambulance utilization 
            and growing their business with SevaLink.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
            <Button variant="default" size="lg" className="group">
              <Calendar className="w-5 h-5 group-hover:scale-110 transition-transform" />
              Schedule Fleet Demo
              <ArrowRight className="w-5 h-5 ml-1 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline" size="lg" className="group">
              <Users className="w-5 h-5 group-hover:scale-110 transition-transform" />
              Talk to Fleet Partnership Team
            </Button>
          </div>
          
          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-600" />
              <span>Free demo, no commitment</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-600" />
              <span>Setup in 24 hours</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-600" />
              <span>Dedicated onboarding support</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
