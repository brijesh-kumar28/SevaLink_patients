'use client';

import { useState } from "react";
import Image, { StaticImageData } from "next/image";
import { ChevronRight, MapPin, Clock, Video, Phone, MessageSquare, Upload } from "lucide-react";
import ambulanceImage from "@/assets/ambulance.png";
import teleconsultImage from "@/assets/teleconsult.png";
import hospitalImage from "@/assets/hospital.png";
import homecareImage from "@/assets/homecare.png";
import pharmacyImage from "@/assets/pharmacy.png";
import mruImage from "@/assets/mru.png";
import labTestsImage from "@/assets/lab-tests.png";
import aiTriageImage from "@/assets/ai-triage.png";

interface Service {
  id: string;
  title: string;
  description: string;
  image: StaticImageData;
  status: string;
  statusType: "success" | "warning" | "info" | "emergency";
  features: string[];
  cta: string;
}

const services: Service[] = [
  {
    id: "emergency",
    title: "Emergency Ambulance",
    description: "24/7 emergency response with GPS tracking",
    image: ambulanceImage,
    status: "ETA: 8-12 mins",
    statusType: "emergency",
    features: ["Live GPS tracking", "Paramedic onboard", "Hospital coordination"],
    cta: "Book Now",
  },
  {
    id: "ai-triage",
    title: "AI Triage System",
    description: "Get instant AI-powered health assessments",
    image: aiTriageImage,
    status: "Always Available",
    statusType: "success",
    features: ["Symptom analysis", "Care recommendations", "Priority assessment"],
    cta: "Start Check",
  },
  {
    id: "teleconsult",
    title: "Teleconsultation",
    description: "Video, audio, or chat with certified doctors",
    image: teleconsultImage,
    status: "Doctors Online",
    statusType: "success",
    features: ["Video consultation", "Audio call", "Chat support"],
    cta: "Connect Now",
  },
  {
    id: "appointments",
    title: "Hospital Appointments",
    description: "Book appointments at top hospitals",
    image: hospitalImage,
    status: "15+ Specialties",
    statusType: "info",
    features: ["Specialty filter", "Time slot picker", "Instant confirmation"],
    cta: "Book Appointment",
  },
  {
    id: "homecare",
    title: "Homecare Services",
    description: "Professional healthcare at your doorstep",
    image: homecareImage,
    status: "Same Day Available",
    statusType: "success",
    features: ["Nurse visits", "Physiotherapy", "Elder care"],
    cta: "Schedule Visit",
  },
  {
    id: "pharmacy",
    title: "Pharmacy",
    description: "Order medicines with prescription upload",
    image: pharmacyImage,
    status: "2-hour Delivery",
    statusType: "info",
    features: ["Prescription upload", "Medicine reminders", "Auto-refill"],
    cta: "Order Medicines",
  },
  {
    id: "mru",
    title: "MRU (Micro Response Unit)",
    description: "Rapid first-response for medical emergencies",
    image: mruImage,
    status: "Arrives in 15-20 mins",
    statusType: "warning",
    features: ["Basic life support", "First aid", "Stabilization"],
    cta: "Request MRU",
  },
  {
    id: "lab-tests",
    title: "Lab Tests",
    description: "Home sample collection or lab visit",
    image: labTestsImage,
    status: "Results in 24hrs",
    statusType: "info",
    features: ["Home collection", "Lab visit", "Digital reports"],
    cta: "Book Test",
  },
];

export function ServicesDashboard() {
  const [hoveredService, setHoveredService] = useState<string | null>(null);
  const [expandedService, setExpandedService] = useState<string | null>(null);

  const getStatusColor = (type: string) => {
    switch (type) {
      case "emergency":
        return "bg-emergency/10 text-emergency";
      case "success":
        return "bg-secondary/10 text-secondary";
      case "warning":
        return "bg-amber-500/10 text-amber-600";
      case "info":
      default:
        return "bg-primary/10 text-primary";
    }
  };

  return (
    <section id="services" className="py-16 lg:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="font-heading text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Complete Healthcare Services
          </h2>
          <p className="text-muted-foreground text-lg">
            From emergency response to routine care — access all healthcare services in one place.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <div
              key={service.id}
              onMouseEnter={() => setHoveredService(service.id)}
              onMouseLeave={() => setHoveredService(null)}
              onClick={() => setExpandedService(expandedService === service.id ? null : service.id)}
              className={`group relative bg-card rounded-2xl border border-border overflow-hidden cursor-pointer transition-smooth ${
                hoveredService === service.id ? "shadow-card-hover -translate-y-1" : "shadow-card"
              } ${service.id === "emergency" ? "ring-2 ring-emergency/20" : ""}`}
            >
              {/* Image */}
              <div className="relative h-40 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                
                {/* Status Badge */}
                <div className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(service.statusType)} ${
                  service.statusType === "emergency" ? "animate-pulse" : ""
                }`}>
                  {service.status}
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {service.description}
                </p>

                {/* Features (expanded) */}
                <div className={`overflow-hidden transition-all duration-300 ${
                  expandedService === service.id ? "max-h-40 opacity-100 mb-4" : "max-h-0 opacity-0"
                }`}>
                  <div className="space-y-2">
                    {service.features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Interactive Elements for specific services */}
                {service.id === "teleconsult" && expandedService === service.id && (
                  <div className="flex gap-2 mb-4">
                    <button className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-primary/10 text-primary rounded-lg text-sm font-medium hover:bg-primary/20 transition-smooth">
                      <Video className="w-4 h-4" />
                      Video
                    </button>
                    <button className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-primary/10 text-primary rounded-lg text-sm font-medium hover:bg-primary/20 transition-smooth">
                      <Phone className="w-4 h-4" />
                      Audio
                    </button>
                    <button className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-primary/10 text-primary rounded-lg text-sm font-medium hover:bg-primary/20 transition-smooth">
                      <MessageSquare className="w-4 h-4" />
                      Chat
                    </button>
                  </div>
                )}

                {service.id === "pharmacy" && expandedService === service.id && (
                  <div className="flex items-center gap-2 mb-4 p-3 bg-muted rounded-lg">
                    <Upload className="w-5 h-5 text-primary" />
                    <span className="text-sm text-muted-foreground">Drag & drop prescription</span>
                  </div>
                )}

                {service.id === "lab-tests" && expandedService === service.id && (
                  <div className="flex gap-2 mb-4">
                    <button className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium">
                      Home
                    </button>
                    <button className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-muted text-foreground rounded-lg text-sm font-medium">
                      Lab Visit
                    </button>
                  </div>
                )}

                {service.id === "emergency" && expandedService === service.id && (
                  <div className="mb-4 p-3 bg-emergency/5 rounded-lg">
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="w-4 h-4 text-emergency" />
                      <span className="text-foreground">Live map tracking enabled</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm mt-1">
                      <Clock className="w-4 h-4 text-emergency" />
                      <span className="text-emergency font-medium">Estimated: 8-12 mins</span>
                    </div>
                  </div>
                )}

                {/* CTA Button */}
                <button className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl font-medium text-sm transition-smooth ${
                  service.id === "emergency"
                    ? "bg-emergency text-emergency-foreground hover:bg-emergency/90"
                    : "bg-primary text-primary-foreground hover:bg-primary/90"
                }`}>
                  {service.cta}
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
