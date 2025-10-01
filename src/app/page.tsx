import React from "react";
import Image from "next/image";
import { JSX } from "react/jsx-runtime";

export default function Page(): JSX.Element {
  return (
    <main className="min-h-screen bg-fuchsia-50">
      <nav className="flex items-center justify-between max-w-6xl mx-auto p-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-fuchsia-600 text-white flex items-center justify-center font-bold">P18</div>
          <div className="font-semibold text-fuchsia-700">Project 18</div>
        </div>
        <div className="hidden md:flex gap-4 text-fuchsia-600">
          <a>Home</a>
          <a>Explore</a>
        </div>
      </nav>

      <section className="max-w-6xl mx-auto px-4 py-16 md:flex md:items-center md:gap-12">
        <div className="md:w-1/2">
          <h1 className="text-3xl font-bold text-fuchsia-800">Bold Two-column</h1>
          <p className="mt-3 text-gray-700">Strong visuals and bold accents to engage users.</p>
          <button className="mt-6 px-4 py-2 rounded bg-fuchsia-600 text-white">Explore</button>
        </div>

        <div className="md:w-1/2 flex justify-center mt-8 md:mt-0">
          <Image src="/anfal.jpg" alt="anfal" width={520} height={360} className="rounded-2xl shadow-lg object-cover" />
        </div>
      </section>
    </main>
  );
}
