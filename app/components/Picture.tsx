import Image from "next/image";
import type { Picture as PictureData } from "../case-studies";

/** One of the project pictures. All of them are 3:2 and 1680 pixels wide. */
export default function Picture({
  picture: { src, alt, blur },
  sizes,
  silent,
  eager,
}: {
  picture: PictureData;
  sizes: string;
  /** For a picture whose meaning is already written next to it. */
  silent?: boolean;
  eager?: boolean;
}) {
  return (
    <Image
      src={src}
      alt={silent ? "" : alt}
      width={1680}
      height={1120}
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      placeholder="blur"
      blurDataURL={blur}
    />
  );
}
