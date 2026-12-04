import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { auth } from "@/auth";
import { SignOutButton } from "@/components/sign-out-button";

export const metadata: Metadata = {
  title: "Dashboard",
  description:
    "Manage projects in Emerald Awoke's software development portfolio.",
};

export default function DashboardPage() {
  return (
    <main className="mx-auto max-w-4xl p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">
            Owner Dashboard
          </h1>
        </div>

        <Suspense
          fallback={
            <p className="text-gray-600">
              Loading account...
            </p>
          }
        >
          <DashboardUser />
        </Suspense>
      </div>

      <section className="rounded-lg border p-6">
        <h2 className="mb-3 text-xl font-semibold">
          Project Management
        </h2>

        <p className="mb-5 text-gray-600">
          Create, update, and manage your portfolio projects.
        </p>

        <Link
          href="/projects"
          className="mr-4 inline-block rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          View Projects
        </Link>

        <Link
          href="/projects/create"
          className="inline-block rounded-md bg-green-600 px-4 py-2 text-white hover:bg-green-700"
        >
          Add a Project
        </Link>
      </section>
    </main>
  );
}

async function DashboardUser() {
  const session = await auth();

  return (
    <div className="flex items-center gap-4">
      <p className="text-gray-600">
        Welcome, {session?.user?.name}.
      </p>

      <SignOutButton />
    </div>
  );
}