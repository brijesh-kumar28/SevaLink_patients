"use client";

import { Button } from '@sevalink/ui';
import { Truck, Users, MapPin, Radio, Activity, TrendingUp } from "lucide-react";
import Image from "next/image";

const HeroSection = () => {
  return (
    <section className="relative pt-24 lg:pt-32 pb-16 lg:pb-24 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-accent/30" />
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%231e3a5f' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />
      
      <div className="container relative mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Text Content */}
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 text-red-600 text-sm font-semibold mb-6">
              <Activity className="w-4 h-4" />
              <span>Fleet Operations Platform</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground leading-tight mb-6">
              Manage Your Ambulance Fleet{" "}
              <span className="text-blue-600">Smarter.</span>{" "}
              <span className="text-red-600">Earn More</span> Per Trip.
            </h1>
            
            <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed mb-8">
              SevaLink connects your ambulances with verified emergency requests, smart dispatching, 
              real-time tracking, and transparent payments.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="default" size="lg" className="group">
                <Truck className="w-5 h-5 group-hover:scale-110 transition-transform" />
                Request Fleet Demo
              </Button>
              <Button variant="outline" size="lg" className="group">
                <Users className="w-5 h-5 group-hover:scale-110 transition-transform" />
                Partner with SevaLink
              </Button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-border">
              <div className="group cursor-pointer">
                <p className="text-3xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">500+</p>
                <p className="text-sm text-muted-foreground">Active Fleets</p>
              </div>
              <div className="group cursor-pointer">
                <p className="text-3xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">10K+</p>
                <p className="text-sm text-muted-foreground">Trips Daily</p>
              </div>
              <div className="group cursor-pointer">
                <p className="text-3xl font-bold text-red-600">98%</p>
                <p className="text-sm text-muted-foreground">On-Time Dispatch</p>
              </div>
            </div>
          </div>

          {/* Right - Dashboard Preview */}
          <div className="relative lg:pl-8">
            {/* Main Dashboard Image */}
            <div className="group relative rounded-2xl overflow-hidden shadow-2xl border border-border/50 hover:shadow-3xl hover:border-primary/30 transition-all duration-500 bg-muted/50">
              <div className="w-full aspect-[16/10] relative">
                <Image
                  src="/assets/hero-fleet_dashboard .png"
                  alt="Fleet Dashboard Preview"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Interactive indicators on hover */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="px-4 py-2 rounded-full bg-primary/90 text-white text-sm font-medium backdrop-blur-sm flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                  Live Dashboard Preview
                </div>
              </div>
            </div>
            
            {/* Floating Status Cards */}
            <div className="absolute -left-4 top-1/4 bg-card rounded-xl p-4 shadow-lg border border-border hidden lg:block">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">Live Tracking</p>
                  <p className="text-xs text-muted-foreground">24 ambulances active</p>
                </div>
              </div>
            </div>
            
            <div className="absolute -right-4 bottom-1/4 bg-card rounded-xl p-4 shadow-lg border border-border hidden lg:block">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-red-600/20 flex items-center justify-center relative">
                  <Radio className="w-5 h-5 text-red-600" />
                  <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-600 rounded-full" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">New Request</p>
                  <p className="text-xs text-muted-foreground">Auto-dispatching...</p>
                </div>
              </div>
            </div>
            
            {/* Additional floating card */}
            <div className="absolute left-1/4 -bottom-4 bg-card rounded-xl p-4 shadow-lg border border-border hidden lg:block">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">+35% Revenue</p>
                  <p className="text-xs text-muted-foreground">This month</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
