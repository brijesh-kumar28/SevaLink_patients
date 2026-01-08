"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { Button } from '@sevalink/ui';
import {
  Building2,
  BedDouble,
  Users,
  BarChart3,
  FileText,
  Bell,
  HelpCircle,
  User,
  Menu,
  X,
} from "lucide-react";

const navItems = [
  { icon: Bell, label: "Emergency Desk", href: "#emergency" },
  { icon: Building2, label: "Patient Flow", href: "#patient-flow" },
  { icon: BedDouble, label: "Bed Management", href: "#beds" },
  { icon: Users, label: "Doctors & Staff", href: "#doctors" },
  { icon: BarChart3, label: "Analytics", href: "#analytics" },
  { icon: FileText, label: "Medical Records", href: "#records" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-card/95 backdrop-blur-md shadow-nav border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="seva-container">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a href="/" className="flex items-center gap-3">
            <div className="relative w-10 h-10">
              <Image
                src="/assets/brand/logo.png"
                alt="SevaLink Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
            <div className="hidden sm:block">
              <span className="font-bold text-lg text-foreground">SevaLink</span>
              <span className="font-medium text-lg text-muted-foreground"> Hospital</span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="flex items-center gap-1.5 px-3 py-2 text-sm text-foreground/70 hover:text-primary hover:bg-accent/50 rounded-lg transition-colors"
              >
                {item.icon ? <item.icon className="w-4 h-4" /> : <svg className="w-4 h-4" />}
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          {/* Right Side */}
          <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center gap-1">
              <Button variant="ghost" size="icon" className="text-foreground/70 hover:text-primary">
                {Bell ? <Bell className="w-5 h-5" /> : <svg className="w-5 h-5" />}
              </Button>
              <Button variant="ghost" size="icon" className="text-foreground/70 hover:text-primary">
                {HelpCircle ? <HelpCircle className="w-5 h-5" /> : <svg className="w-5 h-5" />}
              </Button>
              <Button variant="ghost" size="sm" className="text-foreground/70 hover:text-primary gap-1.5">
                {User ? <User className="w-4 h-4" /> : <svg className="w-4 h-4" />}
                <span className="hidden lg:inline">Admin Login</span>
              </Button>
            </div>
            
            <Button variant="default" size="default" className="hidden sm:flex">
              Request Demo
            </Button>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="xl:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (X ? <X className="w-6 h-6" /> : <svg className="w-6 h-6" />) : (Menu ? <Menu className="w-6 h-6" /> : <svg className="w-6 h-6" />)}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="xl:hidden py-4 border-t border-border animate-slide-up">
            <nav className="flex flex-col gap-1">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-center gap-2 px-4 py-3 text-foreground/80 hover:text-primary hover:bg-accent/50 rounded-lg transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.icon ? <item.icon className="w-5 h-5" /> : <svg className="w-5 h-5" />}
                  <span>{item.label}</span>
                </a>
              ))}
              <div className="flex items-center gap-2 mt-4 pt-4 border-t border-border px-4">
                <Button variant="ghost" size="sm" className="flex-1">
                  <User className="w-4 h-4 mr-2" />
                  Admin Login
                </Button>
                <Button variant="default" size="sm" className="flex-1">
                  Request Demo
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
