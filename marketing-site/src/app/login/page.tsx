import type { Metadata } from "next";
import LoginForm from "@/components/login/LoginForm";

export const metadata: Metadata = {
  title: "Sign in — Cart Dodo",
  description: "Sign in to manage your Cart Dodo store.",
};

export default function LoginPage() {
  return <LoginForm />;
}
