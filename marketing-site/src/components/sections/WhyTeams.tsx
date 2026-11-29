import { SectionHeading } from "@/components/ui/Section";
import { whyStats } from "@/lib/content";

export default function WhyTeams() {
  return (
    <section id="why" className="mx-auto max-w-6xl px-5 pb-24">
      <SectionHeading sub="Everything you need to run your online store efficiently. Simple tools, powerful features, and the flexibility to grow your business.">
        Why Businesses Choose Cart Dodo
      </SectionHeading>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {whyStats.map((s) => (
          <div key={s.value} className="flex min-h-56 flex-col justify-between rounded-2xl border border-black/5 bg-slate-50 p-5">
            <h3 className="text-2xl font-semibold leading-tight tracking-tight lg:text-xl xl:text-2xl">
              <span className="block">{s.value}</span>
              <span className="block">{s.title}</span>
            </h3>
            <p className="text-xs leading-relaxed text-muted">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
