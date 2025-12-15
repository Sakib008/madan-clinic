"use client";

import Link from "next/link";
import {
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Phone,
  Clock,
  MapPin,
  Mail,
} from "lucide-react";
import Image from "next/image";

export default function Footer() {
  return (
    <>
      <footer className="bg-slate-900 text-white py-20 border-t border-slate-800">
        <div className="container mx-auto px-4">
          {/* --- Top Footer Grid --- */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            {/* 1. Brand Section */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                {/* Logo Icon */}
                <div className="relative w-12 h-12 bg-white rounded-xl flex items-center justify-center text-slate-900 shadow-lg shadow-sky-500/20">
                  <Image src="/logo1.png" alt="Logo" width={40} height={40} />
                </div>

                <span className="font-heading text-2xl font-bold tracking-tight">
                  Madan<span className="text-sky-500">Dental</span>
                </span>
              </div>

              <p className="text-slate-400 mb-8 leading-relaxed text-sm">
                Experience world-class dental care where advanced technology
                meets luxury comfort. Your smile deserves the best.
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
                    className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-yellow-500 hover:-translate-y-1 transition-all duration-300 text-slate-400 hover:text-white border border-slate-700 hover:border-yellow-500"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            {/* 2. Quick Links */}
            <div>
              <h4 className="font-heading font-bold text-lg mb-6 text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-sky-500"></span>
                Quick Links
              </h4>
              <ul className="space-y-3 text-sm">
                {[
                  { name: "Home", href: "#home" },
                  { name: "About Us", href: "#about" },
                  { name: "Our Services", href: "#services" },
                  { name: "Patient Reviews", href: "#testimonials" },
                  { name: "Contact Us", href: "#contact" },
                ].map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-slate-400 hover:text-yellow-400 hover:pl-2 transition-all duration-300 block"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* 3. Contact Info */}
            <div>
              <h4 className="font-heading font-bold text-lg mb-6 text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-yellow-500"></span>
                Contact
              </h4>
              <ul className="space-y-4 text-sm">
                <li className="flex gap-3 text-slate-400">
                  <MapPin className="w-5 h-5 text-sky-500 shrink-0" />
                  <span>
                    K-35-B, Feroze Gandhi Rd,
                    <br />
                    Lajpat Nagar II,
                    <br />
                    New Delhi - 110024
                  </span>
                </li>
                <li className="flex gap-3 text-slate-400">
                  <Phone className="w-5 h-5 text-sky-500 shrink-0" />
                  <a
                    href="tel:+1234567890"
                    className="hover:text-white transition-colors"
                  >
                    +91 981-833-1692
                  </a>
                </li>
                <li className="flex gap-3 text-slate-400">
                  <Mail className="w-5 h-5 text-sky-500 shrink-0" />
                  <a
                    href="mailto:info@madandental.com"
                    className="hover:text-white transition-colors"
                  >
                    dramitgup1974@gmail.com
                  </a>
                </li>
              </ul>
            </div>

            {/* 4. Office Hours */}
            <div>
              <h4 className="font-heading font-bold text-lg mb-6 text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-rose-400"></span>
                Opening Hours
              </h4>
              <ul className="space-y-3 text-sm">
                <li className="flex justify-between items-center text-slate-400 border-b border-slate-800 pb-2">
                  <span className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-slate-600" /> Mon - Fri
                  </span>
                  <span className="text-white font-medium">9:00 - 6:00</span>
                </li>
                <li className="flex justify-between items-center text-slate-400 border-b border-slate-800 pb-2">
                  <span className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-slate-600" /> Saturday
                  </span>
                  <span className="text-white font-medium">10:00 - 4:00</span>
                </li>
                <li className="flex justify-between items-center text-slate-400">
                  <span className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-slate-600" /> Sunday
                  </span>
                  <span className="text-rose-400 font-medium bg-rose-400/10 px-2 py-0.5 rounded text-xs">
                    Closed
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* --- Footer Bottom --- */}
          <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-sm text-center md:text-left">
              &copy; {new Date().getFullYear()} Madan Dental. Designed with ❤️
              by <span className="text-white">Skylence Designs</span>.
            </p>

            <div className="flex items-center gap-6 text-sm">
              <Link
                href="#"
                className="text-slate-500 hover:text-white transition-colors"
              >
                Privacy Policy
              </Link>
              <span className="text-slate-800">|</span>
              <Link
                href="#"
                className="text-slate-500 hover:text-white transition-colors"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* --- Sticky Mobile Call Button (Golden Luxury) --- */}
      <a
        href="tel:+1234567890"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-6 py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-transform duration-300 md:hidden border-2 border-white/20 ring-4 ring-yellow-500/20"
        aria-label="Call Now"
      >
        <Phone className="w-5 h-5 animate-pulse" />
        <span className="font-bold tracking-wide">BOOK NOW</span>
      </a>
    </>
  );
}
