import type { ReactNode } from "react";
import CodeBlock from "./CodeBlock";
import External from "./External";
import type { CaseSection } from "../case-studies";

/** One section of a project or service page: words, then points, then a piece of code. */
export default function Section({ section, children }: { section: CaseSection; children?: ReactNode }) {
  return (
    <section aria-labelledby={section.id}>
      <h2 id={section.id} className="case-h2">
        {section.heading}
      </h2>
      <Paragraphs items={section.body} />
      {section.points && (
        <dl className="mt-7 grid max-w-[52rem] gap-3">
          {section.points.map((point) => (
            <div key={point.lead} className="point">
              <dt className="h4">{point.lead}</dt>
              <dd className="muted mt-1.5">{point.text}</dd>
            </div>
          ))}
        </dl>
      )}
      {section.code && (
        <div className="mt-8 max-w-[52rem]">
          <CodeBlock {...section.code} />
        </div>
      )}
      <Paragraphs items={section.after} />
      {section.link && (
        <p className="mt-5">
          <External href={section.link.url} arrow>
            {section.link.label}
          </External>
        </p>
      )}
      {children}
    </section>
  );
}

function Paragraphs({ items }: { items?: string[] }) {
  return items?.map((text) => (
    <p key={text} className="mt-5 max-w-[40em] text-[1.125rem]">
      {text}
    </p>
  ));
}
