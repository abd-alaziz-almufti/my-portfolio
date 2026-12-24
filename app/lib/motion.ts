import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const all = (selector: string) => Array.from(document.querySelectorAll<HTMLElement>(selector));

/** Room left above a section when a link scrolls to it. */
const HEADROOM = 72;

/** Lenis smooths the scroll, GSAP's ticker drives Lenis, and ScrollTrigger follows it. */
function smoothScroll() {
  const lenis = new Lenis({ lerp: 0.11 });
  const tick = (time: number) => lenis.raf(time * 1000);
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  const onClick = (event: MouseEvent) => {
    const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
    const id = link?.getAttribute("href")?.slice(1);
    const target = id ? document.getElementById(id) : null;
    if (!target || event.defaultPrevented || event.metaKey || event.ctrlKey) return;
    event.preventDefault();
    lenis.scrollTo(id === "top" ? 0 : target.getBoundingClientRect().top + window.scrollY - HEADROOM, {
      duration: 1.3,
    });
    history.pushState(null, "", `#${id}`);
    // the keyboard continues from the section, as it would after a normal jump
    target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  };
  document.addEventListener("click", onClick);

  return () => {
    document.removeEventListener("click", onClick);
    gsap.ticker.remove(tick);
    lenis.destroy();
  };
}

/** Leaving the hero, the two halves of the name drift apart as the page slides over him. */
function leaveHero() {
  const hero = document.querySelector<HTMLElement>(".hero");
  if (!hero) return;
  const scrollTrigger = { trigger: hero, start: "top top", end: "bottom top", scrub: true, invalidateOnRefresh: true };
  const drift = () => hero.offsetHeight * 0.06;
  gsap.to(".name-row-1", { x: drift, ease: "none", scrollTrigger });
  gsap.to(".name-row-2", { x: () => -drift(), ease: "none", scrollTrigger });
  gsap.to(".portrait", { yPercent: 5, ease: "none", scrollTrigger });
}

/** Section headings stretch open when they are reached. */
function stretchHeadings() {
  const direction = document.documentElement.dir === "rtl" ? 1 : -1;
  all("[data-stretch]").forEach((heading) => {
    const line = heading.querySelector<HTMLElement>(".stretch-bar");
    const end = heading.querySelector("[data-stretch-end]");
    if (!line) return;
    const timeline = gsap.timeline({
      defaults: { duration: 1.5, ease: "expo.out" },
      scrollTrigger: { trigger: heading, start: "top 86%", once: true },
    });
    timeline.from(line, { scaleX: 0 }, 0);
    // in Arabic the last letters travel with the end of the stroke
    if (end) timeline.from(end, { x: line.offsetWidth * direction }, 0);
  });
}

/** Each product's light comes on, and its screen steps forward. */
function lightStages() {
  all(".stage").forEach((stage) => {
    const scrollTrigger = { trigger: stage, start: "top 78%", once: true };
    gsap.from(stage.querySelector(".lamp"), { opacity: 0, duration: 1.6, ease: "power2.out", scrollTrigger });
    gsap.from(stage.querySelector(".stage-shot"), {
      y: 36,
      duration: 1.3,
      ease: "power3.out",
      clearProps: "transform",
      scrollTrigger,
    });
  });
}

/** Numbers count up once. */
function countUp() {
  all("[data-count]").forEach((el) => {
    const text = el.textContent ?? "";
    const suffix = text.replace(/[\d,]/g, "");
    const counter = { value: 0 };
    gsap.to(counter, {
      value: Number(text.replace(/\D/g, "")),
      duration: 1.4,
      ease: "power2.out",
      scrollTrigger: { trigger: el, start: "top 90%", once: true },
      onUpdate: () => {
        el.textContent = Math.round(counter.value).toLocaleString("en-US") + suffix;
      },
    });
  });
}

/** The light follows the pointer. In the hero, the photo and the name also shift against each other. */
function followPointer() {
  const cleanups = all("[data-studio]").map((room) => {
    const mover = (selector: string, property: "x" | "y") => {
      const target = room.querySelector(selector);
      return target ? gsap.quickTo(target, property, { duration: 1.4, ease: "power3.out" }) : () => {};
    };
    const lampX = mover("[data-lamp]", "x");
    const lampY = mover("[data-lamp]", "y");
    const nameX = mover(".name", "x");
    const photoX = mover(".portrait img", "x");
    const onMove = (event: PointerEvent) => {
      const box = room.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width - 0.5;
      const y = (event.clientY - box.top) / box.height - 0.5;
      lampX(x * box.width * 0.42);
      lampY(y * box.height * 0.3);
      nameX(x * -18);
      photoX(x * 12);
    };
    const onLeave = () => [lampX, lampY, nameX, photoX].forEach((set) => set(0));
    room.addEventListener("pointermove", onMove);
    room.addEventListener("pointerleave", onLeave);
    return () => {
      room.removeEventListener("pointermove", onMove);
      room.removeEventListener("pointerleave", onLeave);
    };
  });
  return () => cleanups.forEach((stop) => stop());
}

/** Starts everything that moves after the first paint, and returns a function that undoes it. */
export function startMotion() {
  const media = gsap.matchMedia();

  media.add("(prefers-reduced-motion: no-preference)", () => {
    ScrollTrigger.config({ ignoreMobileResize: true });
    const stopScroll = smoothScroll();
    leaveHero();
    stretchHeadings();
    lightStages();
    countUp();

    const refresh = () => ScrollTrigger.refresh();
    const folds = all("details");
    folds.forEach((fold) => fold.addEventListener("toggle", refresh));
    return () => {
      folds.forEach((fold) => fold.removeEventListener("toggle", refresh));
      stopScroll();
    };
  });

  media.add("(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)", followPointer);

  return () => media.revert();
}
