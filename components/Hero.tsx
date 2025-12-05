"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import Image from "next/image";
import { Award, CalendarCheck, Phone } from "lucide-react"; // Using lucide-react for icons

export default function Hero() {
  const [stats, setStats] = useState({ years: 0, patients: 0 });

  useEffect(() => {
    // Animate counter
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

  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      const navHeight = 100;
      window.scrollTo({
        top: element.offsetTop - navHeight,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-36 pb-32 overflow-hidden bg-gradient-to-br from-primary-blue/10 to-transparent"
    >
      {/* --- Background Decorations --- */}

      {/* Floating Eclipse 1 */}
      <div className="absolute top-[10%] -left-[10%] w-[400px] h-[400px] rounded-full bg-gradient-to-br from-accent-gold/15 to-transparent blur-[60px] pointer-events-none animate-[float_12s_ease-in-out_infinite]" />

      {/* Floating Eclipse 2 */}
      <div className="absolute bottom-[20%] -right-[5%] w-[400px] h-[400px] rounded-full bg-gradient-to-br from-primary-blue/15 to-transparent blur-[60px] pointer-events-none animate-[float_15s_ease-in-out_infinite_reverse]" />

      {/* Gradient Circle Glow */}
      <div className="absolute -top-[10%] -right-[10%] w-[800px] h-[800px] bg-gradient-to-br from-primary-blue/10 to-transparent rounded-full blur-[100px] animate-[float_8s_ease-in-out_infinite] pointer-events-none -z-10" />

      {/* --- Content Container --- */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-gray-50 rounded-full border border-primary-blue/20 mb-6 shadow-sm">
              <Award className="w-5 h-5 text-accent-gold" />
              <span className="text-sm font-semibold text-secondary-blue">
                Trusted by 1000+ Patients
              </span>
            </div>

            {/* Title */}
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-[64px] font-extrabold text-text-dark leading-[1.2] mb-6">
              Your{" "}
              <span className="bg-gradient-to-r from-accent-gold to-accent-gold-dark bg-clip-text text-transparent">
                #1
              </span>{" "}
              Choice for a<br />
              <span className="text-secondary-blue">Healthy Smile</span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg text-gray-500 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Experience luxury dental care in our modern clinic with sky blue
              comfort and golden service excellence.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-12">
              <button
                onClick={scrollToContact}
                className="group px-8 py-4 bg-gradient-to-r from-accent-gold to-accent-gold-dark text-text-dark rounded-full font-semibold shadow-lg shadow-accent-gold/30 hover:shadow-accent-gold/40 hover:-translate-y-0.5 hover:scale-105 transition-all duration-300 flex items-center gap-2"
              >
                <CalendarCheck className="w-5 h-5" />
                Book Appointment
              </button>

              <a
                href="tel:+1234567890"
                className="px-8 py-4 bg-white border-2 border-secondary-blue text-secondary-blue rounded-full font-semibold hover:bg-secondary-blue hover:text-white hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-2 shadow-sm"
              >
                <Phone className="w-5 h-5" />
                Call Now
              </a>
            </div>

            {/* Stats Section */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-8 items-center">
              <div className="flex flex-col items-center lg:items-start">
                <span className="block text-4xl font-heading font-bold bg-gradient-to-r from-primary-blue to-primary-blue-dark bg-clip-text text-transparent">
                  {stats.years}+
                </span>
                <span className="text-sm text-gray-500 font-medium">
                  Years Experience
                </span>
              </div>

              {/* Vertical Divider */}
              <div className="w-px h-10 bg-gray-200 hidden sm:block"></div>

              <div className="flex flex-col items-center lg:items-start">
                <span className="block text-4xl font-heading font-bold bg-gradient-to-r from-primary-blue to-primary-blue-dark bg-clip-text text-transparent">
                  {stats.patients}+
                </span>
                <span className="text-sm text-gray-500 font-medium">
                  Happy Patients
                </span>
              </div>

              <div className="w-px h-10 bg-gray-200 hidden sm:block"></div>

              <div className="flex flex-col items-center lg:items-start">
                <span className="block text-4xl font-heading font-bold bg-gradient-to-r from-primary-blue to-primary-blue-dark bg-clip-text text-transparent">
                  5★
                </span>
                <span className="text-sm text-gray-500 font-medium">
                  Rating
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Image Glow Effect */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-br from-primary-blue/30 to-primary-blue-dark/30 rounded-3xl blur-3xl -z-10 opacity-50"></div>

            {/* Hero Image */}
            <div className="relative rounded-2xl shadow-2xl overflow-hidden border-4 border-white/50">
              {/* Placeholder since I don't have your image file. Replace src with "/hero-image.jpg" */}
              <div className="bg-gray-200 w-full h-[500px] flex items-center justify-center text-gray-400">
                {/* Use your Next.js Image component here */}
                <Image
                  src="/hero-image.jpg"
                  alt="Dental Clinic"
                  width={600}
                  height={500}
                  className="object-cover w-full h-full"
                  priority
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* --- Wave Divider (Bottom) --- */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
        <svg
          className="relative block w-[calc(100%+1.3px)] h-[150px]"
          data-name="Layer 1"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
            opacity=".25"
            className="fill-gray-50"
          ></path>
          <path
            d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z"
            opacity=".5"
            className="fill-gray-50"
          ></path>
          <path
            d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"
            className="fill-white"
          ></path>
        </svg>
      </div>
    </section>
  );
}
