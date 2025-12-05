"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    title: "Cosmetic Dentistry Patient",
    text: "The best dental experience I've ever had! The clinic is beautiful with comfortable sky blue chairs, and the staff is incredibly professional. Dr. Madan made my smile transformation painless and perfect.",
    avatar: "https://ui-avatars.com/api/?name=Sarah+Johnson&background=38BDF8&color=fff&size=80",
  },
  {
    name: "Michael Chen",
    title: "Dental Implant Patient",
    text: "I was terrified of dentists, but Madan Dental changed everything. The ambience is so relaxing with the golden lighting, and they use the latest pain-free technology. Highly recommend!",
    avatar: "https://ui-avatars.com/api/?name=Michael+Chen&background=38BDF8&color=fff&size=80",
  },
  {
    name: "Priya Sharma",
    title: "Family Dentistry Patient",
    text: "Outstanding service from start to finish! The clinic is spotlessly clean, the technology is cutting-edge, and Dr. Madan's expertise is unmatched. My family and I are patients for life.",
    avatar: "https://ui-avatars.com/api/?name=Priya+Sharma&background=38BDF8&color=fff&size=80",
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (!isPaused) {
      const interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [isPaused]);

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <section
      id="testimonials"
      className="relative py-24 bg-gray-50 overflow-hidden"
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
            d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V120H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z"
            className="fill-white" // Matches previous section background
          ></path>
        </svg>
      </div>

      {/* --- Eclipse Decoration --- */}
      <div className="absolute top-20 left-10 w-96 h-96 rounded-full bg-gradient-to-br from-accent-gold/20 to-accent-gold-dark/10 blur-[70px] pointer-events-none animate-[float_16s_ease-in-out_infinite]" />

      <div className="container mx-auto px-4 relative z-10">
        
        {/* --- Section Header --- */}
        <div className="text-center mb-16">
          <span className="inline-block px-5 py-2 bg-gradient-to-r from-primary-blue/10 to-primary-blue-dark/10 rounded-full border border-primary-blue/20 text-sm font-semibold text-primary-blue mb-4">
            Patient Reviews
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-text-dark mb-4">
            Why Patients <span className="font-cursive italic text-accent-gold">Love</span> Madan Dental
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Real stories from our satisfied patients
          </p>
        </div>

        {/* --- Carousel Container --- */}
        <div
          className="relative max-w-4xl mx-auto"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Previous Button (Desktop) */}
          <button
            onClick={goToPrev}
            className="hidden md:flex absolute left-[-60px] top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg items-center justify-center text-secondary-blue hover:bg-secondary-blue hover:text-white hover:scale-110 transition-all duration-300 z-20"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Testimonials Wrapper */}
          <div className="relative overflow-hidden rounded-3xl min-h-[400px] md:min-h-[320px] bg-transparent">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className={`absolute inset-0 w-full h-full transition-all duration-700 ease-in-out transform ${
                  index === currentIndex
                    ? "opacity-100 translate-x-0 relative z-10"
                    : "opacity-0 translate-x-full absolute z-0 pointer-events-none"
                }`}
              >
                <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-white/50 h-full flex flex-col justify-center">
                  {/* Stars */}
                  <div className="flex gap-1 text-accent-gold mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-current" />
                    ))}
                  </div>

                  {/* Text */}
                  <p className="text-lg md:text-xl text-text-dark leading-relaxed mb-8 font-medium italic">
                    "{testimonial.text}"
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-full overflow-hidden ring-4 ring-primary-blue/20 shrink-0">
                      <Image
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        width={80}
                        height={80}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="font-heading font-bold text-lg text-text-dark">
                        {testimonial.name}
                      </h4>
                      <p className="text-sm text-gray-500">
                        {testimonial.title}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Next Button (Desktop) */}
          <button
            onClick={goToNext}
            className="hidden md:flex absolute right-[-60px] top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg items-center justify-center text-secondary-blue hover:bg-secondary-blue hover:text-white hover:scale-110 transition-all duration-300 z-20"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Mobile Navigation Buttons (Below Card) */}
          <div className="flex md:hidden justify-between mt-6 px-4">
            <button
               onClick={goToPrev}
               className="w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center text-secondary-blue"
            >
                <ChevronLeft className="w-5 h-5" />
            </button>
             <button
               onClick={goToNext}
               className="w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center text-secondary-blue"
            >
                <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* --- Dots Navigation --- */}
        <div className="flex justify-center gap-3 mt-8 md:mt-10">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`h-3 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? "bg-primary-blue w-8"
                  : "bg-gray-300 w-3 hover:bg-primary-blue/50"
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* --- Bottom Wave Decoration (SVG) --- */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] z-10">
        <svg
          className="relative block w-[calc(100%+1.3px)] h-[150px]"
          data-name="Layer 1"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,50 C400,100 800,0 1200,50 L1200,120 L0,120 Z"
            className="fill-accent-gold" // Matches your design's yellow bottom
          ></path>
        </svg>
      </div>
    </section>
  );
}
