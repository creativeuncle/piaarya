import Link from "next/link";
import { authLinks } from "@/lib/content";

export default function Cta() {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-24">
      <div className="rounded-3xl bg-foreground px-6 py-14 text-center text-white">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Your Store. Your Brand. Your Growth.</h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-white/60">
          Take your business online with Cart Dodo. Launch your store in minutes, manage everything in one place, and turn your business vision into reality.
        </p>
        <div className="mt-7 flex justify-center gap-3">
          <Link href={authLinks.buildStore} className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-foreground">
            Build Your Store
          </Link>
          <Link href="/pricing" className="rounded-full border border-white/30 px-6 py-3 text-sm font-medium">
            Explore Pricing
          </Link>
        </div>
      </div>
    </section>
  );
}
