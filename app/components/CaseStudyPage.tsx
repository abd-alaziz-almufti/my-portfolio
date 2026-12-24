import Link from "next/link";
import Architecture from "./Architecture";
import AssistantWidget from "./AssistantWidget";
import CodeBlock from "./CodeBlock";
import CopyEmail from "./CopyEmail";
import MailLine from "./MailLine";
import Motion from "./Motion";
import Navbar from "./Navbar";
import ProductShowcase from "./ProductShowcase";
import Stage, { gel, Screen } from "./Stage";
import { casePath, caseStudies, type CaseStudy } from "../case-studies";
import { content, EMAIL, type Lang } from "../content";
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
      <main id="top">
        <article>
          {/* the project stands in the same room, under its own light */}
          <header className="case-head room grain" data-tone="dark" data-studio style={gel(study.slug)}>
            <div className="lamp" aria-hidden="true" data-lamp />
            <div className="case-intro">
              <nav aria-label={t.casePage.breadcrumb}>
                <ol className="flex flex-wrap items-baseline gap-x-2.5 text-[0.9375rem] text-[#d3d4da]">
                  <li>
                    <Link href={home} className="bar-link">
                      {t.casePage.home}
                    </Link>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li>
                    <Link href={`${home}#work`} className="bar-link">
                      {t.work.title}
                    </Link>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li aria-current="page">{study.shortTitle}</li>
                </ol>
              </nav>
              <h1 className="case-title">{study.title.replace("HealthyLife AI", "HealthyLife\u00a0AI")}</h1>
              <p className="case-lead">{study.lead}</p>
              <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
                <a href={mainLink.url} target="_blank" rel="noopener noreferrer" className="btn">
                  {mainLink.label}
                </a>
                {otherLinks.map((link) => (
                  <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" className="more">
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            {isHealthyLife ? (
              <ProductShowcase text={t.healthyLife.showcase} />
            ) : (
              <div className="case-screen">
                <div className="case-shot">
                  <Screen src={study.image.src} alt={study.image.alt} sizes="(min-width: 56rem) 80vw, 90vw" eager />
                </div>
              </div>
            )}
          </header>

          <div className="bg-shirt" data-tone="light">
            <dl className="mx-[var(--m)] grid gap-x-10 gap-y-6 border-b border-line py-10 sm:grid-cols-2 lg:grid-cols-4">
              {study.facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="muted text-[0.9375rem]">{fact.label}</dt>
                  <dd className="mt-1 font-medium">{fact.value}</dd>
                </div>
              ))}
            </dl>

            <div className="case-body">
              <nav aria-labelledby="on-this-page" className="hidden self-start lg:sticky lg:top-28 lg:block">
                <p id="on-this-page" className="font-medium">
                  {t.casePage.onThisPage}
                </p>
                <ul className="muted mt-4 space-y-2.5 text-balance text-[0.9375rem] leading-snug">
                  {study.sections.map((section) => (
                    <li key={section.id}>
                      <a href={`#${section.id}`} className="transition-colors hover:text-room">
                        {section.heading}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="space-y-16 md:space-y-20">
                {study.sections.map((section, i) => (
                  <section key={section.id} aria-labelledby={section.id}>
                    <h2 id={section.id} className="case-h2">
                      {section.heading}
                    </h2>
                    <Paragraphs items={section.body} />
                    {section.points && (
                      <dl className="mt-7 max-w-[46em]">
                        {section.points.map((point) => (
                          <div key={point.lead} className="border-t border-line py-5">
                            <dt className="font-medium">{point.lead}</dt>
                            <dd className="muted mt-1">{point.text}</dd>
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

        <section aria-labelledby="more-projects" className="bg-shirt" data-tone="light">
          <h2 id="more-projects" className="case-h2 px-[var(--m)] pb-10">
            {t.casePage.more}
          </h2>
          <ul className="wall wall-3" data-tone="dark">
            {others.map((other) => (
              <Stage
                key={other.slug}
                slug={other.slug}
                href={casePath(lang, other.slug)}
                image={other.image.src}
                alt=""
                sizes="(min-width: 56rem) 27vw, 80vw"
              >
                <h3 className="more">{other.shortTitle}</h3>
              </Stage>
            ))}
          </ul>
        </section>

        <section aria-labelledby="contact" className="contact !min-h-0 !static room" data-tone="dark">
          <div>
            <h2 id="contact">{t.casePage.ctaTitle}</h2>
            <p className="mt-5 max-w-[34em] text-lg text-[#e2e3e8]">{t.casePage.ctaText}</p>
          </div>
          <div>
            <MailLine href={`mailto:${EMAIL}?subject=${encodeURIComponent(t.hero.ctaSubject)}`} />
            <div className="mt-6 text-[0.9375rem]">
              <CopyEmail email={EMAIL} label={t.contact.copy} done={t.contact.copied} />
            </div>
            <p className="mt-8 text-sm text-[#a9abb4]">{t.footer}</p>
          </div>
        </section>
      </main>
      <AssistantWidget lang={lang} t={t.assistant} />
    </>
  );
}

function Paragraphs({ items }: { items?: string[] }) {
  return items?.map((text) => (
    <p key={text} className="mt-5 max-w-[38em] text-lg">
      {text}
    </p>
  ));
}
