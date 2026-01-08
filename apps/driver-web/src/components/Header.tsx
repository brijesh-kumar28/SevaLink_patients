
import { useState } from "react";
import { Button } from '@sevalink/ui';
import {
  AlertTriangle,
  Navigation,
  FileText,
  DollarSign,
  Star,
  Bell,
  HelpCircle,
  User,
  Menu,
  X,
} from "lucide-react";

const navItems = [
  { icon: AlertTriangle, label: "Requests" },
  { icon: Navigation, label: "Navigation" },
  { icon: FileText, label: "Trips" },
  { icon: DollarSign, label: "Earnings" },
  { icon: Star, label: "Ratings" },
];

export function Header() {
  const [isOnline, setIsOnline] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur-md border-b border-border/50 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Left: Logo */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">S</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-lg leading-tight text-foreground">SevaLink</span>
                <span className="text-[10px] font-medium text-primary leading-tight">Driver Partner</span>
              </div>
            </div>
          </div>

          {/* Center: Navigation (Desktop) */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Button key={item.label} variant="ghost" size="sm" className="gap-2">
                <item.icon className="w-4 h-4" />
                <span>{item.label}</span>
              </Button>
            ))}
          </nav>

          {/* Right: Actions */}
          <div className="flex items-center gap-2">
            {/* Notification & Support - Desktop */}
            <div className="hidden md:flex items-center gap-1">
              <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                <Bell className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                <HelpCircle className="w-5 h-5" />
              </Button>
            </div>

            {/* Online Toggle */}
            <Button
              variant={isOnline ? "default" : "outline"}
              size="sm"
              onClick={() => setIsOnline(!isOnline)}
              className="gap-2 min-w-[100px]"
            >
              <span className={`w-2 h-2 rounded-full ${isOnline ? "bg-accent-foreground animate-pulse" : "bg-muted-foreground"}`} />
              {isOnline ? "Online" : "Offline"}
            </Button>

            {/* Profile */}
            <Button variant="ghost" size="icon" className="hidden md:flex text-muted-foreground hover:text-foreground">
              <User className="w-5 h-5" />
            </Button>

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-border/50 animate-fade-in">
            <nav className="flex flex-col gap-1">
              {navItems.map((item) => (
                <Button key={item.label} variant="ghost" className="justify-start gap-3 h-12">
                  <item.icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </Button>
              ))}
              <div className="flex gap-2 mt-2 pt-2 border-t border-border/50">
                <Button variant="ghost" className="flex-1 gap-2">
                  <Bell className="w-5 h-5" />
                  Notifications
                </Button>
                <Button variant="ghost" className="flex-1 gap-2">
                  <HelpCircle className="w-5 h-5" />
                  Support
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
