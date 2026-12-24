"use client";

import { useEffect } from "react";

/** The first sign that somebody is moving through the page. */
const WAKE = ["pointermove", "touchstart", "wheel", "scroll", "keydown"] as const;

/**
 * The opening of the hero is CSS alone, so the animation library can wait for the first move
 * and the page costs less to open. Without it, or with reduced motion, the page is complete
 * and simply stands still.
 */
export default function Motion() {
  useEffect(() => {
    let stop = () => {};
    let left = false;
    const sleep = () => WAKE.forEach((type) => window.removeEventListener(type, wake));
    const wake = async () => {
      sleep();
      const { startMotion } = await import("../lib/motion");
      if (!left) stop = startMotion();
    };
    WAKE.forEach((type) => window.addEventListener(type, wake, { passive: true }));

    // The hero and the contact section stand still behind the page, so a link that takes
    // the keyboard focus there may be covered. Scroll to its end of the page to uncover it.
    const onFocus = (event: FocusEvent) => {
      const target = event.target as Element;
      if (!target.matches(":focus-visible")) return;
      if (target.closest(".hero") && window.scrollY > window.innerHeight * 0.3) window.scrollTo({ top: 0 });
      if (target.closest(".contact")) window.scrollTo({ top: document.documentElement.scrollHeight });
    };
    document.addEventListener("focusin", onFocus);

    return () => {
      left = true;
      sleep();
      stop();
      document.removeEventListener("focusin", onFocus);
    };
  }, []);

  return null;
}
