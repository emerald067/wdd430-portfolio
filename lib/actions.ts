"use server";

import { auth, signIn } from "@/auth";
import { AuthError } from "next-auth";
import { sql } from "@vercel/postgres";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";


async function requireOwnerSession() {
  const session = await auth();

  if (!session?.user) {
    throw new Error("Not authenticated.");
  }

  return session;
}



const currentYear = new Date().getFullYear();

const ProjectFormSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Title must be at least 3 characters.")
    .max(100, "Title must not exceed 100 characters."),

  description: z
    .string()
    .trim()
    .min(20, "Description must be at least 20 characters.")
    .max(1000, "Description must not exceed 1000 characters."),

  technologies: z
    .string()
    .trim()
    .min(2, "Enter at least one technology.")
    .max(300, "Technologies must not exceed 300 characters.")
    .refine(
      (value) =>
        value.split(",").some((technology) => technology.trim().length > 0),
      "Enter at least one technology."
    ),

  type: z.enum(["opensource", "school"], {
    error: "Select a valid project type.",
  }),

  yearCompleted: z.coerce
    .number()
    .int("Year must be a whole number.")
    .gte(2000, "Year must be 2000 or later.")
    .lte(currentYear, `Year cannot be greater than ${currentYear}.`),
});

export type State = {
  errors?: {
    title?: string[];
    description?: string[];
    technologies?: string[];
    type?: string[];
    yearCompleted?: string[];
  };
  message?: string | null;
};

// const initialFormState: State = {
//   message: null,
//   errors: {},
// };

function validateProjectForm(formData: FormData) {
  return ProjectFormSchema.safeParse({
    title: formData.get("title"),
    description: formData.get("description"),
    technologies: formData.get("technologies"),
    type: formData.get("type"),
    yearCompleted: formData.get("yearCompleted"),
  });
}

function convertTechnologies(value: string): string[] {
  return value
    .split(",")
    .map((technology) => technology.trim())
    .filter((technology) => technology.length > 0);
}

/* CREATE PROJECT */

export async function createProject(
  previousState: State,
  formData: FormData
): Promise<State> {
  await requireOwnerSession();

  const validatedFields = validateProjectForm(formData);

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Please correct the errors below.",
    };
  }

  const {
    title,
    description,
    technologies,
    type,
    yearCompleted,
  } = validatedFields.data;

  const technologyArray = convertTechnologies(technologies);

  try {
    await sql`
      INSERT INTO projects (
        title,
        description,
        type,
        technologies,
        year_completed
      )
      VALUES (
        ${title},
        ${description},
        ${type},
        string_to_array(${technologyArray.join(",")}, ','),
        ${yearCompleted}
      )
    `;
  } catch (error) {
    console.error("Error creating project:", error);

    return {
      message: "Database error: Failed to create project.",
    };
  }

  revalidatePath("/projects");

  redirect("/projects");
}

/* UPDATE PROJECT */

export async function updateProject(
  id: string,
  previousState: State,
  formData: FormData
): Promise<State> {
  await requireOwnerSession();

  const validatedFields = validateProjectForm(formData);

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Please correct the errors below.",
    };
  }

  const projectId = Number(id);

  if (!Number.isInteger(projectId) || projectId <= 0) {
    return {
      message: "Invalid project ID.",
    };
  }

  const {
    title,
    description,
    technologies,
    type,
    yearCompleted,
  } = validatedFields.data;

  const technologyArray = convertTechnologies(technologies);

  try {
    const result = await sql`
      UPDATE projects
      SET
        title = ${title},
        description = ${description},
        type = ${type},
        technologies = string_to_array(${technologyArray.join(",")}, ','),
        year_completed = ${yearCompleted}
      WHERE id = ${projectId}
      RETURNING id
    `;

    if (result.rows.length === 0) {
      return {
        message: "Project not found.",
      };
    }
  } catch (error) {
    console.error("Error updating project:", error);

    return {
      message: "Database error: Failed to update project.",
    };
  }

  revalidatePath("/projects");
  revalidatePath(`/projects/${projectId}/edit`);

  redirect("/projects");
}

/* DELETE PROJECT */

export async function deleteProject(
  id: string,
  formData: FormData
): Promise<void> {
  await requireOwnerSession();
  // The ID is supplied through bind().
  // The form submission itself is not needed here.
  void formData;

  const projectId = Number(id);

  if (!Number.isInteger(projectId) || projectId <= 0) {
    throw new Error("Invalid project ID.");
  }

  try {
    const result = await sql`
      DELETE FROM projects
      WHERE id = ${projectId}
      RETURNING id
    `;

    if (result.rows.length === 0) {
      throw new Error("Project not found.");
    }
  } catch (error) {
    console.error("Error deleting project:", error);

    throw new Error(
      "Failed to delete project. Please try again later."
    );
  }

  revalidatePath("/projects");

  redirect("/projects");
}

export async function authenticate(
  previousState: string | undefined,
  formData: FormData
): Promise<string | undefined> {
  try {
    await signIn("credentials", formData);
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case "CredentialsSignin":
          return "Invalid email or password.";

        default:
          return "Something went wrong. Please try again.";
      }
    }

    throw error;
  }
}