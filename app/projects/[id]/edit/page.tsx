import Link from "next/link";
import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getProjectById } from "@/lib/projects-db";
import EditProjectForm from "./edit-project-form";


export const metadata: Metadata = {
  title: "Edit Project",
  description:
    "Edit an existing software development project in Emerald Awoke's portfolio.",
};
interface EditProjectPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function EditProjectPage({
  params,
}: EditProjectPageProps) {
  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-6 text-3xl font-bold">
        Edit Project
      </h1>

      <Suspense
        fallback={
          <div className="py-6">
            <p>Loading project details...</p>
          </div>
        }
      >
        <EditProjectContent params={params} />
      </Suspense>

      <Link
        href="/projects"
        className="mt-6 inline-block underline"
      >
        Back to Projects
      </Link>
    </div>
  );
}

async function EditProjectContent({
  params,
}: EditProjectPageProps) {
  const { id } = await params;

  if (!/^\d+$/.test(id)) {
    notFound();
  }

  const projectId = Number(id);

  if (!Number.isInteger(projectId) || projectId <= 0) {
    notFound();
  }

  const project = await getProjectById(projectId);

  if (!project) {
    notFound();
  }

  return <EditProjectForm project={project} />;
}