"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils"; // Make sure you have clsx/tailwind-merge installed

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Optional: Update active section logic here
      const sections = ["home", "about", "services", "testimonials", "contact"];
      const scrollPosition = window.scrollY + 150;
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const navHeight = 100;
      window.scrollTo({
        top: element.offsetTop - navHeight,
        behavior: "smooth",
      });
      setMobileMenuOpen(false);
    }
  };

  return (
    <>
      {/* Navbar Container */}
      <header
        className={cn(
          // Base Layout & Position
          "fixed left-1/2 -translate-x-1/2 z-50 transition-all duration-400 ease-in-out",
          // Width & Shape
          "w-[calc(100%-40px)] max-w-[1200px] rounded-full border",
          // Glassmorphism (Replaces your .navbar CSS)
          "bg-white/95 backdrop-blur-xl border-white/80 shadow-lg",
          
          // Scroll State Variants
          isScrolled 
            ? "top-3 py-3 px-8 shadow-xl bg-white/98" 
            : "top-5 py-4 px-10"
        )}
      >
        <nav className="flex items-center justify-between">
          
          {/* --- Logo Section --- */}
          <div className="shrink-0 z-50">
            <button
              onClick={() => scrollToSection("home")}
              className="flex items-center gap-3 group"
            >
              {/* Logo Icon */}
              <div className="relative w-12 h-12 rounded-xl flex items-center justify-center text-white text-xl transition-transform duration-300 group-hover:scale-105 bg-gradient-to-r from-primary-blue to-primary-blue-dark shadow-md">
                <i className="fas fa-tooth"></i>
                
                {/* The "1" Badge with Animation */}
                <span className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shadow-md text-white bg-gradient-to-r from-accent-gold to-accent-gold-dark animate-[slideUp_0.6s_ease-out_0.3s_both]">
                  1
                </span>
              </div>
              
              {/* Logo Text */}
              <span className="text-xl font-bold text-text-dark font-heading hidden sm:block">
                Madan Dental
              </span>
            </button>
          </div>

          {/* --- Desktop Navigation --- */}
          <div className="hidden lg:flex items-center gap-8">
            
            {/* Call Us Link */}
            <a
              href="tel:+1234567890"
              className="flex items-center gap-2 text-sm font-semibold text-gray-700 hover:text-primary-blue transition-colors group"
            >
              <span className="bg-primary-blue/10 p-2 rounded-full group-hover:bg-primary-blue/20 transition-colors">
                <Phone className="w-4 h-4 text-primary-blue" />
              </span>
              <span>Call Us</span>
            </a>

            {/* Menu Items */}
            <ul className="flex items-center gap-8 text-sm font-medium text-gray-700">
              <li>
                <button
                  onClick={() => scrollToSection("home")}
                  className={cn(
                    "relative py-2 hover:text-primary-blue transition-colors",
                    // Underline animation logic
                    "after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-gradient-to-r after:from-accent-gold after:to-accent-gold-dark after:transition-all after:duration-300",
                    activeSection === "home" ? "text-primary-blue after:w-full" : "after:w-0 hover:after:w-full"
                  )}
                >
                  Home
                </button>
              </li>

              {/* Dropdown: Services */}
              <li className="relative group">
                <button className="flex items-center gap-1 py-2 hover:text-primary-blue transition-colors">
                  Services <ChevronDown className="w-3 h-3 transition-transform group-hover:rotate-180" />
                </button>
                
                {/* Dropdown Panel */}
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-56 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0">
                  <div className="bg-white border border-gray-100 shadow-xl rounded-2xl overflow-hidden p-1">
                    <button onClick={() => scrollToSection("services")} className="block w-full text-left px-4 py-2.5 text-sm hover:bg-primary-blue/5 hover:text-primary-blue rounded-xl transition-colors">
                      Cosmetic Dentistry
                    </button>
                    <button onClick={() => scrollToSection("services")} className="block w-full text-left px-4 py-2.5 text-sm hover:bg-primary-blue/5 hover:text-primary-blue rounded-xl transition-colors">
                      Dental Implants
                    </button>
                    <button onClick={() => scrollToSection("services")} className="block w-full text-left px-4 py-2.5 text-sm hover:bg-primary-blue/5 hover:text-primary-blue rounded-xl transition-colors">
                      Preventive Care
                    </button>
                  </div>
                </div>
              </li>

              <li>
                <button
                  onClick={() => scrollToSection("about")}
                  className={cn(
                    "relative py-2 hover:text-primary-blue transition-colors",
                    "after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-gradient-to-r after:from-accent-gold after:to-accent-gold-dark after:transition-all after:duration-300",
                    activeSection === "about" ? "text-primary-blue after:w-full" : "after:w-0 hover:after:w-full"
                  )}
                >
                  About
                </button>
              </li>

              <li>
                <button
                  onClick={() => scrollToSection("contact")}
                   className={cn(
                    "relative py-2 hover:text-primary-blue transition-colors",
                    "after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-gradient-to-r after:from-accent-gold after:to-accent-gold-dark after:transition-all after:duration-300",
                    activeSection === "contact" ? "text-primary-blue after:w-full" : "after:w-0 hover:after:w-full"
                  )}
                >
                  Contact
                </button>
              </li>
            </ul>

            {/* CTA Button */}
            <button
              onClick={() => scrollToSection("contact")}
              className="bg-gradient-to-r from-accent-gold to-accent-gold-dark text-white px-6 py-2.5 rounded-full text-sm font-bold shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300"
            >
              Schedule Now
            </button>
          </div>

          {/* --- Mobile Toggle --- */}
          <button
            className="lg:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open Menu"
          >
            <Menu className="w-6 h-6 text-primary-blue" />
          </button>
        </nav>
      </header>

      {/* --- Mobile Offcanvas Menu --- */}
      {/* Backdrop */}
      <div
        className={cn(
          "fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm lg:hidden transition-all duration-300",
          mobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        )}
        onClick={() => setMobileMenuOpen(false)}
      />

      {/* Drawer */}
      <div
        className={cn(
          "fixed top-0 right-0 z-[61] h-full w-[300px] bg-white shadow-2xl transition-transform duration-300 ease-out flex flex-col",
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        {/* Mobile Header */}
        <div className="p-5 border-b flex justify-between items-center bg-gradient-to-r from-primary-blue to-primary-blue-dark text-white">
          <span className="font-bold text-lg font-heading">Menu</span>
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="p-2 hover:bg-white/20 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mobile Links */}
        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
          <button onClick={() => scrollToSection("home")} className="text-left text-lg font-medium text-gray-800 hover:text-primary-blue">Home</button>
          
          <div className="pl-4 border-l-2 border-gray-100 flex flex-col gap-3">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Services</span>
            <button onClick={() => scrollToSection("services")} className="text-left text-gray-600 hover:text-primary-blue">Cosmetic Dentistry</button>
            <button onClick={() => scrollToSection("services")} className="text-left text-gray-600 hover:text-primary-blue">Dental Implants</button>
          </div>

          <button onClick={() => scrollToSection("about")} className="text-left text-lg font-medium text-gray-800 hover:text-primary-blue">About</button>
          <button onClick={() => scrollToSection("contact")} className="text-left text-lg font-medium text-gray-800 hover:text-primary-blue">Contact</button>

          <div className="mt-auto pt-6 border-t border-gray-100">
            <a href="tel:+1234567890" className="flex items-center gap-3 text-primary-blue font-bold text-lg justify-center">
              <Phone className="w-5 h-5" />
              (123) 456-7890
            </a>
          </div>
        </div>

        {/* Mobile CTA */}
        <div className="p-6 border-t">
          <button
            onClick={() => scrollToSection("contact")}
            className="block w-full text-center bg-gradient-to-r from-accent-gold to-accent-gold-dark text-white font-bold py-3.5 rounded-full shadow-lg hover:shadow-xl transition-all active:scale-95"
          >
            Schedule Appointment
          </button>
        </div>
      </div>
    </>
  );
}
