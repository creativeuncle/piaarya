"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Menu01Icon, Cancel01Icon } from "@hugeicons/core-free-icons";
import { authLinks, brand, navLinks } from "@/lib/content";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link href="/" aria-label={`${brand.name} home`} className="flex items-center">
          <Image src="/cart-dodo-logo.svg" alt={brand.name} width={838} height={159} priority className="h-[30px] w-auto" />
        </Link>
        <nav className="hidden gap-8 text-sm md:flex">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className="text-muted transition hover:text-foreground">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <Link href={authLinks.login} className="rounded-full border border-foreground px-5 py-2 text-sm font-medium transition hover:bg-foreground hover:text-white">
            Login
          </Link>
          <Link href={authLinks.buildStore} className="rounded-full bg-foreground px-5 py-2 text-sm font-medium text-white transition hover:bg-foreground/85">
            Build your Store
          </Link>
        </div>
        <button aria-label="Toggle menu" className="md:hidden" onClick={() => setOpen(!open)}>
          <HugeiconsIcon icon={open ? Cancel01Icon : Menu01Icon} size={24} />
        </button>
      </div>
      {open && (
        <div className="flex flex-col gap-4 border-t border-black/5 bg-white px-5 py-4 md:hidden">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-sm">
              {l.label}
            </Link>
          ))}
          <Link href={authLinks.login} className="rounded-full border border-foreground px-5 py-2 text-center text-sm font-medium">
            Login
          </Link>
          <Link href={authLinks.buildStore} className="rounded-full bg-foreground px-5 py-2 text-center text-sm font-medium text-white">
            Build your Store
          </Link>
        </div>
      )}
    </header>
  );
}
