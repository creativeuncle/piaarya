import { HugeiconsIcon } from "@hugeicons/react";
import {
  FlashIcon, Shield01Icon, UserGroupIcon, ChartLineData01Icon, Settings01Icon, CustomerSupportIcon,
} from "@hugeicons/core-free-icons";
import { reasons } from "@/lib/content";

const icons = [FlashIcon, Shield01Icon, UserGroupIcon, ChartLineData01Icon, Settings01Icon, CustomerSupportIcon];

export default function Reasons() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {reasons.map((r, i) => (
          <div key={r.title} className="rounded-2xl border border-black/5 bg-slate-50 p-6">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-foreground text-white">
              <HugeiconsIcon icon={icons[i]} size={20} />
            </span>
            <p className="mt-5 font-medium">{r.title}</p>
            <p className="mt-2 text-sm text-muted">{r.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
