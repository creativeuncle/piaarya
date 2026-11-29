import { HugeiconsIcon } from "@hugeicons/react";
import { Tick02Icon, Cancel01Icon } from "@hugeicons/core-free-icons";
import { Accent, SectionHeading } from "@/components/ui/Section";
import { comparison } from "@/lib/content";

const cols = "grid grid-cols-[1fr_4.5rem_4.5rem] items-center gap-2 px-4 sm:grid-cols-[1fr_8rem_8rem] sm:px-5";

function Mark({ value }: { value: boolean | "Depends" }) {
  if (value === "Depends") return <span className="text-center text-xs text-muted sm:text-sm">Depends</span>;
  return (
    <span className="grid place-items-center">
      <HugeiconsIcon
        icon={value ? Tick02Icon : Cancel01Icon}
        size={18}
        className={value ? "text-brand" : "text-black/25"}
        aria-label={value ? "Included" : "Not included"}
      />
    </span>
  );
}

export default function Comparison() {
  return (
    <section className="bg-slate-50 py-24">
      <div className="mx-auto max-w-3xl px-5">
        <SectionHeading eyebrow="Compare" sub="See how we stack up against other ecommerce platforms.">
          Why we&apos;re <Accent>a better fit</Accent>
        </SectionHeading>
        <div className="mt-10 overflow-hidden rounded-2xl border border-black/10 bg-white">
          <div className={`${cols} border-b border-black/10 bg-slate-50 py-3 text-xs font-medium`}>
            <span>Features</span>
            <span className="text-center">Cart Dodo</span>
            <span className="text-center text-muted">Other Platforms</span>
          </div>
          {comparison.map(({ feature, others }) => (
            <div key={feature} className={`${cols} border-b border-black/5 py-4 text-sm last:border-0`}>
              <span>{feature}</span>
              <Mark value />
              <Mark value={others} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
