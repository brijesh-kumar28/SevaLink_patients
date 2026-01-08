
import { CheckCircle2 } from "lucide-react";

const trustItems = [
  "Verified emergency trips",
  "Transparent fares",
  "Fast digital payouts",
  "24/7 support",
];

export function TrustStrip() {
  return (
    <section className="py-6 bg-secondary border-y border-border/50">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-4">
          {trustItems.map((item, index) => (
            <div
              key={item}
              className="flex items-center gap-2 text-secondary-foreground animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
              <span className="font-medium">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
