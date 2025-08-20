'use client'
import Image from "next/image";

export function Gallery() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      <Image
        className="rounded-lg relative"
        src="https://flowbite.s3.amazonaws.com/docs/gallery/square/image.jpg"
        alt=""
        width={300}
        height={200}
      />

      <Image
        className="rounded-lg relative"
        src="https://flowbite.s3.amazonaws.com/docs/gallery/square/image-1.jpg"
        alt=""
        width={300}
        height={200}
      />

      <Image
        className="rounded-lg relative"
        src="https://flowbite.s3.amazonaws.com/docs/gallery/square/image-2.jpg"
        alt=""
        width={300}
        height={200}
      />

      <Image
        className="rounded-lg relative"
        src="https://flowbite.s3.amazonaws.com/docs/gallery/square/image-3.jpg"
        alt=""
        width={300}
        height={200}
      />

      <Image
        className="rounded-lg relative"
        src="https://flowbite.s3.amazonaws.com/docs/gallery/square/image-4.jpg"
        alt=""
        width={300}
        height={200}
      />

      <Image
        className="rounded-lg relative"
        src="https://flowbite.s3.amazonaws.com/docs/gallery/square/image-5.jpg"
        alt=""
        width={300}
        height={200}
      />

      <Image
        className="rounded-lg relative"
        src="https://flowbite.s3.amazonaws.com/docs/gallery/square/image-6.jpg"
        alt=""
        width={300}
        height={200}
      />

      <Image
        className="rounded-lg relative"
        src="https://flowbite.s3.amazonaws.com/docs/gallery/square/image-7.jpg"
        alt=""
        width={300}
        height={200}
      />

      <Image
        className="rounded-lg relative"
        src="https://flowbite.s3.amazonaws.com/docs/gallery/square/image-8.jpg"
        alt=""
        width={300}
        height={200}
      />

      <Image
        className="rounded-lg relative"
        src="https://flowbite.s3.amazonaws.com/docs/gallery/square/image-9.jpg"
        alt=""
        width={300}
        height={200}
      />

      <Image
        className="rounded-lg relative"
        src="https://flowbite.s3.amazonaws.com/docs/gallery/square/image-10.jpg"
        alt=""
        width={300}
        height={200}
      />

      <Image
        className="rounded-lg relative"
        src="https://flowbite.s3.amazonaws.com/docs/gallery/square/image-11.jpg"
        alt=""
        width={300}
        height={200}
      />
    </div>
  );
}
