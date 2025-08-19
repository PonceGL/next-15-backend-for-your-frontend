import Link from "next/link";

export function Header() {
  return (
    <header className="w-full p-5">
      <Link href="/" className="p-2 hover:text-blue-500">
        Header
      </Link>
    </header>
  );
}
