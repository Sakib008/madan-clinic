import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import WhyChooseUs from '@/components/WhyChooseUs';
import Services from '@/components/Services';
import Testimonials from '@/components/Testimonials';
import CTAFooter from '@/components/CTAFooter';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main>
      <Navigation />
      <Hero />
      <WhyChooseUs />
      <Services />
      <Testimonials />
      <CTAFooter />
      <Footer />
    </main>
  );
}
