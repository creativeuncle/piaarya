"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { Field, Input, Select, inputClass } from "./fields";
import PlanStep from "./PlanStep";
import { authLinks, brand, inrPlans } from "@/lib/content";
import { indianStates, storeCategories, toSlug } from "@/lib/signup";
import { loadRazorpayScript } from "@/lib/razorpay";

const titles = ["Your details", "Store details", "Choose your plan", "Review"];

const initial = {
  fullName: "", email: "", phone: "", password: "", address: "", state: "", city: "", pincode: "",
  storeName: "", slug: "", category: storeCategories[0],
  plan: inrPlans[0].name,
};

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_API_URL || "https://api.cartdodo.com";
const ADMIN_URL = process.env.NEXT_PUBLIC_ADMIN_URL || "https://admin.cartdodo.com";

export default function SignupForm() {
  const [step, setStep] = useState(0);
  const [values, setValues] = useState(initial);
  // until the visitor edits the URL themselves, it follows the store name
  const [slugEdited, setSlugEdited] = useState(false);
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState("");

  function buildSignupPayload() {
    return {
      owner: {
        name: values.fullName,
        email: values.email,
        password: values.password,
        phone: values.phone,
        address: { line: values.address, city: values.city, state: values.state, pincode: values.pincode },
      },
      store: { name: values.storeName, slug: values.slug, category: values.category },
      plan: values.plan.toLowerCase(),
    };
  }

  async function finishFreeSignup() {
    const res = await fetch(`${BACKEND_URL}/api/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(buildSignupPayload()),
    });
    const data = await res.json();
    if (!res.ok) {
      setCreateError(data.message || "Could not create your store. Please try again.");
      return;
    }
    window.location.href = `${ADMIN_URL}/login?token=${encodeURIComponent(data.token)}`;
  }

  async function payAndCreateStore(razorpay: { subscriptionId: string; keyId: string }) {
    const loaded = await loadRazorpayScript();
    if (!loaded) {
      setCreateError("Could not load the payment widget. Please check your connection and try again.");
      setCreating(false);
      return;
    }

    // A subscription_id (not order_id/amount) tells Checkout to collect the
    // first payment AND set up the recurring mandate in one go — every
    // following month renews automatically on Razorpay's own schedule, no
    // further action needed here or from the store owner.
    const checkout = new window.Razorpay({
      key: razorpay.keyId,
      subscription_id: razorpay.subscriptionId,
      name: "CartDodo",
      description: `${plan.name} plan (monthly) — ${values.storeName}`,
      prefill: { name: values.fullName, email: values.email, contact: values.phone },
      handler: async (response: any) => {
        try {
          const res = await fetch(`${BACKEND_URL}/api/signup/verify-and-create`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              razorpaySubscriptionId: response.razorpay_subscription_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
              ...buildSignupPayload(),
            }),
          });
          const data = await res.json();
          if (!res.ok) {
            setCreateError(data.message || "Payment succeeded but we could not finish creating your store. Please contact support.");
            setCreating(false);
            return;
          }
          window.location.href = `${ADMIN_URL}/login?token=${encodeURIComponent(data.token)}`;
        } catch {
          setCreateError("Payment succeeded but we could not reach the server. Please contact support.");
          setCreating(false);
        }
      },
      modal: { ondismiss: () => setCreating(false) },
    });
    checkout.open();
  }

  async function handleCreateStore() {
    setCreating(true);
    setCreateError("");
    try {
      const orderRes = await fetch(`${BACKEND_URL}/api/signup/create-order`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan: values.plan.toLowerCase() }),
      });
      const orderData = await orderRes.json();
      if (!orderRes.ok) {
        setCreateError(orderData.message || "Could not start checkout. Please try again.");
        setCreating(false);
        return;
      }

      if (orderData.requiresPayment) {
        await payAndCreateStore(orderData.razorpay);
        // payAndCreateStore leaves `creating` true while the Razorpay widget
        // is open — its own handlers (success/dismiss/failure) reset it.
        return;
      }

      await finishFreeSignup();
      setCreating(false);
    } catch {
      setCreateError("Could not reach the server. Please check your connection and try again.");
      setCreating(false);
    }
  }

  const set = (name: keyof typeof initial, value: string) => setValues((v) => ({ ...v, [name]: value }));
  const bind = (name: keyof typeof initial) => ({
    name,
    value: values[name],
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => set(name, e.target.value),
  });

  const goTo = (next: number) => {
    setStep(next);
    window.scrollTo({ top: 0 });
  };
  // the browser has already validated the fields of this step
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (step < titles.length - 1) goTo(step + 1);
  };

  const plan = inrPlans.find((p) => p.name === values.plan) ?? inrPlans[0];
  const review = [
    { title: "Your details", step: 0, rows: [["Name", values.fullName], ["Email", values.email], ["Phone", values.phone], ["Address", `${values.address}, ${values.city}, ${values.state} - ${values.pincode}`]] },
    { title: "Store details", step: 1, rows: [["Store name", values.storeName], ["Store URL", `${values.slug}.cartdodo.com`], ["Category", values.category]] },
    { title: "Plan", step: 2, rows: [[plan.name, `₹${plan.monthly.toLocaleString("en-IN")} /month + GST`]] },
  ];

  return (
    <main className="flex flex-1 flex-col items-center bg-[#f8f9fb] px-5 py-10">
      <Link href="/" aria-label={`${brand.name} home`}>
        <Image src="/cart-dodo-logo.svg" alt={brand.name} width={838} height={159} priority className="h-[30px] w-auto" />
      </Link>

      <h1 className="mt-8 text-center text-2xl font-semibold tracking-tight">Create your store</h1>
      <p className="mt-1 text-sm text-muted" aria-live="polite">Step {step + 1} of {titles.length}</p>
      <div className="mt-4 flex gap-1.5" aria-hidden="true">
        {titles.map((t, i) => (
          <span key={t} className={`h-1.5 w-10 rounded-full transition-colors ${i <= step ? "bg-foreground" : "bg-black/10"}`} />
        ))}
      </div>

      <form method="post" onSubmit={submit} className={`mt-7 w-full ${step === 2 ? "max-w-2xl" : "max-w-lg"}`}>
        <div className={step === 2 ? "" : "rounded-2xl border border-black/5 bg-white p-6 shadow-sm"}>
          <h2 className={`mb-5 font-semibold ${step === 2 ? "text-center text-lg" : "text-sm"}`}>{titles[step]}</h2>

          {step === 0 && (
            <div className="grid gap-4">
              <Field label="Full name"><Input {...bind("fullName")} autoComplete="name" pattern=".*\S.*" /></Field>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Email"><Input {...bind("email")} type="email" autoComplete="email" /></Field>
                <Field label="Phone">
                  <Input {...bind("phone")} type="tel" inputMode="numeric" autoComplete="tel-national" maxLength={10} pattern="[6-9][0-9]{9}" title="Enter a 10 digit mobile number" />
                </Field>
              </div>
              <Field label="Password">
                <Input {...bind("password")} type="password" autoComplete="new-password" minLength={8} placeholder="At least 8 characters" />
              </Field>
              <Field label="Address"><Input {...bind("address")} autoComplete="street-address" placeholder="House no., street, area" pattern=".*\S.*" /></Field>
              <div className="grid gap-4 sm:grid-cols-3">
                <Field label="State">
                  <Select {...bind("state")} autoComplete="address-level1">
                    <option value="">Select</option>
                    {indianStates.map((s) => <option key={s}>{s}</option>)}
                  </Select>
                </Field>
                <Field label="City"><Input {...bind("city")} autoComplete="address-level2" pattern=".*\S.*" /></Field>
                <Field label="Pincode">
                  <Input {...bind("pincode")} inputMode="numeric" autoComplete="postal-code" maxLength={6} pattern="[1-9][0-9]{5}" title="Enter a 6 digit pincode" />
                </Field>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="grid gap-4">
              <Field label="Store name">
                <Input
                  {...bind("storeName")}
                  pattern=".*\S.*"
                  onChange={(e) => setValues((v) => ({ ...v, storeName: e.target.value, slug: slugEdited ? v.slug : toSlug(e.target.value).replace(/-$/, "") }))}
                />
              </Field>
              <Field label="Store URL">
                <span className="flex">
                  <input
                    name="slug"
                    required
                    value={values.slug}
                    onChange={(e) => { setSlugEdited(true); set("slug", toSlug(e.target.value)); }}
                    pattern="[a-z0-9]([a-z0-9\-]*[a-z0-9])?"
                    title="Small letters, numbers and hyphens. Cannot end with a hyphen."
                    autoCapitalize="none"
                    spellCheck={false}
                    className={`${inputClass} rounded-r-none`}
                  />
                  <span className="flex items-center rounded-r-xl border border-l-0 border-black/10 bg-slate-50 px-3 text-sm text-muted">.cartdodo.com</span>
                </span>
              </Field>
              <Field label="Category">
                <Select {...bind("category")}>
                  {storeCategories.map((c) => <option key={c}>{c}</option>)}
                </Select>
              </Field>
            </div>
          )}

          {step === 2 && <PlanStep slug={values.slug} plan={values.plan} onChange={(name) => set("plan", name)} />}

          {step === 3 && (
            <div className="space-y-5">
              {review.map((section) => (
                <div key={section.title} className="border-b border-black/5 pb-4 text-sm">
                  <div className="mb-2 flex items-center justify-between">
                    <h3 className="font-semibold">{section.title}</h3>
                    <button type="button" onClick={() => goTo(section.step)} className="text-xs font-medium text-brand">Edit</button>
                  </div>
                  <dl className="space-y-1">
                    {section.rows.map(([label, value]) => (
                      <div key={label} className="flex justify-between gap-4">
                        <dt className="text-muted">{label}</dt>
                        <dd className="min-w-0 break-words text-right">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
              {createError && <p className="rounded-xl bg-red-50 p-3 text-xs text-red-700">{createError}</p>}
            </div>
          )}

          <div className="mt-6 flex items-center justify-between gap-3">
            {step > 0 ? (
              <button type="button" onClick={() => goTo(step - 1)} className="rounded-full border border-black/10 bg-white px-5 py-2.5 text-sm font-medium">Back</button>
            ) : <span />}
            {step < 3 ? (
              <button type="submit" className="rounded-full bg-foreground px-6 py-2.5 text-sm font-medium text-white">
                {step === 2 ? `Continue with ${plan.name}` : "Continue"}
              </button>
            ) : (
              <button type="button" onClick={handleCreateStore} disabled={creating} className="rounded-full bg-foreground px-6 py-2.5 text-sm font-medium text-white disabled:opacity-40">
                {creating ? "Creating your store…" : "Create store"}
              </button>
            )}
          </div>
        </div>
      </form>

      <p className="mt-5 text-sm text-muted">
        Already have a store? <Link href={authLinks.login} className="font-semibold text-foreground">Sign in</Link>
      </p>
    </main>
  );
}
