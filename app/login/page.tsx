import type { Metadata } from "next";
import { LoginForm } from "@/components/login-form";

export const metadata: Metadata = {
  title: "Sign In",
  description:
    "Sign in to manage Emerald Awoke's software development portfolio.",
};

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-sm rounded-lg bg-white p-8 shadow-md">
        <h1 className="mb-2 text-center text-3xl font-bold">
          Owner Sign In
        </h1>

        <p className="mb-6 text-center text-gray-600">
          Sign in to manage your portfolio projects.
        </p>

        <LoginForm />
      </div>
    </main>
  );
}