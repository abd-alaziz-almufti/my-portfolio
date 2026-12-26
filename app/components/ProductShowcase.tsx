"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Content } from "../content";

type Showcase = Content["healthyLife"]["showcase"];

/** A real screen of a product, in a plain window. */
export function Screen({ src, alt, lazy }: { src: string; alt: string; lazy?: boolean }) {
  return (
    <div className="window">
      <Image
        src={src}
        alt={alt}
        width={1350}
        height={555}
        sizes="(min-width: 82rem) 82rem, 92vw"
        loading={lazy ? "lazy" : "eager"}
      />
    </div>
  );
}

/** HealthyLife AI's screens, one at a time. */
export default function ProductShowcase({ text }: { text: Showcase }) {
  const views = text.views;
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (index: number) => {
    const next = (index + views.length) % views.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <>
      <div className="mb-7 flex flex-col gap-x-10 gap-y-5 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="tablist"
          aria-label={text.label}
          className="tabs"
          onKeyDown={(e) => {
            const step = getComputedStyle(e.currentTarget).direction === "rtl" ? -1 : 1;
            if (e.key === "ArrowRight") select(active + step);
            if (e.key === "ArrowLeft") select(active - step);
          }}
        >
          {views.map((view, i) => (
            <button
              key={view.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${view.id}`}
              aria-selected={active === i}
              aria-controls={`panel-${view.id}`}
              tabIndex={active === i ? 0 : -1}
              onClick={() => setActive(i)}
              className="tab"
            >
              {view.tab}
            </button>
          ))}
        </div>
        <p className="muted max-w-[36em]" aria-live="polite">
          {views[active].caption}
        </p>
      </div>

      {views.map((view, i) => (
        <div
          key={view.id}
          role="tabpanel"
          id={`panel-${view.id}`}
          aria-labelledby={`tab-${view.id}`}
          hidden={active !== i}
          className="showcase-panel"
        >
          <Screen src={view.image} alt={view.alt} lazy={i > 0} />
        </div>
      ))}
    </>
  );
}
