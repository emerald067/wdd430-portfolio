import { Suspense } from "react";
import Link from "next/link";
import { auth } from "@/auth";
import type { Metadata } from "next";
import { deleteProject } from "@/lib/actions";
import ProjectSearch from "@/components/ProjectSearch";
import Pagination from "@/components/Pagination";
import {
  fetchFilteredProjects,
  fetchProjectsPages,
} from "@/lib/projects-db";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore Emerald Awoke's software development projects, including web applications, open-source contributions, and academic projects.",
};

interface ProjectsPageProps {
  searchParams: Promise<{
    query?: string;
    page?: string;
  }>;
}

export default function ProjectsPage({
  searchParams,
}: ProjectsPageProps) {
  return (
    <div>
      <h1 className="text-3xl font-bold">
        Projects Overview
      </h1>

      <Suspense
        fallback={
          <p className="my-4 text-gray-600">
            Loading project management...
          </p>
        }
      >
        <ProjectsPageContent searchParams={searchParams} />
      </Suspense>

      <Suspense
        fallback={
          <input
            type="search"
            placeholder="Search projects..."
            disabled
            className="my-4 w-full rounded-md border border-gray-300 px-4 py-2"
          />
        }
      >
        <ProjectSearch />
      </Suspense>
    </div>
  );
}

async function ProjectsPageContent({
  searchParams,
}: {
  searchParams: ProjectsPageProps["searchParams"];
}) {
  const session = await auth();
  const isOwner = !!session?.user;

  return (
    <>
      {isOwner && (
        <Link
          href="/projects/create"
          className="my-4 inline-block rounded-md bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700"
        >
          Add a Project
        </Link>
      )}

      <Suspense fallback={<p>Loading projects...</p>}>
        <ProjectsContent
          searchParams={searchParams}
          isOwner={isOwner}
        />
      </Suspense>
    </>
  );
}

async function ProjectsContent({
  searchParams,
  isOwner,
}: {
  searchParams: ProjectsPageProps["searchParams"];
  isOwner: boolean;
}) {
  const params = await searchParams;

  const query = params.query ?? "";
  const pageNumber = Number(params.page) || 1;
  const currentPage = Math.max(1, pageNumber);

  const projects = await fetchFilteredProjects(
    query,
    currentPage
  );

  const totalPages = await fetchProjectsPages(query);

  return (
    <>
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
      />

      {projects.length === 0 ? (
        <p>No projects found.</p>
      ) : (
        projects.map((project) => (
          <article
            key={project.id}
            className="my-6 rounded-lg border border-slate-200 p-5"
          >
            <h2 className="text-xl font-semibold">
              {project.title}
            </h2>

            <p className="mt-2">
              {project.description}
            </p>

            <p className="mt-2">
              Technologies: {project.technologies.join(", ")}
            </p>

            {project.year_completed && (
              <p className="mt-2">
                Year Completed: {project.year_completed}
              </p>
            )}

            {isOwner && (
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <Link
                  href={`/projects/${project.id}/edit`}
                  className="rounded-md border px-4 py-2 hover:bg-gray-100"
                >
                  Edit
                </Link>

                <form
                  action={deleteProject.bind(
                    null,
                    String(project.id)
                  )}
                >
                  <button
                    type="submit"
                    className="rounded-md border border-red-500 px-4 py-2 text-red-600 hover:bg-red-50"
                  >
                    Delete
                  </button>
                </form>
              </div>
            )}
          </article>
        ))
      )}
    </>
  );
}