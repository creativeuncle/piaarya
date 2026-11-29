import type { Metadata } from "next";
import SignupForm from "@/components/signup/SignupForm";

export const metadata: Metadata = {
  title: "Build your Store — Cart Dodo",
  description: "Create your Cart Dodo online store in a few steps.",
};

export default function SignupPage() {
  return <SignupForm />;
}
