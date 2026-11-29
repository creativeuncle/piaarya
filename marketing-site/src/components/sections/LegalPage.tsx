import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import type { LegalDoc } from "@/lib/legal";

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export default function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <>
      <Navbar />
      <main>
        <section className="bg-gradient-to-b from-indigo-100/60 to-white pb-10 pt-20">
          <div className="mx-auto max-w-3xl px-5 text-center">
            <p className="mb-3 text-xs text-muted">/ Legal /</p>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">{doc.title}</h1>
            <p className="mt-3 text-xs text-muted">Last updated: {doc.updated}</p>
          </div>
        </section>

        <div className="mx-auto grid max-w-5xl gap-12 px-5 pb-24 lg:grid-cols-[14rem_1fr]">
          <aside className="hidden lg:block">
            <nav className="sticky top-24 text-sm" aria-label="On this page">
              <p className="mb-3 text-xs font-medium uppercase tracking-wide text-muted">On this page</p>
              <ul className="space-y-2">
                {doc.sections.map((s) => (
                  <li key={s.heading}>
                    <a href={`#${slugify(s.heading)}`} className="text-muted transition hover:text-foreground">
                      {s.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <article className="max-w-2xl">
            <p className="text-base leading-relaxed text-muted">{doc.intro}</p>
            {doc.sections.map((s, i) => (
              <section key={s.heading} id={slugify(s.heading)} className="mt-10">
                <h2 className="text-xl font-semibold tracking-tight">
                  {i + 1}. {s.heading}
                </h2>
                {s.body?.map((p) => (
                  <p key={p} className="mt-3 text-sm leading-relaxed text-muted">{p}</p>
                ))}
                {s.list && (
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted marker:text-brand">
                    {s.list.map((li) => (
                      <li key={li}>{li}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
