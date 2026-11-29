import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import Features from "@/components/sections/Features";
import FeatureHighlights from "@/components/sections/FeatureHighlights";
import Cta from "@/components/sections/Cta";
import { Accent, SectionHeading } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Features — Cart Dodo",
  description: "Everything you need to manage tasks and grow your business.",
};

export default function FeaturesPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="bg-gradient-to-b from-indigo-100/60 to-white pb-4 pt-20">
          <div className="mx-auto max-w-6xl px-5">
            <SectionHeading wide eyebrow="Features" sub="Powerful ecommerce tools designed to help you launch, manage and grow your online business effortlessly.">
              Everything your store needs, <Accent>all in one place.</Accent>
            </SectionHeading>
          </div>
        </section>
        <FeatureHighlights />
        <Features count={12} />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
