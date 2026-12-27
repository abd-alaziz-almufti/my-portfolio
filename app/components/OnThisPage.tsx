"use client";

import { useReading } from "../lib/useReading";

/** The sections of a project page, with the one being read marked. */
export default function OnThisPage({ title, sections }: { title: string; sections: { id: string; heading: string }[] }) {
  const current = useReading(sections.map((section) => section.id));
  return (
    <nav aria-labelledby="on-this-page" className="toc hidden self-start lg:sticky lg:top-28 lg:block">
      <p id="on-this-page" className="h4 mb-3">
        {title}
      </p>
      <ul>
        {sections.map((section) => (
          <li key={section.id}>
            <a href={`#${section.id}`} aria-current={current === section.id ? "location" : undefined}>
              {section.heading}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
