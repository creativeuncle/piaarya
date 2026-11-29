import type { Metadata } from "next";
import { HugeiconsIcon } from "@hugeicons/react";
import { Mail01Icon, Call02Icon, Clock01Icon } from "@hugeicons/core-free-icons";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import ContactForm from "@/components/sections/ContactForm";
import { Accent, SectionHeading } from "@/components/ui/Section";
import { contactInfo } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Contact Us — Cart Dodo",
  description: "Get in touch with the Cart Dodo team. We usually reply within one business day.",
};

const items = [
  { icon: Mail01Icon, label: "Email", value: contactInfo.email, href: `mailto:${contactInfo.email}` },
  contactInfo.phone
    ? { icon: Call02Icon, label: "Phone", value: contactInfo.phone, href: `tel:${contactInfo.phone.replace(/\s/g, "")}` }
    : null,
  { icon: Clock01Icon, label: "Working hours", value: contactInfo.hours },
].filter((i): i is NonNullable<typeof i> => i !== null);

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="bg-gradient-to-b from-indigo-100/60 to-white pb-4 pt-20">
          <div className="mx-auto max-w-6xl px-5">
            <SectionHeading eyebrow="Contact Us" sub="Questions, feedback or want a demo? Send us a message and we'll get back to you.">
              Let&apos;s <Accent>talk</Accent>
            </SectionHeading>
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 lg:grid-cols-[1fr_1.6fr]">
          <div className="space-y-4">
            {items.map((i) => (
              <div key={i.label} className="flex gap-4 rounded-2xl border border-black/5 bg-slate-50 p-5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-foreground text-white">
                  <HugeiconsIcon icon={i.icon} size={20} />
                </span>
                <div className="text-sm">
                  <p className="font-medium">{i.label}</p>
                  {i.href ? (
                    <a href={i.href} className="text-muted hover:text-foreground">{i.value}</a>
                  ) : (
                    <p className="text-muted">{i.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
          <ContactForm />
        </section>
      </main>
      <Footer />
    </>
  );
}
