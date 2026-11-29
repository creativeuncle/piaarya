import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import { Tick02Icon } from "@hugeicons/core-free-icons";
import { featureHighlights } from "@/lib/content";

export default function FeatureHighlights() {
  return (
    <section className="mx-auto max-w-6xl space-y-24 px-5 py-20">
      {featureHighlights.map((f, i) => (
        <div key={f.title} className="grid items-center gap-10 md:grid-cols-2">
          <div className={i % 2 ? "md:order-2" : ""}>
            <p className="mb-3 text-xs text-muted">/ {f.eyebrow} /</p>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{f.title}</h2>
            <p className="mt-4 text-sm text-muted">{f.desc}</p>
            <ul className="mt-6 space-y-3 text-sm">
              {f.points.map((p) => (
                <li key={p} className="flex items-center gap-2">
                  <HugeiconsIcon icon={Tick02Icon} size={16} className="text-brand" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <Image
            src={f.image.src}
            alt={f.image.alt}
            width={800}
            height={600}
            unoptimized
            className="h-auto w-full rounded-3xl border border-black/10 shadow-xl shadow-indigo-200/40"
          />
        </div>
      ))}
    </section>
  );
}
