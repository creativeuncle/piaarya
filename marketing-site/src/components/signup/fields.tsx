import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes } from "react";

// text-base on small screens stops iOS zooming in on focus
export const inputClass =
  "w-full min-w-0 rounded-xl border border-black/10 bg-white px-3.5 py-2.5 text-base outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/15 sm:text-sm";

export function Field({ label, children, className }: { label: string; children: ReactNode; className?: string }) {
  return (
    <label className={`block text-sm ${className ?? ""}`}>
      <span className="mb-1.5 block font-medium">{label}</span>
      {children}
    </label>
  );
}

export function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input required {...props} className={inputClass} />;
}

export function Select(props: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select required {...props} className={inputClass} />;
}
