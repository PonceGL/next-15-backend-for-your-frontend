import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="w-full p-5">
      <h1 className="font-bold text-2xl">This is</h1>
      <Image
        className="dark:invert"
        src="/next.svg"
        alt="Next.js logo"
        width={180}
        height={38}
        priority
      />
      <nav className="w-full p-5 flex justify-start items-center gap-4">
        <Link href="/about" className="p-2 hover:text-blue-500">
          About
        </Link>
        <Link href="/contact" className="p-2 hover:text-blue-500">
          Contact
        </Link>
        <Link href="/admin" className="p-2 hover:text-blue-500">
          Admin
        </Link>
      </nav>
    </main>
  );
}
