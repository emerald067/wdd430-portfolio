import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Emerald Awoke about software development, web development projects, and professional opportunities.",
};

export default function ContactPage() {
  return (
    <main className="flex-1 p-8">
      <h1 className="text-3xl font-bold">Contact Me</h1>
      <p className="mt-4">
        Welcome to my contact page. Feel free to get in touch!
      </p>
    </main>
  );
}