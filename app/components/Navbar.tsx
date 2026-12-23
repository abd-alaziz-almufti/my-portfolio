"use client";

import Link from "next/link";
import { useEffect, useState, type ElementType } from "react";
import type { Content } from "../content";
import ThemeToggle from "./ThemeToggle";

type Nav = Content["nav"];

const NO_SECTIONS: Nav["items"] = [];

/** The href of the nav item whose section is on screen, or "" above the first one. */
function useCurrentSection(items: Nav["items"]) {
  const [current, setCurrent] = useState("");

  useEffect(() => {
    if (!items.length) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const match = items.find((item) => {
        const box = document.getElementById(item.href.slice(1))?.closest("section")?.getBoundingClientRect();
        return box && box.top <= line && box.bottom > line;
      });
      setCurrent(atEnd ? items[items.length - 1].href : (match?.href ?? ""));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [items]);

  return current;
}

/**
 * `base` is the home page this bar links back to. Leave it out on the home page itself,
 * where the links are plain in-page anchors.
 */
export default function Navbar({
  name,
  nav,
  base,
  switchHref = nav.switchTo.href,
}: {
  name: string;
  nav: Nav;
  base?: string;
  switchHref?: string;
}) {
  const navItems = nav.items;
  const [open, setOpen] = useState(false);
  const visible = useCurrentSection(base ? NO_SECTIONS : navItems);
  const current = base ? "#work" : visible; // the other pages all belong to the work section
  const to = (href: string) => (base ? `${base}${href}` : href);
  // In-page anchors stay plain links, so SmoothScroll can take them over.
  const NavAnchor: ElementType = base ? Link : "a";

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 md:px-8">
        <NavAnchor
          href={base ?? "#top"}
          className="font-display text-lg font-bold tracking-tight text-ink"
          onClick={() => setOpen(false)}
        >
          {name}
        </NavAnchor>
        <nav aria-label={nav.main} className="flex items-center gap-1 md:gap-2">
          {navItems.map((item) => (
            <NavAnchor
              key={item.name}
              href={to(item.href)}
              aria-current={current === item.href ? "location" : undefined}
              className="nav-link hidden rounded-md px-2 py-2 lg:px-3 text-sm font-medium text-muted transition-colors hover:text-ink lg:block"
            >
              {item.name}
            </NavAnchor>
          ))}
          <a
            href="/Abdalaziz_Almufti_CV.pdf"
            download
            aria-label={nav.cv}
            data-short={nav.cvShort}
            className="short-label-sm ms-2 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-paper transition-colors hover:bg-accent"
          >
            <span className="short-label-full">{nav.cv}</span>
          </a>
          <Link
            href={switchHref}
            lang={nav.switchTo.lang}
            hrefLang={nav.switchTo.lang}
            title={nav.switchTo.title}
            aria-label={nav.switchTo.title}
            data-short={nav.switchTo.short}
            className="short-label-md lang-switch ms-1 grid h-10 min-w-10 place-items-center rounded-full border border-line bg-surface px-3 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
          >
            <span className="short-label-full">{nav.switchTo.label}</span>
          </Link>
          <ThemeToggle label={nav.theme} className="ms-1 hidden lg:grid" />
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? nav.closeMenu : nav.openMenu}
            onClick={() => setOpen((v) => !v)}
            className="menu-toggle ms-1 grid h-10 w-10 place-items-center rounded-full border border-line bg-surface lg:hidden"
          >
            <span aria-hidden="true" className="menu-icon" data-open={open || undefined} />
          </button>
        </nav>
      </div>

      <div id="mobile-menu" className="mobile-menu absolute inset-x-0 top-full lg:hidden" data-open={open || undefined} inert={!open}>
        <ul className="w-full px-5">
          {navItems.map((item, i) => (
            <li key={item.name} style={{ transitionDelay: open ? `${60 + i * 45}ms` : "0ms" }}>
              <NavAnchor
                href={to(item.href)}
                onClick={() => setOpen(false)}
                className="menu-link flex items-baseline justify-between border-t border-line py-4 font-display text-2xl font-bold tracking-tight text-ink"
              >
                {item.name}
              </NavAnchor>
            </li>
          ))}
          <li
            className="flex items-center justify-between border-t border-line py-3 text-sm font-medium text-muted"
            style={{ transitionDelay: open ? `${60 + navItems.length * 45}ms` : "0ms" }}
          >
            {nav.theme}
            <ThemeToggle label={nav.theme} className="grid" />
          </li>
        </ul>
      </div>

      <span
        data-scroll-progress
        aria-hidden="true"
        className="absolute inset-x-0 -bottom-px h-0.5 origin-left scale-x-0 bg-accent rtl:origin-right"
      />
    </header>
  );
}
