/**
 * A section heading whose stroke runs to the edge. A tatweel (ـ) in the text marks where an
 * Arabic word stretches: its two parts move apart and the stroke fills the space between them.
 * The parts are drawn by CSS, so search engines and screen readers get the whole word once.
 */
export default function StretchHeading({ id, text }: { id: string; text: string }) {
  const [first, last] = text.split("ـ");
  if (last === undefined) {
    return (
      <h2 id={id} className="stretch" data-stretch>
        {text}
        <span aria-hidden="true" className="stretch-bar" />
      </h2>
    );
  }
  return (
    <h2 id={id} className="stretch" data-stretch>
      <span className="sr-only">{first + last}</span>
      <span aria-hidden="true" data-part={`${first}\u200d`} />
      <span aria-hidden="true" className="stretch-bar" />
      <span aria-hidden="true" data-part={`\u200d${last}`} data-stretch-end />
    </h2>
  );
}
