import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Página sobre nosotros",
  description: "información sobre nosotros",
};

export default function About() {
  return (
    <main className="w-full p-5">
      <h1 className="font-bold text-2xl">About</h1>
    </main>
  );
}
