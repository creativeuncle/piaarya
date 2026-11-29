export const subjects = [
  "General enquiry",
  "Sales and pricing",
  "Book a demo",
  "Technical support",
  "Billing",
  "Partnership",
] as const;

export type ContactInput = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

export function validateContact(v: ContactInput): ContactErrors {
  const e: ContactErrors = {};
  if (v.name.trim().length < 2) e.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = "Please enter a valid email address.";
  if (v.phone.trim() && !/^[+]?[\d\s()-]{7,15}$/.test(v.phone.trim())) e.phone = "Please enter a valid phone number.";
  if (!(subjects as readonly string[]).includes(v.subject)) e.subject = "Please choose a subject.";
  if (v.message.trim().length < 10) e.message = "Message should be at least 10 characters.";
  if (v.message.length > 2000) e.message = "Message is too long (max 2000 characters).";
  return e;
}

export const contactInfo = {
  email: "support@cartdodo.com",
  // TODO: add the real support phone number
  phone: "",
  hours: "Mon–Sat, 10:00 AM – 7:00 PM IST",
};
