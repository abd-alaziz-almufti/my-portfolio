import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import type { CaseStudy } from "../case-studies";

/**
 * The picture that stands for a project. It has the same name on the home page and on its own
 * page, so opening a case study carries it from the card to the top of the page.
 */
export default function Cover({
  study,
  sizes,
  href,
  eager,
  travels = true,
}: {
  study: Pick<CaseStudy, "slug" | "cover">;
  sizes: string;
  /** With a link the picture repeats the title beside it, so it stays out of the tab order. */
  href?: string;
  eager?: boolean;
  /** Leave the picture where it is when the page changes. */
  travels?: boolean;
}) {
  const { src, color, blur, alt } = study.cover;
  const picture = (
    <Image
      src={src}
      alt={href ? "" : alt}
      width={1680}
      height={1120}
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      placeholder="blur"
      blurDataURL={blur}
    />
  );
  const cover = href ? (
    <Link href={href} className="cover" style={{ backgroundColor: color }} tabIndex={-1} aria-hidden="true">
      {picture}
    </Link>
  ) : (
    <div className="cover" style={{ backgroundColor: color }}>
      {picture}
    </div>
  );
  if (!travels) return cover;
  return (
    <ViewTransition name={`cover-${study.slug}`} share="morph" default="none">
      {cover}
    </ViewTransition>
  );
}
