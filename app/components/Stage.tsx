import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

/** The colour of the light each project stands in, taken from its own screens. */
const GELS: Record<string, string> = {
  "healthylife-ai": "#1c8f86",
  "real-estate-saas": "#b5734a",
  "ai-expense-manager": "#5f4fd0",
  "university-platform": "#3f7fcf",
};

export const gel = (slug: string) => ({ "--gel": GELS[slug] }) as CSSProperties;

/** Pixel sizes of the captures in /public/images, so each keeps its own proportions. */
const SIZES: Record<string, [width: number, height: number]> = {
  "/images/hl-dashboard.webp": [1350, 555],
  "/images/real-estate-saas.webp": [1349, 545],
  "/images/ai-expense-manager.webp": [1345, 545],
  "/images/university-platform.webp": [1349, 503],
};

export function Screen({ src, alt, sizes, eager }: { src: string; alt: string; sizes: string; eager?: boolean }) {
  const [width, height] = SIZES[src];
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
    />
  );
}

/** One product in the studio: its light, the stroke behind it, its screen, its name. */
export default function Stage({
  id,
  slug,
  href,
  image,
  alt,
  sizes,
  children,
}: {
  id?: string;
  slug: string;
  href: string;
  image: string;
  alt: string;
  sizes: string;
  children: ReactNode;
}) {
  return (
    <li id={id} className="stage grain" data-studio style={gel(slug)}>
      <span className="lamp" aria-hidden="true" data-lamp />
      <Link href={href} className="stage-link">
        <span className="stage-shot">
          <Screen src={image} alt={alt} sizes={sizes} />
        </span>
        <span className="stage-copy">{children}</span>
      </Link>
    </li>
  );
}
