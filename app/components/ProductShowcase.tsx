"use client";

import Image from "next/image";
import { useRef, useState, useSyncExternalStore } from "react";
import type { Screen } from "../case-studies";

/** From this width the tabs stand in a column beside the window (.tour in globals.css). */
const WIDE = "(min-width: 64rem)";
const onWidth = (notify: () => void) => {
  const wide = window.matchMedia(WIDE);
  wide.addEventListener("change", notify);
  return () => wide.removeEventListener("change", notify);
};

/** The real screens of a product, one at a time in a plain window. */
export default function ProductShowcase({ title, screens }: { title: string; screens: Screen[] }) {
  const [active, setActive] = useState(0);
  // the other screens load once someone comes near the tabs
  const [near, setNear] = useState(false);
  const column = useSyncExternalStore(
    onWidth,
    () => window.matchMedia(WIDE).matches,
    () => false,
  );
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (index: number) => {
    const next = (index + screens.length) % screens.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="tour" onPointerEnter={() => setNear(true)} onFocus={() => setNear(true)}>
      <div>
        <h2 id="screens" className="case-h2">
          {title}
        </h2>
        <div
          role="tablist"
          aria-labelledby="screens"
          aria-orientation={column ? "vertical" : "horizontal"}
          className="tabs"
          onKeyDown={(e) => {
            const rtl = document.documentElement.dir === "rtl";
            const [next, back] = column
              ? ["ArrowDown", "ArrowUp"]
              : rtl
                ? ["ArrowLeft", "ArrowRight"]
                : ["ArrowRight", "ArrowLeft"];
            if (e.key !== next && e.key !== back) return;
            e.preventDefault();
            select(active + (e.key === next ? 1 : -1));
          }}
        >
          {screens.map((screen, i) => (
            <button
              key={screen.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${screen.id}`}
              aria-selected={active === i}
              aria-controls={`panel-${screen.id}`}
              tabIndex={active === i ? 0 : -1}
              onClick={() => setActive(i)}
              className="tab"
            >
              {screen.tab}
            </button>
          ))}
        </div>
        <p className="muted" aria-live="polite">
          {screens[active].caption}
        </p>
      </div>

      <div className="min-w-0">
        {screens.map((screen, i) => (
          <div
            key={screen.id}
            role="tabpanel"
            id={`panel-${screen.id}`}
            aria-labelledby={`tab-${screen.id}`}
            hidden={active !== i}
            className="showcase-panel window"
          >
            <Image
              src={screen.src}
              alt={screen.alt}
              width={2160}
              height={1350}
              sizes="(min-width: 82rem) 61rem, (min-width: 64rem) 70vw, (min-width: 40rem) 92vw, 184vw"
              style={{ objectPosition: `${screen.focus}% 0` }}
              loading={i === 0 || near ? "eager" : "lazy"}
              placeholder="blur"
              blurDataURL={screen.blur}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
