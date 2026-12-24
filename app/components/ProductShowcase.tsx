"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Content } from "../content";

type Showcase = Content["healthyLife"]["showcase"];

/** HealthyLife AI's screens, one at a time, standing in front of the stroke. */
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
    <div>
      <div
        role="tablist"
        aria-label={text.label}
        className="relative mb-8 flex flex-wrap gap-x-8 gap-y-2 px-[var(--m)]"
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
            className="bar-link min-h-11 cursor-pointer font-medium"
          >
            {view.tab}
          </button>
        ))}
      </div>

      <div className="case-screen">
        <div className="case-shot">
          {views.map((view, i) => (
            <div
              key={view.id}
              role="tabpanel"
              id={`panel-${view.id}`}
              aria-labelledby={`tab-${view.id}`}
              hidden={active !== i}
              className="showcase-panel"
            >
              <Image
                src={view.image}
                alt={view.alt}
                width={1350}
                height={555}
                sizes="(min-width: 56rem) 80vw, 90vw"
                loading={i === 0 ? "eager" : "lazy"}
              />
            </div>
          ))}
        </div>
      </div>

      <p className="case-caption" aria-live="polite">
        {views[active].caption}
      </p>
    </div>
  );
}
