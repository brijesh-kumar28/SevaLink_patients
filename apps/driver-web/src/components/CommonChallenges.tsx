
import Image from "next/image";
import { Card, CardContent } from "@sevalink/ui";
import { Clock, PhoneMissed, CircleHelp, FileX } from "lucide-react";

const challenges = [
  {
    icon: Clock,
    title: "Long waiting for calls",
    description: "Hours of idle time waiting for emergency requests",
    image: "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?w=400&h=200&fit=crop&auto=format",
  },
  {
    icon: PhoneMissed,
    title: "Missed trips",
    description: "Losing opportunities due to poor communication",
    image: "https://images.unsplash.com/photo-1560582861-45078880e48e?w=400&h=200&fit=crop&auto=format",
  },
  {
    icon: CircleHelp,
    title: "Payment uncertainty",
    description: "Unclear fares and delayed payments",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=200&fit=crop&auto=format",
  },
  {
    icon: FileX,
    title: "No digital tracking",
    description: "Manual records and no trip history",
    image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=400&h=200&fit=crop&auto=format",
  },
];

export function CommonChallenges() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-warning/10 text-warning text-sm font-semibold mb-4">
            <span className="text-lg">⚠️</span>
            Common Challenges
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Challenges Independent Drivers Face
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            We understand the struggles you face every day. That is why we built SevaLink.
          </p>
        </div>

        {/* Challenges Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {challenges.map((challenge, index) => (
            <Card
              key={challenge.title}
              className="animate-slide-up overflow-hidden group border border-border/50 hover:border-primary/30 bg-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image */}
              <div className="relative h-40 overflow-hidden">
                <Image 
                  src={challenge.image} 
                  alt={challenge.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
              </div>
              
              <CardContent className="p-6 pt-4 relative -mt-8">
                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-sm">
                  <challenge.icon className="w-6 h-6 text-primary" />
                </div>
                
                <h3 className="font-display font-semibold text-lg text-foreground mb-2">
                  {challenge.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {challenge.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
