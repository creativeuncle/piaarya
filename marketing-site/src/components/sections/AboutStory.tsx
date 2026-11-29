import { Placeholder } from "@/components/ui/Section";
import { aboutStats, milestones } from "@/lib/content";

export default function AboutStory() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 md:grid-cols-2">
        <Placeholder className="aspect-[4/3] rounded-3xl border border-black/5" />
        <div>
          <p className="mb-3 text-xs text-muted">/ Our Story /</p>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Built to help every business get online and grow
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            We started Cart Dodo after seeing how hard it was for small businesses to manage orders, tasks and customers across scattered tools. We wanted one simple platform that anyone could set up in an afternoon.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Today, thousands of teams use Cart Dodo to stay organised, move faster and focus on what matters: their customers.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {aboutStats.map((s) => (
            <div key={s.label} className="rounded-2xl border border-black/5 bg-slate-50 p-6 text-center">
              <p className="text-3xl font-semibold sm:text-4xl">{s.value}</p>
              <p className="mt-1 text-xs text-muted">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-3xl px-5">
          <div className="text-center">
            <p className="mb-3 text-xs text-muted">/ Our Journey /</p>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">How we got here</h2>
          </div>
          <ol className="relative mt-12 space-y-8 border-l border-black/10 pl-8">
            {milestones.map((m) => (
              <li key={m.year} className="relative">
                <span className="absolute -left-[2.45rem] top-1 h-3 w-3 rounded-full border-2 border-white bg-brand ring-1 ring-brand/30" />
                <p className="text-xs font-semibold text-brand">{m.year}</p>
                <p className="mt-1 font-medium">{m.title}</p>
                <p className="mt-1 text-sm text-muted">{m.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
