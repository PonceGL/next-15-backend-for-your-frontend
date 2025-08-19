import Image from "next/image";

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
    </main>
  );
}
