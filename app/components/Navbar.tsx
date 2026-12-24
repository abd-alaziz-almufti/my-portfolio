"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ElementType } from "react";
import { CV_URL, type Content } from "../content";
import { Mark } from "./Lettering";

type Nav = Content["nav"];

/**
 * `base` is the home page this bar links back to. Leave it out on the home page itself,
 * where the links are plain in-page anchors that Motion can take over.
 */
export default function Navbar({
  name,
  nav,
  base,
  skipTo = "work",
  switchHref = nav.switchTo.href,
}: {
  name: string;
  nav: Nav;
  base?: string;
  /** id of the first thing to read, for keyboard users who skip the bar */
  skipTo?: string;
  switchHref?: string;
}) {
  const bar = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState("");
  const to = (href: string) => (base ? `${base}${href}` : href);
  const NavAnchor: ElementType = base ? Link : "a";

  // The bar steps aside while the page is read downwards, and takes the tone of what is under it.
  useEffect(() => {
    const header = bar.current;
    if (!header) return;
    let last = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const under = document.elementsFromPoint(window.innerWidth / 2, 28).find((el) => !header.contains(el));
      header.dataset.tone = under?.closest<HTMLElement>("[data-tone]")?.dataset.tone ?? "light";
      header.toggleAttribute("data-solid", y > 24 && !under?.closest(".hero"));
      if (Math.abs(y - last) > 6) {
        header.toggleAttribute("data-away", y > last && y > window.innerHeight * 0.5);
        last = y;
      }
      if (base) return;
      const line = window.innerHeight * 0.4;
      const atEnd = y + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const match = nav.items.find((item) => {
        const box = document.getElementById(item.href.slice(1))?.closest("section")?.getBoundingClientRect();
        return box && box.top <= line && box.bottom > line;
      });
      setCurrent(atEnd ? "#contact" : (match?.href ?? ""));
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
  }, [base, nav.items]);

  // The menu is for small screens; close it when the window grows past them.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 56rem)");
    const close = () => menu.current?.close();
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, []);

  return (
    <header ref={bar} className="bar" data-tone="dark">
      <a href={`#${skipTo}`} className="skip">
        {nav.skip}
      </a>
      <NavAnchor
        href={base ?? "#top"}
        className="flex items-center gap-3 justify-self-start whitespace-nowrap font-medium"
        aria-label={name}
      >
        <Mark />
        {base && <span className="hidden sm:inline">{name}</span>}
      </NavAnchor>

      <nav aria-label={nav.main} className="col-start-2 hidden gap-8 min-[56rem]:flex">
        {nav.items.map((item) => (
          <NavAnchor
            key={item.name}
            href={to(item.href)}
            aria-current={current === item.href ? "location" : undefined}
            className="bar-link"
          >
            {item.name}
          </NavAnchor>
        ))}
      </nav>

      <div className="col-start-3 flex items-center gap-6 justify-self-end min-[56rem]:gap-8">
        <Link
          href={switchHref}
          lang={nav.switchTo.lang}
          hrefLang={nav.switchTo.lang}
          title={nav.switchTo.title}
          className="bar-link"
        >
          {nav.switchTo.label}
        </Link>
        <a href={CV_URL} download className="bar-link hidden min-[56rem]:block">
          {nav.cv}
        </a>
        <button
          type="button"
          className="bar-link min-[56rem]:hidden"
          aria-haspopup="dialog"
          onClick={() => menu.current?.showModal()}
        >
          {nav.menu}
        </button>
      </div>

      <dialog
        ref={menu}
        aria-label={nav.main}
        data-lenis-prevent
        className="menu room"
        onClick={(e) => (e.target as Element).closest("a") && menu.current?.close()}
      >
        <div className="flex items-center justify-between">
          <Mark />
          <button type="button" className="bar-link" onClick={() => menu.current?.close()}>
            {nav.closeMenu}
          </button>
        </div>
        <ul className="my-auto space-y-3">
          {nav.items.map((item) => (
            <li key={item.name}>
              <NavAnchor href={to(item.href)} className="menu-link more">
                {item.name}
              </NavAnchor>
            </li>
          ))}
        </ul>
        <div className="flex gap-7">
          <a href={CV_URL} download className="bar-link">
            {nav.cv}
          </a>
        </div>
      </dialog>
    </header>
  );
}
