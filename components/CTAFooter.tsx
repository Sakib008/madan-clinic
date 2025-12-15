"use client";

import { CalendarCheck, Phone, Mail, MapPin } from "lucide-react";

export default function CTAFooter() {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      window.scrollTo({
        top: element.offsetTop,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="contact"
      className="relative py-32 lg:py-40 bg-gradient-to-br from-primary-blue to-primary-blue-dark overflow-hidden"
    >
      {/* --- Animated Background Glow --- */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-gradient-to-br from-accent-gold/20 to-transparent blur-3xl animate-[pulse_6s_ease-in-out_infinite]" />
        {/* Rotating radial glow (simulates the goldenGlow from css) */}
        <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-[radial-gradient(circle,_rgba(255,193,7,0.15)_0%,_transparent_70%)] animate-[spin_20s_linear_infinite]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* --- CTA Text Content --- */}
          <div className="text-center lg:text-left">
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Ready to Transform Your Smile?
            </h2>
            <p className="text-xl text-white/90 mb-10 max-w-xl mx-auto lg:mx-0">
              Book your appointment today and experience the #1 dental care in
              town
            </p>
            <button
              onClick={scrollToContact}
              className="px-10 py-5 bg-white text-primary-blue rounded-full font-bold text-lg shadow-2xl hover:scale-105 hover:shadow-[0_20px_60px_rgba(255,255,255,0.3)] transition-all duration-300 inline-flex items-center gap-3 group"
            >
              <CalendarCheck className="w-6 h-6 group-hover:animate-bounce" />
              Schedule Consultation
            </button>
          </div>

          {/* --- Contact Info Grid --- */}
          <div className="grid gap-6">
            {/* Phone Card */}
            <div className="flex items-center gap-5 bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 group">
              <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center text-white group-hover:bg-white group-hover:text-primary-blue transition-colors">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-white text-lg mb-1">Call Us</h4>
                <a
                  href="tel:+9818331692"
                  className="text-white/90 hover:text-white transition-colors font-medium"
                >
                  +91 981-833-1692
                </a>
              </div>
            </div>

            {/* Email Card */}
            <div className="flex items-center gap-5 bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 group">
              <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center text-white group-hover:bg-white group-hover:text-primary-blue transition-colors">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-white text-lg mb-1">Email Us</h4>
                <a
                  href="mailto:info@madandental.com"
                  className="text-white/90 hover:text-white transition-colors font-medium"
                >
                  dramitgup1974@gmail.com
                </a>
              </div>
            </div>

            {/* Location Card */}
            <div className="flex items-center gap-5 bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 group">
              <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center text-white group-hover:bg-white group-hover:text-primary-blue transition-colors">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-white text-lg mb-1">Visit Us</h4>
                <p className="text-white/90 font-medium">
                  K-35-B, Feroze Gandhi Rd, Lajpat Nagar II, New Delhi - 110024
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
