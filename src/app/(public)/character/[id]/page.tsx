import { Metadata, ResolvingMetadata } from "next";
import { Suspense } from "react";
import { Spinner } from "@/components/index";
import CharacterDetail from "./character-detail";
import { Character } from "@/types/character";

interface CharacterPageProps {
  params: Promise<{ id: string }>;
}

async function getCharacter(id: string): Promise<Character> {
  const response = await fetch(`http://localhost:3000/api/character/${id}`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch character: ${response.status}`);
  }

  const data = await response.json();
  return data.data;
}

export async function generateMetadata(
  { params }: CharacterPageProps,
  parent: ResolvingMetadata
): Promise<Metadata> {
  // read route params
  const { id } = await params;

  // fetch data
  const character = await getCharacter(id);

  const previousImages = (await parent).openGraph?.images || [];

  return {
    title: character.name,
    openGraph: {
      images: [character.image, ...previousImages],
      gender: character.gender,
    },
    description: `Información del personaje ${character.name}: - ${character.status} - ${character.species}`,
    keywords: [character.name, character.status, character.species],
  };
}

export default async function CharacterPage({ params }: CharacterPageProps) {
  const { id } = await params;
  const character = await getCharacter(id);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Character",
    name: character.name,
    image: character.image,
    status: character.status,
    species: character.species,
    gender: character.gender,
    origin: character.origin.name,
    location: character.location.name,
    episode: character.episode.length,
    created: character.created,
  };

  if (isNaN(Number(id)) || Number(id) <= 0) {
    throw new Error("Invalid character ID");
  }

  return (
    <main className="w-full p-5 flex flex-col gap-5">
      <div className="w-full flex justify-center items-center">
        <Suspense fallback={<Spinner />}>
          <CharacterDetail character={character} />
        </Suspense>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </main>
  );
}
