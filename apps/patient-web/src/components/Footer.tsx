import { Heart } from "lucide-react";

const footerLinks = {
  services: [
    { label: "Emergency", href: "#emergency" },
    { label: "AI Triage", href: "#ai-triage" },
    { label: "Teleconsultation", href: "#consult" },
    { label: "Appointments", href: "#appointments" },
    { label: "Homecare", href: "#homecare" },
    { label: "Pharmacy", href: "#pharmacy" },
    { label: "MRU", href: "#mru" },
    { label: "Lab Tests", href: "#lab-tests" },
  ],
  company: [
    { label: "About Us", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Press", href: "#" },
    { label: "Partners", href: "#" },
  ],
  support: [
    { label: "Help Center", href: "#" },
    { label: "Contact Us", href: "#" },
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">S</span>
              </div>
              <div>
                <h3 className="font-heading font-bold text-lg">SevaLink</h3>
                <p className="text-xs text-background/60">Patient Care Platform</p>
              </div>
            </div>
            <p className="text-sm text-background/70 mb-4">
              AI-guided healthcare decisions for patients and families. From emergency to recovery — we&apos;re with you every step.
            </p>
            <div className="flex items-center gap-2 text-sm text-background/70">
              <Heart className="w-4 h-4 text-emergency" />
              <span>Saving lives, 24/7</span>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-background/70 hover:text-background transition-smooth">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-heading font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-background/70 hover:text-background transition-smooth">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-heading font-semibold mb-4">Support</h4>
            <ul className="space-y-2">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-background/70 hover:text-background transition-smooth">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-background/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-background/60">
            © {new Date().getFullYear()} SevaLink. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-sm text-background/60 hover:text-background transition-smooth">
              Privacy
            </a>
            <a href="#" className="text-sm text-background/60 hover:text-background transition-smooth">
              Terms
            </a>
            <a href="#" className="text-sm text-background/60 hover:text-background transition-smooth">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
