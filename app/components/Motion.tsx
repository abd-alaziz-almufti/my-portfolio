"use client";

import { useEffect } from "react";

/**
 * The opening of the hero is CSS alone, so the animation library waits until the page is idle.
 * Without it, or with reduced motion, the page is complete and simply stands still.
 */
export default function Motion() {
  useEffect(() => {
    let stop = () => {};
    let left = false;
    const start = async () => {
      const { startMotion } = await import("../lib/motion");
      if (!left) stop = startMotion();
    };
    // Safari has no requestIdleCallback
    const idle = window.requestIdleCallback?.(start, { timeout: 1500 }) ?? window.setTimeout(start, 300);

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
      window.cancelIdleCallback?.(idle);
      window.clearTimeout(idle);
      document.removeEventListener("focusin", onFocus);
      stop();
    };
  }, []);

  return null;
}
