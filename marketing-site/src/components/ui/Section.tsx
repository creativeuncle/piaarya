export function SectionHeading({
  eyebrow,
  children,
  sub,
  wide = false,
}: {
  eyebrow?: string;
  children: React.ReactNode;
  sub?: string;
  wide?: boolean;
}) {
  return (
    <div className={`mx-auto text-center ${wide ? "max-w-4xl" : "max-w-2xl"}`}>
      {eyebrow && (
        <p className="mb-3 text-xs font-medium text-muted">/ {eyebrow} /</p>
      )}
      <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        {children}
      </h2>
      {sub && <p className="mx-auto mt-3 max-w-2xl text-sm text-muted">{sub}</p>}
    </div>
  );
}

export function Accent({ children }: { children: React.ReactNode }) {
  return <span className="font-serif font-normal italic">{children}</span>;
}

export function Placeholder({ className = "" }: { className?: string }) {
  return (
    <div
      className={`bg-gradient-to-br from-indigo-100 via-slate-100 to-violet-200 ${className}`}
    />
  );
}
