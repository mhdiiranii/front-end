import Image from "next/image";
import type { ImageData } from "../modules/types";

type ImageGalleryProps = {
  images: readonly ImageData[];
  label: string;
};

export default function ImageGallery({ images, label }: ImageGalleryProps) {
  if (images.length === 0) {
    return null;
  }

  return (
    <div
      role="group"
      aria-label={label}
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
    >
      {images.map((image, index) => (
        <figure
          key={`${image.src}-${index}`}
          className="overflow-hidden rounded-2xl border border-stone bg-white"
        >
          <div className="relative aspect-[4/3] w-full">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          {(image.caption || image.credit) && (
            <figcaption className="paragraph flex flex-col gap-1 p-4 text-sm">
              {image.caption ? <span>{image.caption}</span> : null}
              {image.credit ? (
                <span className="text-xs">Credit: {image.credit}</span>
              ) : null}
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  );
}
