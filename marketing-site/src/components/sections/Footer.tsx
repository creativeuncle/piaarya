import Image from "next/image";
import Link from "next/link";
import { brand, footerColumns } from "@/lib/content";

export default function Footer() {
  return (
    <footer id="contact" className="bg-foreground text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[2fr_1fr_1fr_1fr]">
        <div>
          <Image src="/cart-dodo-logo-white.svg" alt={brand.name} width={838} height={159} className="h-[30px] w-auto" />
          <p className="mt-4 text-sm font-medium">Your Complete Ecommerce Platform</p>
          <p className="mt-2 max-w-xs text-sm text-white/60">
            Launch your online store, manage products and orders, and grow your business — all from one powerful platform.
          </p>
        </div>
        {footerColumns.map((c) => (
          <div key={c.title}>
            <p className="text-sm font-medium">{c.title}</p>
            <ul className="mt-3 space-y-2 text-sm text-white/60">
              {c.links.map((l) => (
                <li key={l.label}><Link href={l.href} className="hover:text-white">{l.label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/50">
        © {brand.year} {brand.name}. All rights reserved.
      </div>
    </footer>
  );
}
