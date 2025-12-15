"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Zap, Armchair, UserCheck, ArrowRight } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Modern Technology",
    description:
      "State-of-the-art equipment ensures pain-free treatments and precise results for your dental care.",
  },
  {
    icon: Armchair,
    title: "Comfortable Ambience",
    description:
      "Relax in our sky blue chairs with golden accent lighting, designed for your ultimate comfort.",
  },
  {
    icon: UserCheck,
    title: "Experienced Care",
    description:
      "Trusted by over 1000 patients with 15+ years of excellence in comprehensive dental services.",
  },
];

export default function WhyChooseUs() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section
      id="about"
      ref={ref}
      // Changed bg to match "Lite Pink" theme
      className="relative py-24 bg-rose-50/30 overflow-hidden"
    >
      {/* --- Eclipse Decoration (Golden Glow) --- */}
      <div className="absolute top-1/2 right-[5%] -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-yellow-400/10 blur-[60px] pointer-events-none animate-pulse" />
      {/* --- Eclipse Decoration (Sky Blue Glow) --- */}
      <div className="absolute bottom-0 left-[5%] w-[300px] h-[300px] rounded-full bg-sky-400/10 blur-[60px] pointer-events-none" />
    

      <div className="container mx-auto px-4 relative z-10">
        {/* --- Section Header --- */}
        <div className="text-center mb-16">
          <span className="inline-block px-5 py-2 bg-white rounded-full border border-sky-100 text-sm font-bold text-sky-500 mb-4 shadow-sm">
            Why Choose Us
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            The{" "}
            <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent drop-shadow-sm">
              #1 Reason
            </span>{" "}
            Patients Love Us
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Experience the perfect blend of modern technology, comfortable
            ambience, and expert care.
          </p>
        </div>

        {/* --- Cards Grid --- */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-[2rem] p-8 shadow-xl shadow-gray-200/50 hover:shadow-2xl hover:shadow-yellow-500/10 hover:-translate-y-2 transition-all duration-300 group cursor-pointer border border-transparent hover:border-yellow-200 relative overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              {/* Top Accent Line */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-yellow-300 to-sky-400 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>

              {/* Icon Container - Golden Yellow Gradient */}
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl flex items-center justify-center text-yellow-500 mb-6 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300 border border-yellow-100">
                <feature.icon className="w-8 h-8" />
              </div>

              {/* Title */}
              <h3 className="font-heading text-2xl font-bold text-gray-900 mb-3 group-hover:text-sky-500 transition-colors">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-gray-500 mb-8 leading-relaxed">
                {feature.description}
              </p>

              {/* Footer Link */}
              <div className="flex items-center gap-2 text-sky-500 font-bold group-hover:gap-4 transition-all duration-300">
                <span>Learn More</span>
                <div className="w-8 h-8 rounded-full bg-sky-50 flex items-center justify-center group-hover:bg-sky-500 group-hover:text-white transition-colors">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
