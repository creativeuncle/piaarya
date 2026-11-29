"use client";
import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Tick02Icon } from "@hugeicons/core-free-icons";
import { inrPlans } from "@/lib/content";

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export default function InrPricing() {
  const [yearly, setYearly] = useState(false);
  return (
    <>
      <div className="mx-auto mt-8 flex w-fit rounded-full border border-black/10 bg-white p-1 text-sm shadow-sm">
        {["Monthly", "Yearly (Save 20%)"].map((l, i) => (
          <button
            key={l}
            onClick={() => setYearly(i === 1)}
            className={`rounded-full px-5 py-2 transition ${yearly === (i === 1) ? "bg-foreground text-white" : "text-slate-700 hover:bg-slate-100"}`}
          >
            {l}
          </button>
        ))}
      </div>

      <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-2">
        {inrPlans.map((p) => (
          <div
            key={p.name}
            className={`flex flex-col rounded-3xl p-8 ${p.highlight ? "border-2 border-accent bg-white shadow-xl" : "border border-black/10 bg-white"}`}
          >
            <div className="flex items-center justify-between">
              <p className="text-lg font-semibold">{p.name}</p>
              {p.highlight && (
                <span className="rounded-full bg-accent px-3 py-1 text-xs font-medium">Most Popular</span>
              )}
            </div>
            <p className="mt-4 text-5xl font-semibold tracking-tight">
              {inr(yearly ? p.yearly : p.monthly)}
              <span className="text-sm font-normal text-muted"> /month</span>
            </p>
            <p className="mt-1 text-xs text-muted">
              {yearly ? `Billed yearly at ${inr(p.yearly * 12)}` : "Billed monthly, cancel anytime"}
            </p>
            <p className="mt-4 text-sm text-muted">{p.desc}</p>
            <ul className="mt-6 flex-1 space-y-3 text-sm">
              {p.features.map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <HugeiconsIcon icon={Tick02Icon} size={16} className="text-brand" />
                  {f}
                </li>
              ))}
            </ul>
            <button
              className={`mt-8 w-full rounded-full py-3 text-sm font-medium ${p.highlight ? "bg-accent" : "bg-foreground text-white"}`}
            >
              {p.cta}
            </button>
          </div>
        ))}
      </div>
      <p className="mt-6 text-center text-xs text-muted">All prices in INR. GST extra as applicable.</p>
    </>
  );
}
