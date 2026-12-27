import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Cover from "./Cover";
import { casePath, type CaseStudy } from "../case-studies";
import type { Lang } from "../content";

/** Projects as a picture and a name, for pages that are about something else. */
export default function ProjectCards({
  lang,
  studies,
  className,
  sizes,
}: {
  lang: Lang;
  studies: CaseStudy[];
  className: string;
  sizes: string;
}) {
  return (
    <ul className={`cards ${className}`} data-reveal>
      {studies.map((study) => {
        const path = casePath(lang, study.slug);
        return (
          <li key={study.slug}>
            <article className="card card-lift project h-full">
              <Cover study={study} href={path} travels={false} sizes={sizes} />
              <div className="project-body !flex-row items-center justify-between gap-4 !py-5">
                <h3 className="h4">
                  <Link href={path}>{study.shortTitle}</Link>
                </h3>
                <ArrowRight aria-hidden="true" size={20} strokeWidth={2.4} className="arrow-on" />
              </div>
            </article>
          </li>
        );
      })}
    </ul>
  );
}
