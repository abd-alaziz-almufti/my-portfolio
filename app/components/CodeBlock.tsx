/** A short excerpt from a real repository. Always left to right, also on the Arabic pages. */
export default function CodeBlock({ file, text }: { file: string; text: string }) {
  return (
    <figure dir="ltr" className="overflow-hidden bg-room text-left text-shirt">
      <figcaption className="px-5 pt-4 text-sm text-[#a9abb4]">
        <bdi>{file}</bdi>
      </figcaption>
      {/* focusable, so it can also be scrolled sideways with the keyboard */}
      <pre
        tabIndex={0}
        role="region"
        aria-label={file}
        className="overflow-x-auto p-5 font-mono text-[13px] font-normal leading-6 focus-visible:-outline-offset-2"
      >
        <code>
          {text.split("\n").map((line, i) => (
            <span key={i} className={line.trimStart().startsWith("//") ? "text-[#a9abb4]" : undefined}>
              {line}
              {"\n"}
            </span>
          ))}
        </code>
      </pre>
    </figure>
  );
}
