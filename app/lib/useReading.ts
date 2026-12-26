import { useEffect, useState } from "react";

/** The id of the section being read: the last one whose top has passed the reading line. */
export function useReading(ids: string[]) {
  const [current, setCurrent] = useState("");
  const list = ids.join(" ");

  useEffect(() => {
    if (!list) return;
    const sections = list.split(" ");
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
      const passed = sections.findLast(
        (id) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= line,
      );
      setCurrent(atEnd ? sections[sections.length - 1] : (passed ?? ""));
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
  }, [list]);

  return current;
}
