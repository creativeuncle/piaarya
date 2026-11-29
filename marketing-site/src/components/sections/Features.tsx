import { HugeiconsIcon } from "@hugeicons/react";
import {
  PackageIcon, ShoppingCart01Icon, Megaphone01Icon, WarehouseIcon, Analytics01Icon, UserGroupIcon,
  UserMultiple02Icon, PaintBoardIcon, ReturnRequestIcon, StarIcon, CreditCardIcon, Settings01Icon,
} from "@hugeicons/core-free-icons";
import { features } from "@/lib/content";

const icons = [
  PackageIcon, ShoppingCart01Icon, Megaphone01Icon, WarehouseIcon, Analytics01Icon, UserGroupIcon,
  UserMultiple02Icon, PaintBoardIcon, ReturnRequestIcon, StarIcon, CreditCardIcon, Settings01Icon,
];

export default function Features({ count = 6 }: { count?: number }) {
  return (
    <section id="features" className="mx-auto max-w-6xl px-5 py-24">
      <div className="grid gap-4 md:grid-cols-2 md:items-end">
        <h2 className="text-3xl tracking-tight sm:text-4xl">Discover Our Key Offerings</h2>
        <p className="text-sm text-muted">
          Everything you need to launch, manage and grow your online store, all from one powerful platform.
        </p>
      </div>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.slice(0, count).map((f, i) => (
          <div key={f.title} className="rounded-2xl border border-black/5 bg-slate-50 p-5">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-foreground text-white">
              <HugeiconsIcon icon={icons[i]} size={18} />
            </span>
            <p className="mt-4 font-medium">{f.title}</p>
            <p className="mt-2 text-sm text-muted">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
