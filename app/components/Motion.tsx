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
    return () => {
      left = true;
      sleep();
      stop();
    };
  }, []);

  return null;
}
