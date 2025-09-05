import Image from "next/image";
import Link from "next/link";
import { CharacterResponse } from "../../types/character";
import { Suspense, use } from "react";
import { Spinner } from "@/components/index";

type Result = {
  data: CharacterResponse;
  status: number;
};

type Props = {
  response: Promise<Response>;
};

export function Gallery({ response }: Props) {
  const data = use(response);
  const characters: Result = use(data.json());

  return (
    <Suspense fallback={<Spinner />}>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {Array.isArray(characters?.data?.results) &&
          characters?.data?.results.map(({ id, image, name }) => (
            <Link key={id} href={`/character/${id}`} className="block">
              <figure className="max-w-lg transition-transform hover:scale-105 cursor-pointer">
                <Image
                  className="h-auto max-w-full rounded-lg"
                  src={image}
                  alt={name}
                  width={300}
                  height={200}
                />
                <figcaption className="max-w-lg text-3xl font-semibold leading-loose text-blue-700">
                  {name}
                </figcaption>
              </figure>
            </Link>
          ))}
      </div>
    </Suspense>
  );
}
