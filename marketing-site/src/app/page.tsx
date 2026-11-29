import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import WhyTeams from "@/components/sections/WhyTeams";
import Pricing from "@/components/sections/Pricing";
import Features from "@/components/sections/Features";
import TestimonialSlider from "@/components/sections/TestimonialSlider";
import Faq from "@/components/sections/Faq";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <WhyTeams />
        <Pricing />
        <Features />
        <TestimonialSlider />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
