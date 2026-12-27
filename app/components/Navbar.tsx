"use client";

import Link from "next/link";
import { useEffect, useRef, type CSSProperties, type ElementType } from "react";
import { Download, Menu, X } from "lucide-react";
import { CV_URL, type Content } from "../content";
import { useReading } from "../lib/useReading";
import Logo from "./Logo";

type Nav = Content["nav"];

/**
 * `base` is the home page this bar links back to. Leave it out on the home page itself,
 * where the links are plain in-page anchors that Motion can take over.
 */
export default function Navbar({
  name,
  nav,
  base,
  skipTo = "about",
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
  const marker = useRef<HTMLSpanElement>(null);
  const menu = useRef<HTMLDialogElement>(null);
  const reading = useReading(base ? [] : nav.items.map((item) => item.href.slice(1)));
  const current = reading && `#${reading}`;
  const to = (href: string) => (base ? `${base}${href}` : href);
  const NavAnchor: ElementType = base ? Link : "a";

  // The bar gets its surface once the page moves under it.
  useEffect(() => {
    const update = () => bar.current?.toggleAttribute("data-solid", window.scrollY > 16);
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => window.removeEventListener("scroll", update);
  }, []);

  // One marker for all the links: slide it under the current one.
  useEffect(() => {
    const place = () => {
      const el = marker.current;
      const link = el?.parentElement?.querySelector<HTMLElement>("[aria-current]");
      el?.toggleAttribute("data-on", Boolean(link));
      if (!el || !link) return;
      const padding = parseFloat(getComputedStyle(link).paddingInlineStart);
      el.style.setProperty("--x", `${link.offsetLeft + padding}px`);
      el.style.setProperty("--w", `${link.offsetWidth - 2 * padding}px`);
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [current]);

  // The menu is for small screens; close it when the window grows past them.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 68rem)");
    const close = () => menu.current?.close();
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, []);

  const languageLink = (className: string) => (
    // The other language opens at the section being read. Its pages have their own root layout,
    // so this is always a new document, and a plain link gets there without asking twice.
    <a
      href={`${switchHref}${current}`}
      lang={nav.switchTo.lang}
      hrefLang={nav.switchTo.lang}
      title={nav.switchTo.title}
      className={className}
    >
      {nav.switchTo.label}
    </a>
  );

  return (
    <header ref={bar} className="bar">
      <a href={`#${skipTo}`} className="skip">
        {nav.skip}
      </a>
      <div className="bar-in">
        <NavAnchor href={base ?? "#top"} className="brand" aria-label={name}>
          <Logo />
          <span className="max-[23.5rem]:hidden">{name}</span>
        </NavAnchor>

        <nav aria-label={nav.main} className="bar-nav">
          {nav.items.map((item) => (
            <NavAnchor
              key={item.href}
              href={to(item.href)}
              aria-current={current === item.href ? "location" : undefined}
              className="bar-link"
            >
              {item.name}
            </NavAnchor>
          ))}
          <span ref={marker} className="bar-mark" aria-hidden="true" />
        </nav>

        {languageLink("bar-switch")}
        <a href={CV_URL} download className="btn bar-cv">
          {nav.cv}
          <Download aria-hidden="true" size={16} strokeWidth={2.4} />
        </a>
        <button
          type="button"
          className="btn bar-menu cursor-pointer !px-3"
          aria-haspopup="dialog"
          aria-label={nav.menu}
          onClick={() => menu.current?.showModal()}
        >
          <Menu aria-hidden="true" size={20} strokeWidth={2.4} />
        </button>
      </div>

      <dialog
        ref={menu}
        aria-label={nav.main}
        data-lenis-prevent
        className="menu"
        onClick={(e) => (e.target as Element).closest("a") && menu.current?.close()}
      >
        <div className="flex items-center justify-between">
          <span className="brand">
            <Logo />
            {name}
          </span>
          <button
            type="button"
            className="grid h-11 w-11 cursor-pointer place-items-center rounded-2xl bg-raised"
            aria-label={nav.closeMenu}
            onClick={() => menu.current?.close()}
          >
            <X aria-hidden="true" size={20} strokeWidth={2.4} />
          </button>
        </div>
        <ul className="my-auto py-6">
          {nav.items.map((item, i) => (
            <li key={item.href} style={{ "--i": i } as CSSProperties}>
              <NavAnchor href={to(item.href)} className="menu-link">
                {item.name}
                <span className="slip text-[0.6em]" aria-hidden="true" />
              </NavAnchor>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-3">
          <a href={CV_URL} download className="btn btn-warm flex-1">
            {nav.cv}
            <Download aria-hidden="true" size={17} strokeWidth={2.4} />
          </a>
          {languageLink("btn btn-line flex-1")}
        </div>
      </dialog>
    </header>
  );
}
