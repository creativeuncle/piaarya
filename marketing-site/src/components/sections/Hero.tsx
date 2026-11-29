import Image from "next/image";
import Link from "next/link";
import { authLinks } from "@/lib/content";

// floating icons around the video: position and size are relative to the video card
const floatingIcons = [
  { name: "bag", className: "left-[25%] top-0 -translate-y-1/2 w-[7%]", delay: "0s" },
  { name: "coupon", className: "-left-[4.5%] top-[66%] w-[7%]", delay: "-2.4s" },
  { name: "store", className: "left-[98%] top-[64%] w-[7%]", delay: "-3.6s" },
];

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-[#f8f9fb] pt-14 sm:pt-16">
      <div className="mx-auto max-w-5xl px-5 text-center">
        <div className="mx-auto inline-flex items-center gap-3 rounded-full border border-black/5 bg-white py-1.5 pl-1.5 pr-4 shadow-sm">
          <span className="flex -space-x-2" aria-hidden="true">
            {["from-indigo-300 to-indigo-600", "from-amber-300 to-orange-500", "from-rose-300 to-rose-700"].map((g) => (
              <span key={g} className={`h-6 w-6 rounded-full border-2 border-white bg-gradient-to-br ${g}`} />
            ))}
          </span>
          <span className="text-sm tracking-tight text-amber-400" aria-hidden="true">★★★★★</span>
          <span className="sr-only">Rated 5 out of 5.</span>
          <span className="text-xs font-semibold text-slate-700">Loved by 10k+ users</span>
        </div>

        <h1 className="mt-8 text-3xl font-bold leading-[1.1] tracking-tighter sm:whitespace-nowrap sm:text-4xl md:text-5xl lg:text-[3.5rem]">
          Every Shop Deserves to Be Online.
          <span className="block font-serif text-4xl font-normal italic tracking-tight sm:text-5xl md:text-6xl lg:text-[4.25rem]">
            Every Business Deserves to Grow.
          </span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-500 sm:text-lg">
          Launch your online store, manage your business effortlessly, and grow your brand, all with one powerful ecommerce platform.
        </p>
        <div className="mt-7 flex justify-center gap-3">
          <Link href={authLinks.buildStore} className="rounded-full bg-brand px-6 py-3 text-sm font-medium text-white shadow-lg shadow-brand/30">
            Get Started Free
          </Link>
          <Link href="/pricing" className="rounded-full border border-black/10 bg-white px-6 py-3 text-sm font-medium">
            Explore Plans
          </Link>
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-5xl px-5">
        <div className="relative">
          <div className="overflow-hidden rounded-t-2xl border border-b-0 border-black/5 bg-white p-2 shadow-2xl shadow-indigo-200/60 sm:p-3">
            <video
              className="block aspect-[20/9] w-full rounded-xl"
              src="/hero.mp4"
              poster="/hero-poster.jpg"
              width={1600}
              height={720}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="Walkthrough of the Cart Dodo admin dashboard"
            />
          </div>
          {floatingIcons.map((icon) => (
            <Image
              key={icon.name}
              src={`/hero/${icon.name}.svg`}
              alt=""
              width={80}
              height={80}
              className={`animate-float pointer-events-none absolute h-auto ${icon.className}`}
              style={{ animationDelay: icon.delay }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
