import Link from "next/link";
import { ViewTransition } from "react";
import { ArrowRight } from "lucide-react";
import Architecture from "./Architecture";
import AssistantWidget from "./AssistantWidget";
import CodeBlock from "./CodeBlock";
import Contact, { Footer } from "./Contact";
import Cover from "./Cover";
import External from "./External";
import Motion from "./Motion";
import Navbar from "./Navbar";
import OnThisPage from "./OnThisPage";
import ProductShowcase, { Screen } from "./ProductShowcase";
import { casePath, caseStudies, type CaseStudy } from "../case-studies";
import { content, unbroken, type Lang } from "../content";
import { caseStructuredData } from "../lib/seo";

/** The page behind each featured project: what it is, how it was built and why that way. */
export default function CaseStudyPage({ lang, study }: { lang: Lang; study: CaseStudy }) {
  const t = content[lang];
  const home = lang === "ar" ? "/ar" : "/";
  const others = caseStudies[lang].filter((other) => other.slug !== study.slug);
  const [mainLink, ...otherLinks] = study.links;
  const isHealthyLife = study.slug === "healthylife-ai";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(caseStructuredData(lang, study)).replace(/</g, "\\u003c") }}
      />
      <Motion />
      <Navbar
        name={t.name}
        nav={t.nav}
        base={home}
        skipTo={study.sections[0].id}
        switchHref={casePath(lang === "ar" ? "en" : "ar", study.slug)}
      />
      <ViewTransition enter="page" exit="page" default="none">
        <main id="top">
          <article>
            <header className="case-head">
              <div className="wrap">
                <div className="case-top">
                  <div>
                    <nav aria-label={t.casePage.breadcrumb}>
                      <ol className="crumbs">
                        <li>
                          <Link href={home}>{t.casePage.home}</Link>
                        </li>
                        <li aria-hidden="true">/</li>
                        <li>
                          <Link href={`${home}#work`}>{t.work.title}</Link>
                        </li>
                        <li aria-hidden="true">/</li>
                        <li aria-current="page">{study.shortTitle}</li>
                      </ol>
                    </nav>
                    <h1 className="case-title">{unbroken(study.title)}</h1>
                    <p className="lead muted mt-5 max-w-[36em]">{study.lead}</p>
                    <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                      <External href={mainLink.url} className="btn" arrow>
                        {mainLink.label}
                      </External>
                      {otherLinks.map((link) => (
                        <External key={link.url} href={link.url}>
                          {link.label}
                        </External>
                      ))}
                    </div>
                  </div>
                  <div className="case-cover">
                    <Cover study={study} sizes="(min-width: 82rem) 41rem, (min-width: 64rem) 48vw, 94vw" eager />
                  </div>
                </div>

                <dl className="case-facts">
                  {study.facts.map((fact) => (
                    <div key={fact.label}>
                      <dt>{fact.label}</dt>
                      <dd>{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </header>

            <div className="screen deep">
              <div className="wrap">
                {isHealthyLife ? (
                  <ProductShowcase text={t.healthyLife.showcase} />
                ) : (
                  <Screen src={study.image.src} alt={study.image.alt} />
                )}
              </div>
            </div>

            <div className="sheet">
              <div className="wrap case-body">
                <OnThisPage
                  title={t.casePage.onThisPage}
                  sections={study.sections.map(({ id, heading }) => ({ id, heading }))}
                />

                <div className="space-y-16 md:space-y-20">
                  {study.sections.map((section, i) => (
                    <section key={section.id} aria-labelledby={section.id}>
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
                      {isHealthyLife && i === 0 && <Architecture text={t.healthyLife.architecture} />}
                    </section>
                  ))}
                </div>
              </div>
            </div>
          </article>

          <section aria-labelledby="more-projects" className="sheet sheet-mist sheet-last">
            <div className="wrap">
              <h2 id="more-projects" className="case-h2 mb-8">
                {t.casePage.more}
              </h2>
              <ul className="cards cards-3" data-reveal>
                {others.map((other) => {
                  const path = casePath(lang, other.slug);
                  return (
                    <li key={other.slug}>
                      <article className="card card-lift project h-full">
                        <Cover
                          study={other}
                          href={path}
                          travels={false}
                          sizes="(min-width: 82rem) 26rem, (min-width: 56rem) 32vw, 94vw"
                        />
                        <div className="project-body !flex-row items-center justify-between gap-4 !py-5">
                          <h3 className="h4">
                            <Link href={path}>{other.shortTitle}</Link>
                          </h3>
                          <ArrowRight aria-hidden="true" size={20} strokeWidth={2.4} className="arrow-on" />
                        </div>
                      </article>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>

          <Contact lang={lang} title={t.casePage.ctaTitle} text={t.casePage.ctaText} />
        </main>
      </ViewTransition>
      <Footer lang={lang} />
      <AssistantWidget lang={lang} t={t.assistant} />
    </>
  );
}

function Paragraphs({ items }: { items?: string[] }) {
  return items?.map((text) => (
    <p key={text} className="mt-5 max-w-[40em] text-[1.125rem]">
      {text}
    </p>
  ));
}
