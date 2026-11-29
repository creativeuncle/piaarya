"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ViewIcon, ViewOffIcon } from "@hugeicons/core-free-icons";
import { Field, Input, inputClass } from "@/components/signup/fields";
import { authLinks, brand } from "@/lib/content";

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_API_URL || "https://api.cartdodo.com";
const ADMIN_URL = process.env.NEXT_PUBLIC_ADMIN_URL || "https://admin.cartdodo.com";

export default function LoginForm() {
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    const form = new FormData(e.currentTarget);
    try {
      const res = await fetch(`${BACKEND_URL}/api/admin/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          storeSlug: String(form.get("store") || "").trim() || undefined,
          email: form.get("email"),
          password: form.get("password"),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || "Sign in failed. Please check your details.");
        return;
      }
      window.location.href = `${ADMIN_URL}/login?token=${encodeURIComponent(data.token)}`;
    } catch {
      setError("Could not reach the server. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="flex flex-1 flex-col items-center justify-center bg-[#f8f9fb] px-5 py-10">
      <Link href="/" aria-label={`${brand.name} home`}>
        <Image src="/cart-dodo-logo.svg" alt={brand.name} width={838} height={159} priority className="h-[30px] w-auto" />
      </Link>

      <h1 className="mt-8 text-center text-2xl font-semibold tracking-tight">Welcome back</h1>
      <p className="mt-1 text-sm text-muted">Sign in to manage your store</p>

      {/* method="post" keeps the password out of the URL if submitted before the page is ready */}
      <form method="post" onSubmit={submit} className="mt-7 grid w-full max-w-sm gap-4 rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
        <Field label="Store">
          <Input name="store" autoCapitalize="none" spellCheck={false} autoComplete="organization" placeholder="your-store-slug" />
        </Field>
        <Field label="Email">
          <Input name="email" type="email" autoComplete="username" />
        </Field>
        <div>
          <label htmlFor="password" className="mb-1.5 block text-sm font-medium">Password</label>
          <span className="relative block">
            <input id="password" name="password" required type={show ? "text" : "password"} autoComplete="current-password" className={`${inputClass} pr-11`} />
            <button type="button" onClick={() => setShow(!show)} aria-label={show ? "Hide password" : "Show password"} className="absolute inset-y-0 right-0 grid w-11 place-items-center text-muted">
              <HugeiconsIcon icon={show ? ViewOffIcon : ViewIcon} size={18} />
            </button>
          </span>
        </div>
        {error && (
          <p role="alert" className="rounded-xl bg-red-50 p-3 text-xs text-red-700">
            {error}
          </p>
        )}
        <button type="submit" disabled={submitting} className="mt-1 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-white disabled:opacity-50">
          {submitting ? "Signing in…" : "Sign in"}
        </button>
      </form>

      <p className="mt-5 text-sm text-muted">
        New to {brand.name}? <Link href={authLinks.buildStore} className="font-semibold text-foreground">Build your Store</Link>
      </p>
    </main>
  );
}
