import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import WhyTeams from "@/components/sections/WhyTeams";
import Reasons from "@/components/sections/Reasons";
import Comparison from "@/components/sections/Comparison";
import Cta from "@/components/sections/Cta";
import { Accent, SectionHeading } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Why Choose Us — Cart Dodo",
  description: "See why thousands of teams choose Cart Dodo to manage their work.",
};

export default function WhyChoosePage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="bg-gradient-to-b from-indigo-100/60 to-white pb-4 pt-20">
          <div className="mx-auto max-w-6xl px-5">
            <SectionHeading eyebrow="Why Choose Us" sub="Teams switch to Cart Dodo for speed, clarity and peace of mind.">
              The smarter way to <Accent>get work done</Accent>
            </SectionHeading>
          </div>
        </section>
        <Reasons />
        <WhyTeams />
        <Comparison />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
