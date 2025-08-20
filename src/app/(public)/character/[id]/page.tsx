import { Suspense } from "react";
import { Spinner } from "@/components";
import CharacterDetail from "./character-detail";

interface CharacterPageProps {
  params: Promise<{ id: string }>;
}

export default async function CharacterPage({ params }: CharacterPageProps) {
  const { id } = await params;
  
  if (isNaN(Number(id)) || Number(id) <= 0) {
    throw new Error("Invalid character ID");
  }

  return (
    <main className="w-full p-5 flex flex-col gap-5">
      <div className="w-full flex justify-center items-center">
        <Suspense fallback={<Spinner />}>
          <CharacterDetail id={Number(id)} />
        </Suspense>
      </div>
    </main>
  );
}
