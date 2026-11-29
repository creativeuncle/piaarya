import { Accent, SectionHeading } from "@/components/ui/Section";
import InrPricing from "@/components/sections/InrPricing";

export default function Pricing() {
  return (
    <section id="pricing" className="bg-slate-50 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="Pricing Plan" sub="Choose the plan that fits your store.">
          Simple and <Accent>Transparent Pricing</Accent>
        </SectionHeading>
        <InrPricing />
      </div>
    </section>
  );
}
