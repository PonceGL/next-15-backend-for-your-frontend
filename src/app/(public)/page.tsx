import { Gallery, Jumbotron, Spinner } from "@/components/index";
import { Suspense } from "react";
import { EventButton } from "../components/EventButton";

export default async function Home() {
  const dataPromise = fetch("http://localhost:3000/api/character", {
    cache: "force-cache",
  });
  return (
    <main className="w-full p-5 flex flex-col gap-5">
      <div className="w-full flex justify-center items-center">
        <EventButton />
      </div>
      <div className="w-full flex justify-center items-center">
        <Jumbotron />
      </div>

      <div className="w-full flex justify-center items-center">
        <Suspense fallback={<Spinner />}>
          <Gallery response={dataPromise} />
        </Suspense>
      </div>
    </main>
  );
}
