import Link from "next/link";

export default function ProjectNotFound() {
  return (
    <div className="mx-auto mt-16 max-w-xl rounded-lg border border-slate-200 p-6 text-center">
      <h1 className="text-2xl font-bold">
        Project Not Found
      </h1>

      <p className="mt-3 text-slate-600">
        The project you are looking for does not exist.
      </p>

      <Link
        href="/projects"
        className="mt-6 inline-block rounded-md border px-4 py-2 hover:bg-slate-50"
      >
        Back to Projects
      </Link>
    </div>
  );
}