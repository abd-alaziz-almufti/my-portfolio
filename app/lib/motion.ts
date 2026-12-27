import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const all = (selector: string) => Array.from(document.querySelectorAll<HTMLElement>(selector));

/** Room left above a section when a link scrolls to it, for the header that floats there. */
const HEADROOM = 104;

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

/**
 * The doorway is deep: he hangs back while the page scrolls past, and the layers shift against
 * each other as the pointer moves. The CSS decides how far each layer goes; this only sets
 * --leave (0 to 1) and --px, --py (-0.5 to 0.5).
 */
function doorway() {
  const door = document.querySelector<HTMLElement>("[data-door]");
  const hero = door?.closest<HTMLElement>(".hero");
  if (!door || !hero) return () => {};

  gsap.to(door, {
    "--leave": 1,
    ease: "none",
    scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true },
  });

  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return () => {};
  const lean = { x: 0, y: 0 };
  const move = (axis: "x" | "y") =>
    gsap.quickTo(lean, axis, {
      duration: 1.2,
      ease: "power3.out",
      onUpdate: () => door.style.setProperty(`--p${axis}`, lean[axis].toFixed(3)),
    });
  const toX = move("x");
  const toY = move("y");
  const onMove = (event: PointerEvent) => {
    const box = hero.getBoundingClientRect();
    toX((event.clientX - box.left) / box.width - 0.5);
    toY((event.clientY - box.top) / box.height - 0.5);
  };
  const onLeave = () => [toX, toY].forEach((to) => to(0));
  hero.addEventListener("pointermove", onMove);
  hero.addEventListener("pointerleave", onLeave);
  return () => {
    hero.removeEventListener("pointermove", onMove);
    hero.removeEventListener("pointerleave", onLeave);
  };
}

/** Cards arrive one after the other. Those already on the screen stay as they are. */
function dealCards() {
  all("[data-reveal]").forEach((group) => {
    if (group.getBoundingClientRect().top < window.innerHeight) return;
    gsap.from(group.children, {
      y: 56,
      opacity: 0,
      duration: 1.1,
      ease: "power3.out",
      stagger: 0.09,
      clearProps: "transform,opacity",
      scrollTrigger: { trigger: group, start: "top 86%", once: true },
    });
  });
}

/** The line beside the jobs fills as they are read. */
function fillTimeline() {
  const list = document.querySelector<HTMLElement>("[data-timeline]");
  if (!list) return;
  gsap.to(list, {
    "--read": 1,
    ease: "none",
    scrollTrigger: { trigger: list, start: "top 65%", end: "bottom 65%", scrub: true },
  });
}

/**
 * The pictures beside the habits act out their story once when they come into view, and again
 * under the pointer. Then they rest, so nothing keeps moving beside what is being read.
 */
function playHabits() {
  const cards = all(".habit");
  const play = async (card: HTMLElement) => {
    if (card.hasAttribute("data-plays")) return;
    card.setAttribute("data-plays", "");
    await Promise.allSettled(card.getAnimations({ subtree: true }).map((animation) => animation.finished));
    card.removeAttribute("data-plays");
  };
  const onPointer = (event: PointerEvent) => play(event.currentTarget as HTMLElement);
  cards.forEach((card) => {
    const enter = () => play(card);
    ScrollTrigger.create({ trigger: card, start: "top 75%", onEnter: enter, onEnterBack: enter });
    card.addEventListener("pointerenter", onPointer);
  });
  return () => cards.forEach((card) => card.removeEventListener("pointerenter", onPointer));
}

/** Starts everything that moves after the first paint, and returns a function that undoes it. */
export function startMotion() {
  const media = gsap.matchMedia();
  media.add("(prefers-reduced-motion: no-preference)", () => {
    ScrollTrigger.config({ ignoreMobileResize: true });
    const stops = [smoothScroll(), doorway(), playHabits()];
    dealCards();
    fillTimeline();
    return () => stops.forEach((stop) => stop());
  });
  return () => media.revert();
}
