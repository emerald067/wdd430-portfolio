"use client";

import { useActionState } from "react";
import { createProject, type State } from "@/lib/actions";

const initialState: State = {
  message: null,
  errors: {},
};

export default function CreateProjectForm() {
  const [state, formAction, isPending] = useActionState(
    createProject,
    initialState
  );

  return (
    <form
      action={formAction}
      className="space-y-5 rounded-lg border border-slate-200 p-6"
    >
      <div>
        <label
          htmlFor="title"
          className="mb-2 block font-medium"
        >
          Project Title
        </label>

        <input
          id="title"
          name="title"
          type="text"
          required
          maxLength={100}
          aria-describedby="title-error"
          className="w-full rounded-md border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <div
          id="title-error"
          aria-live="polite"
          aria-atomic="true"
        >
          {state.errors?.title?.map((error) => (
            <p key={error} className="mt-1 text-sm text-red-600">
              {error}
            </p>
          ))}
        </div>
      </div>

      <div>
        <label
          htmlFor="description"
          className="mb-2 block font-medium"
        >
          Project Description
        </label>

        <textarea
          id="description"
          name="description"
          rows={5}
          required
          maxLength={1000}
          aria-describedby="description-error"
          placeholder="Describe your project...(Not less than 20 words!)"
          className="w-full rounded-md border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <div
          id="description-error"
          aria-live="polite"
          aria-atomic="true"
        >
          {state.errors?.description?.map((error) => (
            <p key={error} className="mt-1 text-sm text-red-600">
              {error}
            </p>
          ))}
        </div>
      </div>

      <div>
        <label
          htmlFor="technologies"
          className="mb-2 block font-medium"
        >
          Technologies (comma-separated)
        </label>

        <input
          id="technologies"
          name="technologies"
          type="text"
          required
          aria-describedby="technologies-error"
          placeholder="Next.js, TypeScript, Tailwind CSS"
          className="w-full rounded-md border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <div
          id="technologies-error"
          aria-live="polite"
          aria-atomic="true"
        >
          {state.errors?.technologies?.map((error) => (
            <p key={error} className="mt-1 text-sm text-red-600">
              {error}
            </p>
          ))}
        </div>
      </div>

      <div>
        <label
          htmlFor="type"
          className="mb-2 block font-medium"
        >
          Project Type
        </label>

        <select
          id="type"
          name="type"
          required
          defaultValue=""
          aria-describedby="type-error"
          className="w-full rounded-md border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="" disabled>
            Select a project type
          </option>
          <option value="opensource">Open Source</option>
          <option value="school">School</option>
        </select>

        <div
          id="type-error"
          aria-live="polite"
          aria-atomic="true"
        >
          {state.errors?.type?.map((error) => (
            <p key={error} className="mt-1 text-sm text-red-600">
              {error}
            </p>
          ))}
        </div>
      </div>

      <div>
        <label
          htmlFor="yearCompleted"
          className="mb-2 block font-medium"
        >
          Year Completed
        </label>

        <input
          id="yearCompleted"
          name="yearCompleted"
          type="number"
          min="2000"
          // max={new Date().getFullYear()}
          required
          aria-describedby="yearCompleted-error"
          className="w-full rounded-md border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <div
          id="yearCompleted-error"
          aria-live="polite"
          aria-atomic="true"
        >
          {state.errors?.yearCompleted?.map((error) => (
            <p key={error} className="mt-1 text-sm text-red-600">
              {error}
            </p>
          ))}
        </div>
      </div>

      {state.message && (
        <p role="alert" className="text-sm text-red-600">
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="rounded-md bg-blue-600 px-5 py-2 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isPending ? "Saving..." : "Save Project"}
      </button>
    </form>
  );
}