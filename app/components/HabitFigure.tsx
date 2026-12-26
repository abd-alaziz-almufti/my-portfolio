import type { CSSProperties, ReactNode } from "react";

const LINE = { fill: "none", stroke: "#5f8b96", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const TILE = { fill: "#13404c", stroke: "#5f8b96", strokeWidth: 2 } as const;
const APRICOT = "#ffb27d";
const LIGHT = "#eef5f5";
const DARK = "#0c2a33";

/** A request on its way. `run` is how far it travels, `wait` when it leaves. */
function Runner({ x, y, run, wait = 0 }: { x: number; y: number; run: number; wait?: number }) {
  const style = { "--run": `${run}px`, "--wait": `${wait}s` } as CSSProperties;
  return <circle cx={x} cy={y} r="6" fill={LIGHT} className="runner" style={style} />;
}

/** Turned back in Arabic, where the whole figure is mirrored. */
function Tick({ x, y }: { x: number; y: number }) {
  return (
    <path
      d={`M${x - 7} ${y}l5 5.5 9-11`}
      className="unflip"
      fill="none"
      stroke={DARK}
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

const figures: ReactNode[] = [
  // three customers, three lanes, three places to land
  <>
    <path d="M86 61.5H218M86 108.5H218" {...LINE} strokeDasharray="1 8" />
    {[38, 85, 132].map((y, i) => (
      <g key={y}>
        <path d={`M62 ${y}H248`} {...LINE} />
        <rect x="28" y={y - 17} width="34" height="34" rx="10" {...TILE} />
        <circle cx="45" cy={y} r="5" fill={LIGHT} opacity={0.4 + i * 0.3} />
      </g>
    ))}
    <rect x="236" y="13" width="96" height="144" rx="20" fill={APRICOT} />
    {[38, 85, 132].map((y, i) => (
      <g key={y}>
        <rect x="248" y={y - 16} width="72" height="32" rx="9" fill={DARK} />
        <circle cx="306" cy={y} r="5" fill={LIGHT} opacity={0.4 + i * 0.3} />
      </g>
    ))}
    {[38, 85, 132].map((y, i) => (
      <Runner key={y} x={62} y={y} run={206} wait={i * 0.6} />
    ))}
  </>,
  // the first way is broken, the second one was planned for
  <>
    <path d="M62 85H148L198 38H296" {...LINE} strokeDasharray="1 8" />
    <path d="M62 85H148L198 132H296" {...LINE} stroke={APRICOT} strokeWidth="3" />
    <rect x="28" y="68" width="34" height="34" rx="10" {...TILE} />
    <circle cx="45" cy="85" r="5" fill={LIGHT} />
    <circle cx="238" cy="38" r="17" fill="#13404c" stroke="#5f8b96" strokeWidth="2" />
    <path d="m231 31 14 14m0-14-14 14" {...LINE} stroke={LIGHT} strokeWidth="3" />
    <rect x="296" y="21" width="34" height="34" rx="10" {...TILE} />
    <rect x="296" y="115" width="34" height="34" rx="10" fill={APRICOT} />
    <Tick x={313} y={132} />
    <circle cx="62" cy="85" r="6" fill={LIGHT} className="runner-fork" />
  </>,
  // everything changes hands: the code, the tests, the docs
  <>
    <path d="M112 85H238" {...LINE} strokeDasharray="1 8" />
    <rect x="28" y="33" width="84" height="104" rx="18" {...TILE} />
    <rect x="238" y="25" width="96" height="120" rx="20" fill={APRICOT} />
    {[57, 85, 113].map((y) => (
      <g key={y}>
        <rect x="44" y={y - 4} width="52" height="8" rx="4" fill="#2b5a66" />
        <rect x="252" y={y - 11} width="68" height="22" rx="8" fill="#fff3e8" />
        <Tick x={306} y={y} />
        <rect x="260" y={y - 3} width="28" height="6" rx="3" fill={DARK} opacity="0.35" />
      </g>
    ))}
    {[0, 1, 2].map((i) => (
      <Runner key={i} x={112} y={85} run={126} wait={i * 0.8} />
    ))}
  </>,
];

/** A small working picture for each of the three habits, in the order the text gives them. */
export default function HabitFigure({ index }: { index: number }) {
  return (
    <svg viewBox="0 0 360 170" className="habit-figure" aria-hidden="true" focusable="false">
      <g className="flip">{figures[index]}</g>
    </svg>
  );
}
