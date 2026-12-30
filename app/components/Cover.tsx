import Link from "next/link";
import { ViewTransition, type CSSProperties } from "react";
import Picture from "./Picture";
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
  const picture = <Picture picture={study.cover} sizes={sizes} silent={!!href} eager={eager} />;
  // under the pointer the picture comes closer to the apricot paper
  const style = { backgroundColor: study.cover.color, "--paper-at": study.cover.paper } as CSSProperties;
  const cover = href ? (
    <Link href={href} className="cover" style={style} tabIndex={-1} aria-hidden="true">
      {picture}
    </Link>
  ) : (
    <div className="cover" style={style}>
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
