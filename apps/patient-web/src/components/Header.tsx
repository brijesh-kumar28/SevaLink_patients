'use client';

import { useState } from "react";
import {
  AlertTriangle,
  Brain,
  Stethoscope,
  CalendarCheck,
  Home,
  Pill,
  Truck,
  FlaskConical,
  Bell,
  Search,
  Users,
  User,
  Menu,
  X,
} from "lucide-react";
import { Button } from '@sevalink/ui';

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  TooltipProvider,
} from "@/components/ui/tooltip";
import { Badge } from "@/components/ui/badge";

const navItems = [
  { icon: AlertTriangle, label: "Emergency", href: "#emergency", emergency: true },
  { icon: Brain, label: "AI Triage", href: "#ai-triage" },
  { icon: Stethoscope, label: "Consult", href: "#consult" },
  { icon: CalendarCheck, label: "Appointments", href: "#appointments" },
  { icon: Home, label: "Homecare", href: "#homecare" },
  { icon: Pill, label: "Pharmacy", href: "#pharmacy" },
  { icon: Truck, label: "MRU", href: "#mru" },
  { icon: FlaskConical, label: "Lab Tests", href: "#lab-tests" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifications] = useState(3);

  return (
    <TooltipProvider>
    <header className="sticky top-0 z-50 glass border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">S</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="font-heading font-bold text-lg text-foreground">SevaLink</h1>
              <p className="text-xs text-muted-foreground -mt-0.5">Patient Care Platform</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Tooltip key={item.label}>
                <TooltipTrigger asChild>
                  <a
                    href={item.href}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-smooth hover:bg-muted group ${
                      item.emergency ? "animate-pulse-emergency" : ""
                    }`}
                  >
                    <item.icon
                      className={`w-4 h-4 transition-smooth ${
                        item.emergency
                          ? "text-emergency group-hover:text-emergency"
                          : "text-muted-foreground group-hover:text-primary"
                      }`}
                    />
                    <span
                      className={`text-sm font-medium transition-smooth ${
                        item.emergency
                          ? "text-emergency"
                          : "text-foreground group-hover:text-primary"
                      }`}
                    >
                      {item.label}
                    </span>
                  </a>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{item.emergency ? "Get emergency help now" : `Access ${item.label}`}</p>
                </TooltipContent>
              </Tooltip>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {/* Notifications */}
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" className="relative">
                  <Bell className="w-5 h-5 text-muted-foreground" />
                  {notifications > 0 && (
                    <Badge className="absolute -top-1 -right-1 w-5 h-5 p-0 flex items-center justify-center bg-emergency text-emergency-foreground text-xs">
                      {notifications}
                    </Badge>
                  )}
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>{notifications} new notifications</p>
              </TooltipContent>
            </Tooltip>

            {/* Search */}
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" className="hidden sm:flex">
                  <Search className="w-5 h-5 text-muted-foreground" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Smart Search</p>
              </TooltipContent>
            </Tooltip>

            {/* Family Switcher */}
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" className="hidden sm:flex">
                  <Users className="w-5 h-5 text-muted-foreground" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Switch Family Member</p>
              </TooltipContent>
            </Tooltip>

            {/* Account */}
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon">
                  <User className="w-5 h-5 text-muted-foreground" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Your Account</p>
              </TooltipContent>
            </Tooltip>

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="lg:hidden py-4 border-t border-border animate-slide-in-up">
            <div className="grid grid-cols-2 gap-2">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className={`flex items-center gap-2 px-4 py-3 rounded-lg transition-smooth ${
                    item.emergency
                      ? "bg-emergency/10 text-emergency animate-pulse-emergency"
                      : "hover:bg-muted"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="text-sm font-medium">{item.label}</span>
                </a>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
    </TooltipProvider>
  );
}
