import { Gallery, Jumbotron } from "@/components";
import Image from "next/image";

export default function Home() {
  return (
    <main className="w-full p-5 flex flex-col gap-5">
      <div className="w-full flex justify-center items-center">
        <Jumbotron />
      </div>
      <div className="w-full flex justify-center items-center">
        <Gallery />
      </div>
      <div className="w-full flex justify-center items-center">
        <h1 className="font-bold text-2xl">This is</h1>

        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={180}
          height={38}
          priority
        />
      </div>
    </main>
  );
}
