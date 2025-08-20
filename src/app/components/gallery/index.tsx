import Image from "next/image";

type Images = {
  src: string;
  alt: string;
};

const IMAGES: Images[] = [
  {
    src: "https://flowbite.s3.amazonaws.com/docs/gallery/square/image.jpg",
    alt: "",
  },

  {
    src: "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-1.jpg",
    alt: "",
  },

  {
    src: "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-2.jpg",
    alt: "",
  },

  {
    src: "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-3.jpg",
    alt: "",
  },

  {
    src: "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-4.jpg",
    alt: "",
  },

  {
    src: "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-5.jpg",
    alt: "",
  },

  {
    src: "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-6.jpg",
    alt: "",
  },

  {
    src: "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-7.jpg",
    alt: "",
  },

  {
    src: "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-8.jpg",
    alt: "",
  },

  {
    src: "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-9.jpg",
    alt: "",
  },

  {
    src: "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-10.jpg",
    alt: "",
  },

  {
    src: "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-11.jpg",
    alt: "",
  },
];

export function Gallery() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {IMAGES.map(({ src, alt }) => (
        <Image
          key={src}
          className="rounded-lg relative"
          src={src}
          alt={alt}
          width={300}
          height={200}
        />
      ))}
    </div>
  );
}
