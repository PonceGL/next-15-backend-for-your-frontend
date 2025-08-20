import Link from "next/link";

export function Header() {
  return (
    <header className="w-full p-5">
      <Link href="/admin" className="p-2 hover:text-blue-500">
        Admin Header
      </Link>
    </header>
  );
}
