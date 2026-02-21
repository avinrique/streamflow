"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Calculator from "@/components/Calculator";
import Features from "@/components/Features";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="grain">
      <Navbar />
      <Hero />
      <Marquee />
      <Services />
      <Process />
      <Calculator />
      <Features />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}
