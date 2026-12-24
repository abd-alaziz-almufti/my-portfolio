import { AIN, BOX, FIRST, SECOND, STROKE } from "../lettering";

const box = (left: number, width: number) => `${left} ${BOX.top} ${width} ${BOX.height}`;

function Half({ part, className }: { part: typeof FIRST | typeof SECOND; className: string }) {
  return (
    <svg viewBox={box(part.left, part.width)} className={className} focusable="false">
      <path d={part.path} fill="currentColor" />
    </svg>
  );
}

/** The kashida. Same drawing box as the letters, so it meets them exactly at any size. */
function Stroke() {
  return (
    <span className="kashida">
      <svg viewBox={box(0, 100)} preserveAspectRatio="none" focusable="false">
        <rect x="0" y={-STROKE} width="100" height={STROKE} fill="currentColor" />
      </svg>
      <span className="glint" />
    </span>
  );
}

/**
 * عبدالعزيز as one long word. On wide screens the stroke runs straight behind him;
 * on tall screens it leaves on one side and comes back on the other.
 * Decorative: the page's heading carries the name as text.
 */
export function Name() {
  return (
    <div className="name" aria-hidden="true">
      <div className="name-row name-row-1">
        <Half part={FIRST} className="name-first" />
        <Stroke />
      </div>
      <div className="name-row name-row-2">
        <Stroke />
        <Half part={SECOND} className="name-second" />
      </div>
    </div>
  );
}

/** ع with its connecting stroke, the site's mark. The stroke grows on hover. */
export function Mark({ className = "" }: { className?: string }) {
  return (
    <span className={`mark ${className}`} aria-hidden="true">
      <svg viewBox={`0 -470 ${AIN.width} 470`} focusable="false">
        <path d={AIN.path} fill="currentColor" />
      </svg>
      <svg viewBox="0 -470 100 470" preserveAspectRatio="none" focusable="false" className="mark-stroke">
        <rect x="0" y={-STROKE} width="100" height={STROKE} fill="currentColor" />
      </svg>
    </span>
  );
}
