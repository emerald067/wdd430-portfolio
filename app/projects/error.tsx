"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function ProjectsError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("An uncaught project error occurred:", error);
  }, [error]);

  return (
    <div className="mx-auto mt-16 max-w-xl rounded-lg border border-slate-200 p-6 text-center">
      <h1 className="text-2xl font-bold">
        Something Went Wrong
      </h1>

      <p className="mt-3 text-slate-600">
        An unexpected error occurred. Please try again.
      </p>

      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="rounded-md bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700"
        >
          Try Again
        </button>

        <Link
          href="/projects"
          className="rounded-md border px-4 py-2 font-semibold hover:bg-slate-50"
        >
          Go Back to Projects
        </Link>
      </div>
    </div>
  );
}