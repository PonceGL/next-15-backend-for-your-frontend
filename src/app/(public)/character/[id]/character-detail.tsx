import { Character } from "@/types";
import Image from "next/image";

interface CharacterDetailProps {
  id: number;
}

async function getCharacter(id: number): Promise<Character> {
  const response = await fetch(`http://localhost:3000/api/character/${id}`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch character: ${response.status}`);
  }

  const data = await response.json();
  return data.data;
}

export default async function CharacterDetail({ id }: CharacterDetailProps) {
  const character = await getCharacter(id);

  return (
    <div className="w-full max-w-4xl">
      <div className="flex flex-col md:flex-row">
        <div className="w-full md:w-1/2 p-2">
          <Image
            className="rounded-lg w-full h-auto object-cover"
            src={character.image}
            alt={character.name}
            width={400}
            height={300}
          />
        </div>

        <div className="w-full md:w-1/2 p-5">
          <h5 className="mb-2 text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
            {character.name}
          </h5>

          <div className="flex items-center mb-3">
            <div
              className={`w-3 h-3 rounded-full mr-2 ${
                character.status === "Alive"
                  ? "bg-green-500"
                  : character.status === "Dead"
                  ? "bg-red-500"
                  : "bg-gray-500"
              }`}
            ></div>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-400">
              {character.status} - {character.species}
            </span>
          </div>

          <div className="space-y-2 mb-4 text-sm text-gray-700 dark:text-gray-400">
            <div>
              <span className="font-semibold">Gender:</span> {character.gender}
            </div>

            {character.type && (
              <div>
                <span className="font-semibold">Type:</span> {character.type}
              </div>
            )}

            <div>
              <span className="font-semibold">Origin:</span>{" "}
              {character.origin.name}
            </div>

            <div>
              <span className="font-semibold">Location:</span>{" "}
              {character.location.name}
            </div>

            <div>
              <span className="font-semibold">Episodes:</span>{" "}
              {character.episode.length}
            </div>

            <div>
              <span className="font-semibold">Created:</span>{" "}
              {new Date(character.created).toLocaleDateString()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
