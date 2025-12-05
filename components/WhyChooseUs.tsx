"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Zap, Armchair, UserCheck, ArrowRight } from "lucide-react";

const features = [
  {
    icon: Zap, // Represents Modern Technology
    title: "Modern Technology",
    description: "State-of-the-art equipment ensures pain-free treatments and precise results for your dental care.",
  },
  {
    icon: Armchair, // Represents Comfortable Ambience
    title: "Comfortable Ambience",
    description: "Relax in our sky blue chairs with golden accent lighting, designed for your ultimate comfort.",
  },
  {
    icon: UserCheck, // Represents Experienced Care
    title: "Experienced Care",
    description: "Trusted by over 1000 patients with 15+ years of excellence in comprehensive dental services.",
  },
];

export default function WhyChooseUs() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section
      id="about"
      ref={ref}
      className="relative py-24 bg-gray-50 overflow-hidden"
    >
      {/* --- Top Wave Decoration (SVG) --- */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0] z-10">
        <svg
          className="relative block w-[calc(100%+1.3px)] h-[100px]"
          data-name="Layer 1"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,40 C300,100 600,20 900,60 C1050,80 1150,40 1200,60 L1200,0 L0,0 Z"
            className="fill-white"
          ></path>
        </svg>
      </div>

      {/* --- Eclipse Decoration --- */}
      <div className="absolute top-1/2 right-[5%] -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-gradient-to-br from-primary-blue/10 to-transparent blur-[50px] pointer-events-none animate-[float_10s_ease-in-out_infinite]" />

      <div className="container mx-auto px-4 relative z-10">
        
        {/* --- Section Header --- */}
        <div className="text-center mb-16">
          <span className="inline-block px-5 py-2 bg-gradient-to-r from-primary-blue/10 to-primary-blue-dark/10 rounded-full border border-primary-blue/20 text-sm font-semibold text-primary-blue mb-4">
            Why Choose Us
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-text-dark mb-4">
            The <span className="bg-gradient-to-r from-accent-gold to-accent-gold-dark bg-clip-text text-transparent">#1</span> Reason Patients Love Us
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Experience the perfect blend of modern technology, comfortable ambience, and expert care
          </p>
        </div>

        {/* --- Cards Grid --- */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group cursor-pointer border border-transparent hover:border-primary-blue/20"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              {/* Icon */}
              <div className="w-16 h-16 bg-gradient-to-br from-primary-blue to-primary-blue-dark rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
                <feature.icon className="w-8 h-8" />
              </div>

              {/* Title */}
              <h3 className="font-heading text-2xl font-bold text-text-dark mb-3 group-hover:text-primary-blue transition-colors">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-gray-500 mb-6 leading-relaxed">
                {feature.description}
              </p>

              {/* Footer Link */}
              <div className="flex items-center gap-2 text-primary-blue font-semibold group-hover:gap-4 transition-all duration-300">
                <span>Learn More</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
