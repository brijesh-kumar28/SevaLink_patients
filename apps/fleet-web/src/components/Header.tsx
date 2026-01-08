"use client";

import { 
  Truck, 
  MapPin, 
  Users, 
  Radio, 
  Receipt, 
  BarChart3, 
  Bell, 
  HelpCircle, 
  User,
  Menu,
  X
} from "lucide-react";
import { Button } from '@sevalink/ui';
import { useState } from "react";
import Image from "next/image";

const navItems = [
  { icon: Truck, label: "Live Bookings", href: "#" },
  { icon: MapPin, label: "Vehicle Tracking", href: "#" },
  { icon: Users, label: "Drivers", href: "#" },
  { icon: Radio, label: "Dispatch Center", href: "#" },
  { icon: Receipt, label: "Trips & Billing", href: "#" },
  { icon: BarChart3, label: "Fleet Analytics", href: "#" },
];

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-md border-b border-border shadow-sm">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 relative">
              <Image 
                src="/assets/brand/logo.png" 
                alt="SevaLink Logo" 
                fill
                className="object-contain"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold text-foreground tracking-tight">SevaLink Fleet Cloud</span>
              <span className="text-xs text-muted-foreground hidden sm:block">Ambulance Fleet Partners</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors"
              >
                <item.icon className="w-4 h-4" />
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 lg:gap-4">
            <button className="hidden md:flex items-center justify-center w-10 h-10 rounded-lg hover:bg-accent text-muted-foreground hover:text-foreground transition-colors">
              <Bell className="w-5 h-5" />
            </button>
            <button className="hidden md:flex items-center justify-center w-10 h-10 rounded-lg hover:bg-accent text-muted-foreground hover:text-foreground transition-colors">
              <HelpCircle className="w-5 h-5" />
            </button>
            <button className="hidden lg:flex items-center gap-2 px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors">
              <User className="w-4 h-4" />
              <span>Fleet Admin Login</span>
            </button>
            <Button variant="default" size="default" className="hidden sm:flex">
              Request Demo
            </Button>
            
            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden flex items-center justify-center w-10 h-10 rounded-lg hover:bg-accent text-muted-foreground hover:text-foreground transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="xl:hidden py-4 border-t border-border animate-fade-in">
            <nav className="flex flex-col gap-1">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors"
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </a>
              ))}
              <div className="flex items-center gap-2 px-4 py-3 mt-2 border-t border-border">
                <Button variant="default" size="default" className="flex-1">
                  Request Demo
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
