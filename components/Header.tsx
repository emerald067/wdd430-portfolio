import NavLinks from "./NavLinks";
import { Suspense } from "react";

export default function Header() {
  return (
    <header className="bg-blue-600 text-white py-4 shadow-md">
      <nav className="max-w-4xl mx-auto px-4 flex justify-between items-center">
        <div className="text-2xl font-bold">
          Emerald Awoke
        </div>

        <Suspense fallback={<div className="h-10" aria-hidden="true" />}>
          <NavLinks />
        </Suspense>
      </nav>
    </header>
  );
}