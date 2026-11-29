import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons";
import { Placeholder } from "@/components/ui/Section";
import { inrPlans } from "@/lib/content";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-24">
      <p className="mb-4 text-xs text-muted">/ Who We Are /</p>
      <p className="max-w-4xl text-2xl font-medium leading-snug sm:text-3xl">
        Cart Dodo is an all-in-one ecommerce platform designed to simplify how
        you launch, manage, and grow your online business.{" "}
        <span className="text-muted">
          From setting up your online store to managing products, orders, and
          customers, we bring everything together in one seamless experience.
        </span>
      </p>

      <div className="mt-12 grid gap-4 lg:grid-cols-3">
        <div className="relative min-h-72 overflow-hidden rounded-3xl">
          <Placeholder className="absolute inset-0" />
          <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-white/90 p-4">
            <p className="text-2xl font-semibold">Unlimited</p>
            <p className="text-xs text-muted">Products on every plan, so your catalogue can grow without limits</p>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-3xl border border-black/5 bg-slate-50 p-6">
          <div>
            <p className="text-xs text-muted">Go live instantly</p>
            <p className="mt-2 text-3xl font-semibold tracking-tight">Free subdomain</p>
            <p className="mt-4 inline-block rounded-full border border-black/10 bg-white px-4 py-2 text-xs font-medium">
              yourstore.cartdodo.com
            </p>
          </div>
          <p className="mt-6 text-sm text-muted">
            Every store gets its own address from day one. Connect your own custom domain anytime.
          </p>
        </div>

        <div className="flex flex-col justify-between rounded-3xl border border-black/5 p-6">
          <div className="flex items-start justify-between">
            <p className="font-semibold">Payments</p>
            <Link href="/pricing" aria-label="View plans" className="grid h-8 w-8 place-items-center rounded-full bg-foreground text-white">
              <HugeiconsIcon icon={ArrowUpRight01Icon} size={16} />
            </Link>
          </div>
          <div>
            <p className="text-xs text-muted">Get paid directly via</p>
            <p className="font-serif text-4xl italic">Razorpay</p>
            <p className="mt-2 text-xs text-muted">Connect your own account and receive customer payments straight to you.</p>
          </div>
          <div className="flex items-center justify-between rounded-2xl bg-foreground p-3 text-white">
            <span className="text-xl font-semibold">
              ₹{inrPlans[0].monthly.toLocaleString("en-IN")}
              <span className="text-xs font-normal text-white/60"> /month</span>
            </span>
            <Link href="/pricing" className="rounded-full bg-accent px-4 py-2 text-xs font-medium text-foreground">
              View Plans →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
