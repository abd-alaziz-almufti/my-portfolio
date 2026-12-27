import { ViewTransition } from "react";
import Architecture from "./Architecture";
import AssistantWidget from "./AssistantWidget";
import Contact, { Footer } from "./Contact";
import Cover from "./Cover";
import Crumbs from "./Crumbs";
import External from "./External";
import Motion from "./Motion";
import Navbar from "./Navbar";
import OnThisPage from "./OnThisPage";
import ProductShowcase, { Screen } from "./ProductShowcase";
import ProjectCards from "./ProjectCards";
import Section from "./Section";
import { casePath, caseStudies, type CaseStudy } from "../case-studies";
import { content, unbroken, type Lang } from "../content";
import { caseStructuredData, jsonLd } from "../lib/seo";

/** The page behind each featured project: what it is, how it was built and why that way. */
export default function CaseStudyPage({ lang, study }: { lang: Lang; study: CaseStudy }) {
  const t = content[lang];
  const home = lang === "ar" ? "/ar" : "/";
  const others = caseStudies[lang].filter((other) => other.slug !== study.slug);
  const [mainLink, ...otherLinks] = study.links;
  const isHealthyLife = study.slug === "healthylife-ai";

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(caseStructuredData(lang, study)) }} />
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
                    <Crumbs
                      label={t.casePage.breadcrumb}
                      trail={[
                        { name: t.casePage.home, href: home },
                        { name: t.work.title, href: `${home}#work` },
                      ]}
                      here={study.shortTitle}
                    />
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
                    <Section key={section.id} section={section}>
                      {isHealthyLife && i === 0 && <Architecture text={t.healthyLife.architecture} />}
                    </Section>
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
              <ProjectCards
                lang={lang}
                studies={others}
                className="cards-3"
                sizes="(min-width: 82rem) 26rem, (min-width: 56rem) 32vw, 94vw"
              />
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
