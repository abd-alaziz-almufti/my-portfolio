/** A short excerpt from a real repository. Always left to right, also on the Arabic pages. */
export default function CodeBlock({ file, text }: { file: string; text: string }) {
  return (
    <figure dir="ltr" className="panel-dark overflow-hidden rounded-2xl text-left text-snow">
      <figcaption className="border-b border-white/10 px-5 py-3 text-sm text-white/65">
        <bdi>{file}</bdi>
      </figcaption>
      {/* focusable, so it can also be scrolled sideways with the keyboard */}
      <pre
        tabIndex={0}
        aria-label={file}
        className="overflow-x-auto p-5 font-mono text-[13px] leading-6 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-mint"
      >
        <code>
          {text.split("\n").map((line, i) => (
            <span key={i} className={line.trimStart().startsWith("//") ? "text-mint/80" : undefined}>
              {line}
              {"\n"}
            </span>
          ))}
        </code>
      </pre>
    </figure>
  );
}
