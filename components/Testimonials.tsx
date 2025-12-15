"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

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
    avatar: "https://ui-avatars.com/api/?name=Michael+Chen&background=FBBF24&color=fff&size=80",
  },
  {
    name: "Priya Sharma",
    title: "Family Dentistry Patient",
    text: "Outstanding service from start to finish! The clinic is spotlessly clean, the technology is cutting-edge, and Dr. Madan's expertise is unmatched. My family and I are patients for life.",
    avatar: "https://ui-avatars.com/api/?name=Priya+Sharma&background=FB7185&color=fff&size=80",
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
      className="relative py-24 bg-rose-50/40 overflow-hidden"
    >
      {/* --- Top Wave Decoration --- */}
      {/* The fill is WHITE because the section above (Services) is white */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0] rotate-180 z-10">
        <svg
          className="relative block w-[calc(100%+1.3px)] h-[80px]"
          data-name="Layer 1"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
           <path
            d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V120H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z"
            className="fill-white" 
          ></path>
        </svg>
      </div>

      {/* --- Golden Glow Decoration --- */}
      <div className="absolute top-20 left-10 w-96 h-96 rounded-full bg-yellow-400/10 blur-[80px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        
        {/* --- Section Header --- */}
        <div className="text-center mb-16">
          <span className="inline-block px-5 py-2 bg-white rounded-full border border-sky-100 text-sm font-bold text-sky-500 mb-4 shadow-sm">
            Patient Reviews
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Why Patients <span className="font-cursive italic text-yellow-500">Love</span> Us
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Real stories from our satisfied patients about their journey to a perfect smile.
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
            className="hidden md:flex absolute left-[-80px] top-1/2 -translate-y-1/2 w-14 h-14 bg-white rounded-full shadow-lg items-center justify-center text-gray-400 hover:text-sky-500 hover:scale-110 transition-all duration-300 z-20 group"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6 group-hover:-translate-x-0.5 transition-transform" />
          </button>

          {/* Testimonials Wrapper */}
          <div className="relative overflow-hidden rounded-[2.5rem] min-h-[450px] md:min-h-[350px] bg-transparent">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className={`absolute inset-0 w-full h-full transition-all duration-700 ease-[cubic-bezier(0.25,0.8,0.25,1)] transform ${
                  index === currentIndex
                    ? "opacity-100 translate-x-0 relative z-10"
                    : "opacity-0 translate-x-full absolute z-0 pointer-events-none"
                }`}
              >
                <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-2xl shadow-rose-100/50 border border-white h-full flex flex-col justify-center relative">
                  
                  {/* Decorative Quote Icon */}
                  <Quote className="absolute top-8 right-8 w-12 h-12 text-yellow-100 fill-yellow-50 opacity-50" />

                  {/* Stars */}
                  <div className="flex gap-1 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>

                  {/* Text */}
                  <p className="text-xl md:text-2xl text-gray-700 leading-relaxed mb-8 font-medium relative z-10">
                    "{testimonial.text}"
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-4 mt-auto">
                    <div className="w-16 h-16 rounded-full overflow-hidden ring-4 ring-sky-50 shrink-0">
                      <Image
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        width={80}
                        height={80}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="font-heading font-bold text-lg text-gray-900">
                        {testimonial.name}
                      </h4>
                      <p className="text-sm text-sky-500 font-semibold">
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
            className="hidden md:flex absolute right-[-80px] top-1/2 -translate-y-1/2 w-14 h-14 bg-white rounded-full shadow-lg items-center justify-center text-gray-400 hover:text-sky-500 hover:scale-110 transition-all duration-300 z-20 group"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6 group-hover:translate-x-0.5 transition-transform" />
          </button>

          {/* Mobile Navigation Buttons */}
          <div className="flex md:hidden justify-center gap-6 mt-8">
            <button
               onClick={goToPrev}
               className="w-12 h-12 bg-white rounded-full shadow-md flex items-center justify-center text-gray-600 active:scale-95 transition-transform"
            >
                <ChevronLeft className="w-6 h-6" />
            </button>
             <button
               onClick={goToNext}
               className="w-12 h-12 bg-white rounded-full shadow-md flex items-center justify-center text-gray-600 active:scale-95 transition-transform"
            >
                <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* --- Dots Navigation --- */}
        <div className="flex justify-center gap-3 mt-10">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? "bg-sky-500 w-8"
                  : "bg-gray-200 w-2.5 hover:bg-sky-300"
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>

    </section>
  );
}
