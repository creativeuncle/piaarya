import { HugeiconsIcon } from "@hugeicons/react";
import { CrownIcon, Globe02Icon, Rocket01Icon, Tick02Icon } from "@hugeicons/core-free-icons";
import { inrPlans } from "@/lib/content";

export default function PlanStep({ slug, plan, onChange }: { slug: string; plan: string; onChange: (name: string) => void }) {
  return (
    <fieldset>
      <legend className="sr-only">Choose your plan</legend>

      {/* shows the visitor the address they are about to get */}
      <div className="mx-auto mb-8 flex w-fit max-w-full items-center gap-2 rounded-full border border-black/5 bg-white py-1.5 pl-1.5 pr-4 text-sm shadow-sm">
        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent">
          <HugeiconsIcon icon={Globe02Icon} size={16} />
        </span>
        <span className="truncate">
          <span className="font-semibold">{slug || "yourstore"}</span>
          <span className="text-muted">.cartdodo.com</span>
        </span>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {inrPlans.map((p) => {
          const selected = plan === p.name;
          const dark = !p.highlight;
          return (
            <label
              key={p.name}
              className={`relative flex cursor-pointer flex-col overflow-hidden rounded-3xl border-2 p-6 transition duration-300 has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-brand/40 ${
                dark ? "bg-foreground text-white" : "bg-gradient-to-b from-indigo-50 to-white"
              } ${selected ? "-translate-y-1 border-brand shadow-2xl shadow-brand/25" : "border-transparent shadow-sm hover:-translate-y-0.5 hover:shadow-lg"}`}
            >
              <input type="radio" name="plan" value={p.name} checked={selected} onChange={() => onChange(p.name)} className="sr-only" />
              <span aria-hidden="true" className={`absolute -right-10 -top-10 h-32 w-32 rounded-full blur-2xl ${dark ? "bg-brand/60" : "bg-accent/60"}`} />

              <span className="relative flex items-center justify-between">
                <span className={`grid h-11 w-11 place-items-center rounded-2xl ${dark ? "bg-white/10" : "bg-white shadow-sm"}`}>
                  <HugeiconsIcon icon={dark ? CrownIcon : Rocket01Icon} size={22} />
                </span>
                <span className={`grid h-7 w-7 place-items-center rounded-full border-2 ${selected ? "border-brand bg-brand text-white" : dark ? "border-white/30" : "border-black/15"}`}>
                  {selected && <HugeiconsIcon icon={Tick02Icon} size={15} strokeWidth={3} />}
                </span>
              </span>

              <span className="relative mt-4 flex items-center gap-2 text-lg font-semibold">
                {p.name}
                {p.highlight && <span className="rounded-full bg-accent px-2.5 py-0.5 text-xs font-medium text-foreground">Most Popular</span>}
              </span>
              <span className="relative mt-1">
                <span className="text-4xl font-semibold tracking-tight">₹{p.monthly.toLocaleString("en-IN")}</span>
                <span className={`text-sm ${dark ? "text-white/60" : "text-muted"}`}> /month</span>
              </span>
              <span className={`relative mt-2 text-sm ${dark ? "text-white/70" : "text-muted"}`}>{p.desc}</span>

              <span className={`relative mt-5 grid gap-2 border-t pt-5 text-sm ${dark ? "border-white/10" : "border-black/10"}`}>
                {p.features.map((f) => (
                  <span key={f} className="flex items-center gap-2">
                    <HugeiconsIcon icon={Tick02Icon} size={15} className={dark ? "text-accent" : "text-brand"} />
                    {f}
                  </span>
                ))}
              </span>
            </label>
          );
        })}
      </div>
      <p className="mt-4 text-center text-xs text-muted">All prices in INR. GST extra as applicable.</p>
    </fieldset>
  );
}
