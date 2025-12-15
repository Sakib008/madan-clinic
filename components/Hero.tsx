"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import Image from "next/image";
import { Award, CalendarCheck, Phone, ChevronRight, ChevronLeft, Star } from "lucide-react";

const slides = [
  {
    id: 1,
    image: "/out.jpg", 
    heading: "World-Class Dental Care",
    subheading: "Where advanced technology meets gentle care.",
  },
  {
    id: 2,
    image: "/team2.jpg",
    heading: "Your #1 Choice for Smiles",
    subheading: "Experience the perfect balance of luxury and comfort.",
  },
  {
    id: 3,
    image: "/wr2.jpg",
    heading: "Pain-Free Treatments",
    subheading: "Modern dentistry designed for your peace of mind.",
  },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [stats, setStats] = useState({ years: 0, patients: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const yearsIncrement = 15 / steps;
    const patientsIncrement = 1000 / steps;
    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      if (currentStep <= steps) {
        setStats({
          years: Math.floor(yearsIncrement * currentStep),
          patients: Math.floor(patientsIncrement * currentStep),
        });
      } else {
        clearInterval(timer);
        setStats({ years: 15, patients: 1000 });
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

  return (
    <section id="home" className="relative min-h-screen flex items-center bg-white overflow-hidden pt-28 lg:pt-0">
      
      {/* --- 1. Background Decoration (Warm & Soft) --- */}
      {/* Soft Pink/Rose Gradient to match "Lite Pink" interior */}
      <div className="absolute top-0 left-0 w-[60%] h-full bg-gradient-to-br from-rose-50/80 via-white to-sky-50/50 -z-10 hidden lg:block" />
      
      {/* Golden Glow Effect Top Right */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-yellow-400/5 blur-[100px] rounded-full pointer-events-none -z-10" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-12 h-full">
        <div className="grid lg:grid-cols-12 gap-12 items-center h-full min-h-[600px] lg:min-h-screen">
          
          {/* --- 2. Left Side: Text Content --- */}
          <div className="lg:col-span-5 flex flex-col justify-center relative z-10 py-10 lg:py-0">
            
            {/* Stats Badge - Brand Colors */}
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-3 px-4 py-2 bg-white rounded-full border border-rose-100 shadow-sm shadow-rose-100/50 self-start mb-8"
            >
              <div className="p-1.5 bg-yellow-50 rounded-full border border-yellow-100">
                 <Award className="w-4 h-4 text-yellow-500" />
              </div>
              <span className="text-sm font-semibold text-gray-600">
                Trusted by <span className="text-sky-500 font-bold">{stats.patients}+</span> Patients
              </span>
            </motion.div>

            {/* Animated Text */}
            <div className="min-h-[220px] mb-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.5 }}
                >
                  <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-bold text-gray-900 leading-[1.1] mb-6 font-heading">
                    {slides[currentSlide].heading.includes("#1") ? (
                      <>
                        Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600 drop-shadow-sm">#1 Choice</span><br />
                        for Smiles
                      </>
                    ) : (
                      slides[currentSlide].heading
                    )}
                  </h1>
                  <p className="text-lg text-gray-500 max-w-md leading-relaxed">
                    {slides[currentSlide].subheading}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Compact CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              {/* Primary: Golden Gradient */}
              <button className="px-7 py-3.5 bg-gradient-to-r from-yellow-400 to-yellow-500 text-white rounded-full font-bold hover:shadow-lg hover:shadow-yellow-400/30 hover:scale-105 transition-all flex items-center gap-2">
                <CalendarCheck className="w-4 h-4" />
                Book Visit
              </button>
              
              {/* Secondary: White with Sky Blue */}
              <button className="px-7 py-3.5 bg-white border border-sky-100 text-sky-600 rounded-full font-medium hover:bg-sky-50 transition-all flex items-center gap-2 shadow-sm">
                <Phone className="w-4 h-4" />
                Call Now
              </button>
            </div>

            {/* Mini Stats Footer */}
            <div className="mt-12 pt-8 border-t border-rose-100 flex gap-8">
              <div>
                <p className="text-3xl font-bold text-sky-500">{stats.years}+</p>
                <p className="text-xs text-gray-400 uppercase tracking-wider font-bold mt-1">Experience</p>
              </div>
              <div>
                <div className="flex items-center gap-1">
                  <p className="text-3xl font-bold text-sky-500">5.0</p>
                  <Star className="w-5 h-5 text-yellow-400 fill-yellow-400 mb-1" />
                </div>
                <p className="text-xs text-gray-400 uppercase tracking-wider font-bold mt-1">Google Rating</p>
              </div>
            </div>
          </div>

          {/* --- 3. Right Side: Premium Slider Image --- */}
          <div className="lg:col-span-7 relative h-[400px] sm:h-[500px] lg:h-[85vh] w-full flex items-center">
            
            {/* The Image Container */}
            <div className="relative w-full h-[90%] rounded-[2.5rem] lg:rounded-bl-[5rem] lg:rounded-tr-[5rem] overflow-hidden shadow-2xl border-4 border-white ring-1 ring-gray-100">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide}
                  initial={{ scale: 1.1 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.5 }}
                  className="absolute inset-0 w-full h-full"
                >
                  <Image
                    src={slides[currentSlide].image}
                    alt="Dental Clinic"
                    fill
                    className="object-cover"
                    priority
                  />
                  {/* Subtle Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                </motion.div>
              </AnimatePresence>

              {/* Slider Controls */}
              <div className="absolute bottom-8 right-8 flex gap-3">
                <button 
                  onClick={prevSlide}
                  className="w-12 h-12 bg-white/20 backdrop-blur-md hover:bg-white text-white hover:text-yellow-500 rounded-full flex items-center justify-center transition-all border border-white/30"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button 
                  onClick={nextSlide}
                  className="w-12 h-12 bg-yellow-400 text-white rounded-full flex items-center justify-center shadow-lg transition-all hover:scale-110 hover:bg-yellow-500"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Decorative Floating Card (Sky Blue Theme) */}
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1 }}
              className="absolute bottom-10 -left-6 bg-white p-5 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] max-w-[220px] hidden lg:block border border-sky-50"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-11 h-11 bg-sky-50 rounded-full flex items-center justify-center border border-sky-100">
                  <Award className="w-6 h-6 text-sky-500" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-wide">Status</p>
                  <p className="text-base font-bold text-gray-800">Top Rated</p>
                </div>
              </div>
              {/* Progress Bar */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-medium text-gray-500">
                  <span>Satisfaction</span>
                  <span>99%</span>
                </div>
                <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-sky-400 to-sky-500 w-[99%]"></div>
                </div>
              </div>
            </motion.div>

          </div>

        </div>
      </div>
    </section>
  );
}
