"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  Smile,
  Ambulance,
  ShieldCheck,
  Stethoscope,
  Activity,
  Baby,
  Check
} from "lucide-react";

const services = [
  {
    icon: Smile, // Lucide icon component
    title: "Cosmetic Dentistry",
    description: "Transform your smile with veneers, whitening, and smile makeovers.",
    features: ["Teeth Whitening", "Veneers", "Smile Design"],
  },
  {
    icon: Ambulance, // Placeholder for Dental Implant (closest generic match or use custom SVG)
    title: "Dental Implants",
    description: "Permanent solution for missing teeth with natural-looking results.",
    features: ["Single Implants", "Full Arch", "Bone Grafting"],
  },
  {
    icon: ShieldCheck,
    title: "Preventive Care",
    description: "Regular checkups and cleanings to maintain optimal oral health.",
    features: ["Regular Checkups", "Deep Cleaning", "Fluoride Treatment"],
  },
  {
    icon: Stethoscope, // Represents Ortho/Correction
    title: "Orthodontics",
    description: "Straighten your teeth with braces or clear aligners.",
    features: ["Traditional Braces", "Clear Aligners", "Retainers"],
  },
  {
    icon: Activity, // Represents Root Canal/Treatment
    title: "Root Canal",
    description: "Pain-free root canal treatment to save your natural teeth.",
    features: ["Pain-Free Treatment", "Modern Technology", "Quick Recovery"],
  },
  {
    icon: Baby,
    title: "Pediatric Dentistry",
    description: "Gentle dental care for children in a friendly environment.",
    features: ["Child-Friendly", "Preventive Care", "Education"],
  },
];

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section
      id="services"
      ref={ref}
      className="relative py-24 bg-white overflow-hidden"
    >
      {/* --- Top Wave Decoration (SVG) --- */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0] rotate-180 z-10">
        <svg
          className="relative block w-[calc(100%+1.3px)] h-[100px]"
          data-name="Layer 1"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
            className="fill-gray-50" // Matches previous hero bottom color
          ></path>
        </svg>
      </div>

      {/* --- Eclipse Decoration --- */}
      <div className="absolute bottom-20 left-[-5%] w-[350px] h-[350px] rounded-full bg-gradient-to-br from-accent-gold/10 to-transparent blur-[60px] pointer-events-none animate-[float_14s_ease-in-out_infinite]" />

      <div className="container mx-auto px-4 relative z-10">
        
        {/* --- Section Header --- */}
        <div className="text-center mb-16">
          <span className="inline-block px-5 py-2 bg-gradient-to-r from-accent-gold/10 to-accent-gold-dark/10 rounded-full border border-accent-gold/20 text-sm font-semibold text-accent-gold-dark mb-4">
            Our Services
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-text-dark mb-4">
            Comprehensive Dental Solutions
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            From routine checkups to advanced cosmetic procedures
          </p>
        </div>

        {/* --- Services Grid --- */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border-l-4 border-accent-gold hover:border-l-8 group relative overflow-hidden"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              {/* Background Gradient Hover Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-blue/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Content */}
              <div className="relative z-10">
                {/* Icon */}
                <div className="w-[70px] h-[70px] bg-gradient-to-br from-primary-blue/10 to-primary-blue/20 rounded-2xl flex items-center justify-center text-secondary-blue mb-6 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="w-8 h-8" />
                </div>

                {/* Title */}
                <h3 className="font-heading text-2xl font-bold text-text-dark mb-3 group-hover:text-primary-blue transition-colors">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-gray-500 mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Features List */}
                <ul className="space-y-3">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-gray-600 text-sm">
                      <Check className="w-4 h-4 text-accent-gold shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* --- Bottom Wave Decoration --- */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] z-10">
        <svg
          className="relative block w-[calc(100%+1.3px)] h-[100px]"
          data-name="Layer 1"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V120H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z"
            className="fill-sky-50" // Light blue tint for next section transition
          ></path>
        </svg>
      </div>
    </section>
  );
}
