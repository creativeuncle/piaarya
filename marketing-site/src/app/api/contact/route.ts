import { validateContact, type ContactInput } from "@/lib/contact";

export async function POST(request: Request) {
  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real users never fill this hidden field. Pretend success for bots.
  if (typeof data.website === "string" && data.website.length > 0) {
    return Response.json({ ok: true });
  }

  const input: ContactInput = {
    name: String(data.name ?? ""),
    email: String(data.email ?? ""),
    phone: String(data.phone ?? ""),
    subject: String(data.subject ?? ""),
    message: String(data.message ?? ""),
  };

  const errors = validateContact(input);
  if (Object.keys(errors).length > 0) {
    return Response.json({ ok: false, errors }, { status: 422 });
  }

  // Delivered via CartDodo's own backend (Super Admin > Email Settings'
  // Brevo account) to support@cartdodo.com — this call happens server-side
  // (this is a Next.js API route, not the browser), so it needs no CORS
  // allowance on the backend.
  const backendUrl = process.env.BACKEND_API_URL || "https://api.cartdodo.com";
  try {
    const res = await fetch(`${backendUrl}/api/platform/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      console.error("[contact] backend relay failed", res.status, body);
      return Response.json({ ok: false, error: "Could not send your message right now. Please try again shortly." }, { status: 502 });
    }
  } catch (err) {
    console.error("[contact] backend relay failed", err);
    return Response.json({ ok: false, error: "Could not send your message right now. Please try again shortly." }, { status: 502 });
  }

  return Response.json({ ok: true });
}
