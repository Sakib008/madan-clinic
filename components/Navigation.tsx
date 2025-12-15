"use client";

import { useState, useEffect } from "react";
import { Menu, X, Phone, Calendar, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeHover, setActiveHover] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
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

  const navLinks = [
    { id: "home", label: "Home" },
    { id: "services", label: "Treatments" },
    { id: "about", label: "About Us" },
    { id: "testimonials", label: "Reviews" },
  ];

  return (
    <>
      {/* --- Main Navigation Bar --- */}
      <header
        className={cn(
          "fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ease-out",
          isScrolled ? "w-[90%] max-w-[1000px]" : "w-[95%] max-w-[1200px]"
        )}
      >
        <div
          className={cn(
            "relative flex items-center justify-between px-6 py-3 rounded-full border transition-all duration-300",
            // Glass Effect with a subtle warm tint (pinkish-white)
            "bg-white/80 backdrop-blur-xl shadow-lg shadow-yellow-500/10 border-white/60",
            isScrolled && "bg-white/95 shadow-xl py-2.5"
          )}
        >
          {/* Logo with Brand Colors */}
          <button
            onClick={() => scrollToSection("home")}
            className="flex items-center gap-3 group shrink-0"
          >
            <div className="relative rounded-xl flex items-center justify-center text-white shadow-sky-200 shadow-md transition-transform group-hover:scale-105 border border-white/50">
              <Image src="/logo1.png" alt="Logo" width={40} height={40} />
            </div>
            <span className="font-heading font-bold text-lg text-gray-800 tracking-tight hidden sm:block">
              Madan<span className="text-sky-500">Dental</span>
            </span>
          </button>

          {/* Desktop Menu - Warm/Pinkish Hover Effect */}
          <nav className="hidden lg:flex items-center gap-1 bg-rose-50/50 p-1 rounded-full border border-rose-100/50">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                onMouseEnter={() => setActiveHover(link.id)}
                onMouseLeave={() => setActiveHover(null)}
                className="relative px-5 py-2 text-sm font-medium text-gray-600 transition-colors hover:text-yellow-600"
              >
                {activeHover === link.id && (
                  <motion.div
                    layoutId="nav-hover"
                    // Golden/Yellow tint for hover background
                    className="absolute inset-0 bg-white rounded-full shadow-sm border border-yellow-100"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </button>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <a
              href="tel:+1234567890"
              className="hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-sky-50 text-sky-500 hover:bg-sky-100 transition-colors border border-sky-100"
            >
              <Phone className="w-4 h-4" />
            </a>

            {/* CTA Button - Golden Yellow Gradient */}
            <button
              onClick={() => scrollToSection("contact")}
              className="hidden sm:flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-yellow-500 text-white px-6 py-2.5 rounded-full text-sm font-bold hover:shadow-lg hover:shadow-yellow-400/30 transition-all hover:scale-105 active:scale-95"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Now</span>
            </button>

            {/* Mobile Toggle */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 text-gray-600 hover:bg-rose-50 rounded-full"
            >
              <Menu className="w-6 h-6 text-yellow-500" />
            </button>
          </div>
        </div>
      </header>

      {/* --- Mobile Overlay Menu (Warm Theme) --- */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-white/95 backdrop-blur-xl flex flex-col"
          >
            {/* Mobile Header */}
            <div className="flex items-center justify-between p-6 border-b border-rose-100">
              <span className="text-xl font-bold text-gray-800">Menu</span>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 bg-rose-50 rounded-full hover:bg-rose-100 transition-colors"
              >
                <X className="w-6 h-6 text-rose-400" />
              </button>
            </div>

            {/* Mobile Links List */}
            <div className="flex-1 flex flex-col justify-center px-8 gap-6 bg-gradient-to-b from-white to-rose-50/30">
              {navLinks.map((link, index) => (
                <motion.button
                  key={link.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => scrollToSection(link.id)}
                  className="flex items-center justify-between text-3xl font-bold text-gray-800 hover:text-yellow-500 transition-colors group"
                >
                  {link.label}
                  <ArrowRight className="w-6 h-6 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-yellow-500" />
                </motion.button>
              ))}
            </div>

            {/* Mobile Footer Actions */}
            <div className="p-8 bg-white border-t border-rose-100">
              <button
                onClick={() => scrollToSection("contact")}
                className="w-full bg-gradient-to-r from-sky-400 to-sky-500 text-white py-4 rounded-xl text-lg font-bold shadow-lg shadow-sky-400/30 mb-4"
              >
                Book Appointment
              </button>
              <p className="text-center text-rose-300 text-sm font-medium">
                Advanced Dental Care Center
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
