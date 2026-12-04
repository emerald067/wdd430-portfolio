import type { Metadata } from "next";
import Link from "next/link";
import CreateProjectForm from "./create-project-form";

export const metadata: Metadata = {
  title: "Add a Project",
  description:
    "Add a new software development project to Emerald Awoke's portfolio.",
};

export default function CreateProjectPage() {
  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-6 text-3xl font-bold">
        Create a Project
      </h1>

      <CreateProjectForm />

      <Link
        href="/projects"
        className="mt-6 inline-block underline"
      >
        Back to Projects
      </Link>
    </div>
  );
}