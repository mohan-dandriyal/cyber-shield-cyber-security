
import Footer from "@/components/common/Footer";
import Header from "@/components/common/Header";
import AboutSection from "@/components/sections/AboutSection";
import ContactSection from "@/components/sections/ContactSection";
import FaqSection from "@/components/sections/FaqSection";
import HeroSection from "@/components/sections/HeroSection";
import ServicesSection from "@/components/sections/ServicesSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import WhatWeDoSection from "@/components/sections/WhyChooseSection";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />

        <AboutSection />

        <ServicesSection />

        <WhatWeDoSection />

        <TestimonialsSection />

        <FaqSection />

        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
