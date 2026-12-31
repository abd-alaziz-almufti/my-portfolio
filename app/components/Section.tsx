import type { ReactNode } from "react";
import CodeBlock from "./CodeBlock";
import External from "./External";
import Picture from "./Picture";
import type { CaseSection } from "../case-studies";

/** One section of a project or service page: words, pictures, points, then a piece of code. */
export default function Section({ section, children }: { section: CaseSection; children?: ReactNode }) {
  const pictures = section.pictures ?? [];
  const sideBySide = pictures.length > 1;

  return (
    <section aria-labelledby={section.id}>
      <h2 id={section.id} className="case-h2">
        {section.heading}
      </h2>
      <Paragraphs items={section.body} />
      {pictures.length > 0 && (
        <div className="figures">
          {pictures.map((picture) => (
            <figure key={picture.src}>
              <div className="figure-picture" style={{ backgroundColor: picture.color }}>
                <Picture
                  picture={picture}
                  sizes={
                    sideBySide
                      ? "(min-width: 64rem) 26rem, (min-width: 40rem) 46vw, 94vw"
                      : "(min-width: 72rem) 52rem, (min-width: 64rem) 64vw, 94vw"
                  }
                />
              </div>
              <figcaption>{picture.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}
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
