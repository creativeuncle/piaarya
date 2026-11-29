import type { Metadata } from "next";
import LegalPage from "@/components/sections/LegalPage";
import { getLegalDoc } from "@/lib/legal";

const doc = getLegalDoc("terms-and-conditions")!;

export const metadata: Metadata = {
  title: `${doc.title} — Cart Dodo`,
  description: doc.description,
};

export default function Page() {
  return <LegalPage doc={doc} />;
}
