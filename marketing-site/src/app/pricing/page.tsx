import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import Faq from "@/components/sections/Faq";
import InrPricing from "@/components/sections/InrPricing";
import { Accent, SectionHeading } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Pricing — Cart Dodo",
  description: "Simple pricing in ₹. Choose Basic or Super.",
};

export default function PricingPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="bg-gradient-to-b from-indigo-100/60 to-white pb-20 pt-20">
          <div className="mx-auto max-w-6xl px-5">
            <SectionHeading eyebrow="Pricing" sub="Pick the plan that fits your team. Upgrade or downgrade anytime.">
              Simple and <Accent>Transparent Pricing</Accent>
            </SectionHeading>
            <InrPricing />
          </div>
        </section>
        <Faq />
      </main>
      <Footer />
    </>
  );
}
