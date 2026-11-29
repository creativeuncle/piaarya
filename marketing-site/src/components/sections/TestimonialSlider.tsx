"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, ArrowRight01Icon, ChartIncreaseIcon } from "@hugeicons/core-free-icons";
import { authLinks, testimonialSlides } from "@/lib/content";

export default function TestimonialSlider() {
  const track = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const scroll = useCallback((dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("figure");
    const step = (card?.getBoundingClientRect().width ?? 320) + 16;
    // wrap around at either end
    if (dir === 1 && el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) {
      el.scrollTo({ left: 0, behavior: "smooth" });
    } else if (dir === -1 && el.scrollLeft <= 4) {
      el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
    } else {
      el.scrollBy({ left: dir * step, behavior: "smooth" });
    }
  }, []);

  // autoplay every 4s; waits while someone is reading or using the cards
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => scroll(1), 4000);
    return () => clearInterval(timer);
  }, [paused, scroll]);

  return (
    <section id="testimonial" className="bg-slate-50 py-24">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 md:grid-cols-2 md:items-end">
        <div>
          <span className="inline-flex items-center gap-2 rounded-lg bg-white px-3 py-1.5 text-sm shadow-sm">
            <HugeiconsIcon icon={ChartIncreaseIcon} size={16} />
            Testimonials
          </span>
          <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Trusted by Over 1k+ Satisfied Clients
          </h2>
        </div>
        <div className="md:max-w-md md:justify-self-end">
          <p className="text-sm text-muted sm:text-base">
            Cart Dodo has helped businesses across industries enhance their sales performance and achieve their goals.
          </p>
          <div className="mt-5 flex items-center justify-between">
            <Link href={authLinks.buildStore} className="inline-flex items-center gap-2 rounded-lg border border-foreground px-4 py-2.5 text-sm transition hover:bg-foreground hover:text-white">
              Get Started Now
              <HugeiconsIcon icon={ArrowRight01Icon} size={16} />
            </Link>
            <div className="flex gap-2">
              {([-1, 1] as const).map((d) => (
                <button
                  key={d}
                  onClick={() => scroll(d)}
                  aria-label={d === -1 ? "Previous testimonials" : "Next testimonials"}
                  className="grid h-10 w-10 place-items-center rounded-full bg-foreground/70 text-white transition hover:bg-foreground"
                >
                  <HugeiconsIcon icon={d === -1 ? ArrowLeft01Icon : ArrowRight01Icon} size={18} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div
        ref={track}
        onPointerEnter={() => setPaused(true)}
        onPointerLeave={() => setPaused(false)}
        onPointerCancel={() => setPaused(false)}
        className="mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 pl-[max(1.25rem,calc((100vw-72rem)/2+1.25rem))] pr-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {testimonialSlides.map((t) => (
          <figure
            key={t.name}
            className="flex w-[78vw] max-w-80 shrink-0 snap-start flex-col justify-between gap-6 rounded-3xl border border-black/5 bg-white p-6 sm:w-80"
          >
            <blockquote className="text-sm leading-relaxed">“{t.quote}”</blockquote>
            <figcaption className="flex items-center gap-3">
              <Image src={t.photo} alt="" width={48} height={48} className="h-12 w-12 shrink-0 rounded-full object-cover" />
              <span className="text-sm font-semibold">
                {t.name}
                {!t.approved && <span className="block text-xs font-normal text-muted">Sample review</span>}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
