import { HugeiconsIcon } from "@hugeicons/react";
import { FavouriteIcon, Idea01Icon, Shield01Icon, Rocket01Icon } from "@hugeicons/core-free-icons";
import { Accent, SectionHeading } from "@/components/ui/Section";
import { aboutValues, team } from "@/lib/content";

const icons = [FavouriteIcon, Idea01Icon, Shield01Icon, Rocket01Icon];

export default function AboutValues() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-5 py-24">
        <SectionHeading eyebrow="Our Values" sub="The principles that guide how we build and who we are.">
          What we <Accent>believe in</Accent>
        </SectionHeading>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {aboutValues.map((v, i) => (
            <div key={v.title} className="rounded-2xl border border-black/5 bg-slate-50 p-6">
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-foreground text-white">
                <HugeiconsIcon icon={icons[i]} size={20} />
              </span>
              <p className="mt-5 font-medium">{v.title}</p>
              <p className="mt-2 text-sm text-muted">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-24">
        <SectionHeading eyebrow="Our Team" sub="The people behind Cart Dodo.">
          Meet the <Accent>team</Accent>
        </SectionHeading>
        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {team.map((t) => (
            <figure key={t.name}>
              <div className={`relative aspect-[4/5] overflow-hidden rounded-3xl bg-gradient-to-br ${t.bg}`}>
                {/* Placeholder portrait: swap for a real photo */}
                <div className="absolute left-1/2 top-[20%] h-20 w-20 -translate-x-1/2 rounded-full bg-white/30" />
                <div className="absolute left-1/2 top-[45%] h-36 w-40 -translate-x-1/2 rounded-t-full bg-white/25" />
              </div>
              <figcaption className="mt-3 text-sm">
                <span className="block font-medium">{t.name}</span>
                <span className="text-muted">{t.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
