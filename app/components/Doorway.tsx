import Image from "next/image";
import type { ReactNode } from "react";

/** The way into the layer behind the page. It opens the site, with him in it, and closes it. */
export default function Doorway({ sizes, eager, children }: { sizes: string; eager?: boolean; children?: ReactNode }) {
  return (
    <div className="door">
      <Image
        src="/images/arch.webp"
        alt=""
        width={1080}
        height={1556}
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        className="door-set"
      />
      {children}
    </div>
  );
}
