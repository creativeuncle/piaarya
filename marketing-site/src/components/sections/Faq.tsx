import { HugeiconsIcon } from "@hugeicons/react";
import { Add01Icon } from "@hugeicons/core-free-icons";
import { SectionHeading } from "@/components/ui/Section";
import { faqs } from "@/lib/content";

export default function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-3xl px-5 py-24">
      <SectionHeading>FAQs</SectionHeading>
      <div className="mt-10 divide-y divide-black/10 border-y border-black/10">
        {faqs.map((f) => (
          <details key={f.q} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between font-medium">
              {f.q}
              <HugeiconsIcon icon={Add01Icon} size={20} className="transition group-open:rotate-45" />
            </summary>
            <p className="mt-3 text-sm text-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
