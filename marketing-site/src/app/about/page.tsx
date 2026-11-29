import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import AboutStory from "@/components/sections/AboutStory";
import AboutValues from "@/components/sections/AboutValues";
import Cta from "@/components/sections/Cta";
import { Accent, SectionHeading } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "About Us — Cart Dodo",
  description: "Learn about our story, values and the team behind Cart Dodo.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="bg-gradient-to-b from-indigo-100/60 to-white pb-4 pt-20">
          <div className="mx-auto max-w-6xl px-5">
            <SectionHeading eyebrow="About Us" sub="We're on a mission to make running a business simpler for everyone.">
              Helping businesses <Accent>grow online</Accent>
            </SectionHeading>
          </div>
        </section>
        <AboutStory />
        <AboutValues />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
