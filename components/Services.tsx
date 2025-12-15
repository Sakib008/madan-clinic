"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import {
  Smile,
  Ambulance,
  ShieldCheck,
  Stethoscope,
  Activity,
  Baby,
  Check,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    icon: Smile,
    title: "Cosmetic Dentistry",
    description:
      "Transform your smile with veneers, whitening, and smile makeovers.",
    features: ["Teeth Whitening", "Veneers", "Smile Design"],
    image: "https://images.pexels.com/photos/6627574/pexels-photo-6627574.jpeg",
  },
  {
    icon: Ambulance,
    title: "Dental Implants",
    description:
      "Permanent solution for missing teeth with natural-looking results.",
    features: ["Single Implants", "Full Arch", "Bone Grafting"],
    image: "https://images.pexels.com/photos/7788508/pexels-photo-7788508.jpeg",
  },
  {
    icon: ShieldCheck,
    title: "Preventive Care",
    description:
      "Regular checkups and cleanings to maintain optimal oral health.",
    features: ["Regular Checkups", "Deep Cleaning", "Fluoride Treatment"],
    image: "https://images.pexels.com/photos/4269683/pexels-photo-4269683.jpeg",
  },
  {
    icon: Stethoscope,
    title: "Orthodontics",
    description: "Straighten your teeth with braces or clear aligners.",
    features: ["Traditional Braces", "Clear Aligners", "Retainers"],
    image: "https://images.pexels.com/photos/6502029/pexels-photo-6502029.jpeg",
  },
  {
    icon: Activity,
    title: "Root Canal",
    description: "Pain-free root canal treatment to save your natural teeth.",
    features: ["Pain-Free Treatment", "Modern Technology", "Quick Recovery"],
    image: "https://images.pexels.com/photos/4971514/pexels-photo-4971514.jpeg",
  },
  {
    icon: Baby,
    title: "Pediatric Dentistry",
    description: "Gentle dental care for children in a friendly environment.",
    features: ["Child-Friendly", "Preventive Care", "Education"],
    image:
      "https://images.pexels.com/photos/12917374/pexels-photo-12917374.jpeg",
  },
];

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section id="services" ref={ref} className="relative py-32 overflow-hidden">
      {/* --- 1. Luxury Background Effect --- */}
      {/* Radial gradient: Bright center, warm pinkish edges */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,var(--tw-gradient-stops))] from-white via-rose-50/20 to-rose-50/40 -z-20" />

      {/* Subtle Pattern Overlay (Optional - adds texture) */}
      <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-[0.03] -z-10" />
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-0 z-10">
        <svg
          className="relative block w-[calc(100%+1.3px)] h-20"
          data-name="Layer 1"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          {/* Fill matches the previous section's bg color (rose-50/30) */}
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
            className="fill-rose-50/30"
          ></path>
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* --- Section Header --- */}
        <div className="text-center mb-20">
          <span className="inline-block px-5 py-2 bg-white rounded-full border border-yellow-200 text-sm font-bold text-yellow-600 mb-6 shadow-sm">
            Our Services
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Comprehensive <span className="text-sky-500">Dental Solutions</span>
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
            We combine art and science to create healthy, beautiful smiles.
            Choose the best care for your family.
          </p>
        </div>

        {/* --- Services Grid --- */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="group bg-white rounded-[2rem] shadow-xl shadow-rose-100/50 border border-white overflow-hidden hover:shadow-2xl hover:shadow-sky-100/50 transition-all duration-500 hover:-translate-y-2 cursor-pointer flex flex-col h-full"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              {/* Image Header */}
              <div className="relative shrink-0">
                <div className="relative h-56 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent z-10" />
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>

                {/* Floating Icon Box */}
                <div className="absolute -bottom-6 left-8 z-20 w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-lg border border-gray-50 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="w-7 h-7 text-sky-500" />
                </div>
              </div>

              {/* Content Body */}
              <div className="p-8 pt-10 flex flex-col grow">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-heading text-2xl font-bold text-gray-900 group-hover:text-sky-500 transition-colors">
                    {service.title}
                  </h3>
                  <ArrowUpRight className="w-5 h-5 text-gray-300 group-hover:text-sky-500 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                </div>

                <p className="text-gray-500 text-sm mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Features List */}
                <div className="mt-auto space-y-3 pt-6 border-t border-gray-50">
                  {service.features.map((feature, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 text-gray-600 text-sm font-medium"
                    >
                      <div className="w-5 h-5 rounded-full bg-yellow-50 border border-yellow-100 flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 text-yellow-500" />
                      </div>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
