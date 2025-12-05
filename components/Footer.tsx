"use client";

import Link from "next/link";
import { 
  Facebook, 
  Instagram, 
  Twitter, 
  Linkedin, 
  Phone 
} from "lucide-react";

export default function Footer() {
  return (
    <>
      <footer className="bg-text-dark text-white py-16 border-t border-white/5">
        <div className="container mx-auto px-4">
          
          {/* --- Top Footer Grid --- */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            
            {/* 1. Brand Section */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                {/* Logo Icon */}
                <div className="relative w-12 h-12 bg-gradient-to-br from-primary-blue to-primary-blue-dark rounded-xl flex items-center justify-center text-white shadow-lg">
                  {/* Tooth/Logo Icon placeholder */}
                  <div className="text-xl font-bold">M</div> 
                  
                  {/* Badge */}
                  <span className="absolute -bottom-1 -right-1 bg-gradient-to-br from-accent-gold to-accent-gold-dark text-white w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold shadow-sm">
                    1
                  </span>
                </div>
                
                <span className="font-heading text-2xl font-bold">
                  Madan Dental
                </span>
              </div>
              
              <p className="text-gray-400 mb-6 leading-relaxed text-sm">
                Your #1 choice for premium dental care with modern technology
                and comfortable ambience.
              </p>
              
              {/* Social Links */}
              <div className="flex gap-3">
                {[
                  { icon: Facebook, label: "Facebook" },
                  { icon: Instagram, label: "Instagram" },
                  { icon: Twitter, label: "Twitter" },
                  { icon: Linkedin, label: "LinkedIn" },
                ].map((social, idx) => (
                  <a
                    key={idx}
                    href="#"
                    className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center hover:bg-primary-blue hover:-translate-y-1 transition-all duration-300 text-gray-300 hover:text-white"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            {/* 2. Quick Links */}
            <div>
              <h4 className="font-heading font-bold text-lg mb-6 text-accent-gold">
                Quick Links
              </h4>
              <ul className="space-y-3 text-sm">
                {[
                  { name: "Home", href: "#home" },
                  { name: "About Us", href: "#about" },
                  { name: "Services", href: "#services" },
                  { name: "Reviews", href: "#testimonials" },
                ].map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-gray-400 hover:text-accent-gold hover:pl-1 transition-all duration-300"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* 3. Services */}
            <div>
              <h4 className="font-heading font-bold text-lg mb-6 text-accent-gold">
                Services
              </h4>
              <ul className="space-y-3 text-sm">
                {[
                  "Cosmetic Dentistry",
                  "Dental Implants",
                  "Orthodontics",
                  "Preventive Care",
                ].map((service) => (
                  <li key={service}>
                    <Link
                      href="#services"
                      className="text-gray-400 hover:text-accent-gold hover:pl-1 transition-all duration-300"
                    >
                      {service}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* 4. Office Hours */}
            <div>
              <h4 className="font-heading font-bold text-lg mb-6 text-accent-gold">
                Office Hours
              </h4>
              <ul className="space-y-3 text-sm">
                <li className="flex justify-between items-center text-gray-400 border-b border-white/5 pb-2">
                  <span className="text-white font-medium">Mon - Fri</span>
                  <span>9:00 AM - 6:00 PM</span>
                </li>
                <li className="flex justify-between items-center text-gray-400 border-b border-white/5 pb-2">
                  <span className="text-white font-medium">Saturday</span>
                  <span>10:00 AM - 4:00 PM</span>
                </li>
                <li className="flex justify-between items-center text-gray-400">
                  <span className="text-white font-medium">Sunday</span>
                  <span className="text-red-400">Closed</span>
                </li>
              </ul>
            </div>
          </div>

          {/* --- Footer Bottom --- */}
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm text-center md:text-left">
              &copy; {new Date().getFullYear()} Madan Dental. All rights reserved.
            </p>
            
            <div className="flex items-center gap-6 text-sm">
              <Link
                href="#"
                className="text-gray-500 hover:text-accent-gold transition-colors"
              >
                Privacy Policy
              </Link>
              <span className="text-white/10">|</span>
              <Link
                href="#"
                className="text-gray-500 hover:text-accent-gold transition-colors"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* --- Sticky Mobile Call Button --- */}
      <a
        href="tel:+1234567890"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-6 py-4 bg-gradient-to-r from-primary-blue to-primary-blue-dark text-white rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-transform duration-300 md:hidden border-2 border-white/20"
        aria-label="Call Now"
      >
        <Phone className="w-5 h-5 animate-pulse" />
        <span className="font-bold">Call Now</span>
      </a>
    </>
  );
}
