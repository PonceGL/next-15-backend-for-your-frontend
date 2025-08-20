import Link from "next/link";

export default function Admin() {
  return (
    <main className="w-full p-5">
      <h1 className="font-bold text-2xl">This is Admin page</h1>
      <nav className="w-full p-5 flex justify-start items-center gap-4">
        <Link href="/" className="p-2 hover:text-blue-500">
          Back to page
        </Link>
      </nav>
    </main>
  );
}
