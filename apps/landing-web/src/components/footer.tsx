'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Facebook, Twitter, Instagram, Linkedin, ArrowRight, Send, Heart } from 'lucide-react';
import { Button, Input } from '@sevalink/ui';


const footerLinks = {
  Services: [
    { name: 'Emergency Ambulance', href: '/services/emergency-ambulance' },
    { name: 'AI Triage System', href: '/services/ai-triage' },
    { name: 'Teleconsultation', href: '/services/teleconsultation' },
    { name: 'Doctor Appointments', href: '/services/appointments' },
    { name: 'Homecare Services', href: '/services/homecare' },
    { name: 'Pharmacy', href: '/services/pharmacy' },
    { name: 'MRU Response', href: '/services/mru' },
    { name: 'Lab Tests', href: '/services/lab-tests' },
  ],
  Company: [
    { name: 'About Us', href: '#about' },
    { name: 'Our Team', href: '#team' },
    { name: 'Careers', href: '#careers' },
    { name: 'Partner With Us', href: '#partners' },
    { name: 'Press & Media', href: '#press' },
  ],
  Support: [
    { name: 'Help Center', href: '#help' },
    { name: 'Contact Us', href: '#contact' },
    { name: 'FAQs', href: '#faq' },
    { name: 'Privacy Policy', href: '#privacy' },
    { name: 'Terms of Service', href: '#terms' },
  ],
};

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
];

export const Footer = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle subscription
    setEmail('');
  };

  return (
    <footer className="border-t bg-card border-border">
      {/* Newsletter Section */}
      <div className="border-b border-border">
        <div className="container px-4 py-12 mx-auto lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center justify-between gap-8 lg:flex-row"
          >
            <div className="text-center lg:text-left">
              <h3 className="mb-2 text-xl font-bold">Stay Updated with SevaLink</h3>
              <p className="text-muted-foreground">
                Get health tips, updates, and emergency preparedness guides.
              </p>
            </div>
            <form onSubmit={handleSubscribe} className="flex w-full max-w-md gap-3">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1"
              />
              <Button type="submit">
                Subscribe
                <Send className="w-4 h-4 ml-2" />
              </Button>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container px-4 py-12 mx-auto lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-5">
          {/* Brand */}
          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4 group">
              <div className="relative flex items-center justify-center w-10 h-10">
                <Image
                  src="/assets/brand/logo.png"
                  alt="SevaLink Logo"
                  width={40}
                  height={40}
                  className="object-contain"
                />
              </div>
              <span className="text-xl font-bold text-transparent bg-gradient-to-r from-primary to-secondary bg-clip-text">
                SevaLink
              </span>
            </Link>
            <p className="max-w-sm mb-6 text-muted-foreground">
              Your trusted healthcare partner for emergencies and everyday wellness. Connecting you
              with the care you need, when you need it.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <a
                href="tel:108"
                className="flex items-center gap-3 transition-colors text-muted-foreground hover:text-primary group"
              >
                <div className="flex items-center justify-center w-10 h-10 transition-colors rounded-lg bg-primary/10 group-hover:bg-primary/20">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="text-sm font-medium text-foreground">Emergency Helpline</div>
                  <div className="text-sm">108 (24/7)</div>
                </div>
              </a>
              <a
                href="mailto:help@sevalink.com"
                className="flex items-center gap-3 transition-colors text-muted-foreground hover:text-primary group"
              >
                <div className="flex items-center justify-center w-10 h-10 transition-colors rounded-lg bg-primary/10 group-hover:bg-primary/20">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="text-sm font-medium text-foreground">Email Support</div>
                  <div className="text-sm">help@sevalink.com</div>
                </div>
              </a>
              <div className="flex items-center gap-3 text-muted-foreground">
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="text-sm font-medium text-foreground">Headquarters</div>
                  <div className="text-sm">Bangalore, India</div>
                </div>
              </div>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="mb-4 font-semibold text-foreground">{title}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    {link.href.startsWith('/') ? (
                      <Link
                        href={link.href}
                        className="inline-flex items-center text-sm transition-colors text-muted-foreground hover:text-primary group"
                      >
                        {link.name}
                        <ArrowRight className="w-3 h-3 ml-1 transition-all -translate-x-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-0" />
                      </Link>
                    ) : (
                      <a
                        href={link.href}
                        className="inline-flex items-center text-sm transition-colors text-muted-foreground hover:text-primary group"
                      >
                        {link.name}
                        <ArrowRight className="w-3 h-3 ml-1 transition-all -translate-x-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-0" />
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border">
        <div className="container px-4 py-6 mx-auto lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-sm text-muted-foreground">© 2025 SevaLink. All rights reserved.</p>

            {/* Social Links */}
            <div className="flex items-center gap-2">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex items-center justify-center w-10 h-10 transition-colors rounded-lg bg-muted hover:bg-primary/10 text-muted-foreground hover:text-primary"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>

            <p className="flex items-center gap-1 text-sm text-muted-foreground">
              Made with <Heart className="w-4 h-4 text-destructive animate-pulse" /> for better
              healthcare
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

