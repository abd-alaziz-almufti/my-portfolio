/** Drawn on a 64 grid. app/icon.svg holds the same outlines. */
const LOGO = {
  front:
    "M6.37 54.97Q6 56 7.1 56H19.9Q21 56 21.37 54.97L37.91 9.03Q38.28 8 37.18 8H24.38Q23.28 8 22.91 9.03Z",
  back: "M34.69 23.89Q34.31 24.92 34.69 25.96L38.47 36.47Q38.84 37.5 37.74 37.5H30.89Q29.79 37.5 29.41 38.53L26.92 45.47Q26.55 46.5 27.65 46.5H40.98Q42.08 46.5 42.45 47.53L45.13 54.97Q45.5 56 46.6 56H56.4Q57.5 56 57.13 54.97L42.75 15.03Q42.38 14 41.28 14H39.35Q38.25 14 37.87 15.03Z",
};

/** The mark: an A in two layers. The front sheet stands because of the support behind it. */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="5 7 54 50" className={`logo ${className}`} aria-hidden="true" focusable="false">
      <path className="logo-back" d={LOGO.back} />
      <path className="logo-front" d={LOGO.front} />
    </svg>
  );
}
