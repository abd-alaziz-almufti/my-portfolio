import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Cover from "./Cover";
import External from "./External";
import SectionHead from "./SectionHead";
import { casePath, getCaseStudy } from "../case-studies";
import { content, healthyLifeUrl, links, type Lang } from "../content";

/** The projects as cards: the one he runs first, then the others side by side. */
export default function Work({ lang }: { lang: Lang }) {
  const t = content[lang].work;
  const hl = content[lang].healthyLife;
  const hlStudy = getCaseStudy(lang, "healthylife-ai")!;
  const hlPath = casePath(lang, hlStudy.slug);
  const evidence = hl.facts[3];

  return (
    <section className="sheet" aria-labelledby="work">
      <div className="wrap">
        <SectionHead id="work" title={t.title} note={t.note} />
        <p className="legend">
          <span className="slip" aria-hidden="true" />
          {t.legend}
        </p>

        <article id="project-healthylife" className="card feature">
          <div className="feature-top">
            <Cover study={hlStudy} href={hlPath} sizes="(min-width: 82rem) 42rem, (min-width: 64rem) 50vw, 94vw" />
            <div className="feature-body">
              <p className="period">
                <span className="live" aria-hidden="true" />
                {content[lang].hero.liveChip}
              </p>
              <h3 className="feature-title mt-2">
                <Link href={hlPath}>HealthyLife AI</Link>
              </h3>
              <p className="mt-4">{hl.text}</p>
              <dl className="mini-facts mt-6">
                {hlStudy.facts
                  .filter((_, i) => i !== 2) // "live" is said above
                  .map((fact, i) => (
                    <div key={fact.label} className={i === 2 ? "col-span-2" : undefined}>
                      <dt>{fact.label}</dt>
                      <dd>{fact.value}</dd>
                    </div>
                  ))}
              </dl>
              <div className="mt-6 flex flex-wrap gap-3">
                <External href={healthyLifeUrl(lang)} className="btn" arrow>
                  {hl.visit}
                </External>
                <Link href={hlPath} className="btn btn-line">
                  {t.readCase}
                </Link>
              </div>
              <p className="mt-5 flex flex-wrap gap-x-6 gap-y-1">
                <External href={links.healthyLifeBackend}>{hlStudy.links[1].label}</External>
                <External href={links.healthyLifeFrontend}>{hlStudy.links[2].label}</External>
              </p>
            </div>
          </div>

          <div className="story">
            <div className="flex flex-col">
              <h4 className="h4">{hl.problemLabel}</h4>
              <p className="muted mt-2 mb-6">{hl.problem}</p>
              <dl className="mt-auto border-t border-line pt-4">
                <dt className="muted small">{evidence.label}</dt>
                <dd className="strong">{evidence.value}</dd>
              </dl>
            </div>
            <div className="deep">
              <h4 className="h4">{hl.builtLabel}</h4>
              <ul className="checks mt-3">
                {hl.built.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="h4">{hl.outcomeLabel}</h4>
              <p className="muted mt-2">{hl.outcome}</p>
              <h4 className="h4 mt-5">{hl.ownershipLabel}</h4>
              <p className="muted mt-2">{hl.ownership}</p>
            </div>
          </div>
        </article>

        <ul className="cards cards-3 mt-[var(--gap)]" data-reveal>
          {content[lang].projects.map((project) => {
            const study = getCaseStudy(lang, project.slug)!;
            const path = casePath(lang, project.slug);
            return (
              <li key={project.slug} id={project.id}>
                <article className="card card-lift project h-full">
                  <Cover study={study} href={path} sizes="(min-width: 82rem) 26rem, (min-width: 56rem) 32vw, 94vw" />
                  <div className="project-body">
                    <div className="flex flex-wrap items-center justify-between gap-x-4">
                      <h3 className="h3">
                        <Link href={path}>{study.shortTitle}</Link>
                      </h3>
                      {project.live && (
                        <p className="period">
                          <span className="live" aria-hidden="true" />
                          {project.live}
                        </p>
                      )}
                    </div>
                    <p className="muted mt-2">{project.summary}</p>
                    <dl className="mt-5 space-y-4">
                      <div className="behind">
                        <dt className="small">{t.highlightLabel}</dt>
                        <dd className="strong">{project.highlight}</dd>
                      </div>
                      <div>
                        <dt className="small muted">{t.roleLabel}</dt>
                        <dd className="strong">{project.role}</dd>
                      </div>
                    </dl>
                    <ul className="tags mt-4 mb-6" aria-label={t.techLabel}>
                      {project.tech.map((tech) => (
                        <li key={tech}>
                          <bdi>{tech}</bdi>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-line pt-4">
                      <Link href={path} className="more w-full">
                        {t.readCase}
                        <ArrowRight aria-hidden="true" size={18} strokeWidth={2.4} className="arrow-on" />
                      </Link>
                      {project.links.map((link) => (
                        <External key={link.url} href={link.url} className="link small">
                          {link.label}
                        </External>
                      ))}
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>

        <h3 className="h3 mt-[clamp(2.5rem,4.5vw,4rem)] mb-5">{t.alsoOnGitHub}</h3>
        <ul className="cards cards-2" data-reveal>
          {content[lang].moreWork.map((item) => (
            <li key={item.url}>
              <a href={item.url} target="_blank" rel="noopener noreferrer" className="card card-lift compact h-full">
                <span>
                  <span className="h4 block">{item.title}</span>
                  <span className="muted mt-1 block">{item.text}</span>
                </span>
                <ArrowUpRight aria-hidden="true" size={22} strokeWidth={2.2} className="arrow-up" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
