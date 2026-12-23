"use client";

import { useEffect, useId, useState } from "react";
import { ChevronDown } from "lucide-react";

/**
 * Keeps long detail behind a button on phones and always shows it from md up.
 * The content stays in the DOM, so search engines read the same page.
 */
export default function Disclosure({
  show,
  hide,
  tone = "light",
  children,
}: {
  show: string;
  hide: string;
  tone?: "light" | "dark";
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();

  // The page height changed, so the scroll animations need new positions.
  useEffect(() => {
    window.dispatchEvent(new Event("layout-change"));
  }, [open]);

  return (
    <div>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
        className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-start font-semibold md:hidden ${
          tone === "dark" ? "border-white/20 text-white" : "border-line text-ink"
        }`}
      >
        {open ? hide : show}
        <ChevronDown
          aria-hidden="true"
          size={18}
          className={`shrink-0 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>
      <div id={id} className={open ? "mt-4 md:mt-0" : "hidden md:block"}>
        {children}
      </div>
    </div>
  );
}
