import Image from "next/image";
import Link from "next/link";
import Navbar from "./Navbar";
import BrowserFrame from "./BrowserFrame";
import CodeBlock from "./CodeBlock";
import ProductShowcase from "./ProductShowcase";
import SmoothScroll from "./SmoothScroll";
import AssistantWidget from "./AssistantWidget";
import { casePath, caseStudies, type CaseStudy } from "../case-studies";
import { content, EMAIL, type Lang } from "../content";
import { caseStructuredData } from "../lib/seo";

/** The page behind each featured project: what it is, how it was built and why that way. */
export default function CaseStudyPage({ lang, study }: { lang: Lang; study: CaseStudy }) {
  const t = content[lang];
  const home = lang === "ar" ? "/ar" : "/";
  const others = caseStudies[lang].filter((other) => other.slug !== study.slug);
  const [mainLink, ...otherLinks] = study.links;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(caseStructuredData(lang, study)).replace(/</g, "\\u003c") }}
      />
      <SmoothScroll />
      <Navbar name={t.name} nav={t.nav} base={home} switchHref={casePath(lang === "ar" ? "en" : "ar", study.slug)} />
      <main id="top" className="flex-1">
        <article>
          <header className="relative isolate overflow-hidden">
            <div className="hero-glow pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
            <div className="mx-auto max-w-6xl px-5 pb-12 pt-8 md:px-8 md:pb-16 md:pt-12">
              <nav aria-label={t.casePage.breadcrumb}>
                <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted">
                  <li>
                    <Link href={home} className="transition-colors hover:text-accent">
                      {t.casePage.home}
                    </Link>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li>
                    <Link href={`${home}#work`} className="transition-colors hover:text-accent">
                      {t.work.title}
                    </Link>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li aria-current="page" className="font-medium text-ink">
                    {study.shortTitle}
                  </li>
                </ol>
              </nav>

              <h1 className="hero-title mt-8 max-w-4xl text-balance font-display text-4xl font-extrabold tracking-tight text-ink md:text-6xl">
                {study.title}
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted md:text-xl">{study.lead}</p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={mainLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-ink px-5 py-2.5 font-semibold text-paper transition-colors hover:bg-accent"
                >
                  {mainLink.label}
                </a>
                {otherLinks.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-ink/20 bg-surface px-5 py-2.5 font-semibold text-ink transition-colors hover:border-ink"
                  >
                    {link.label}
                  </a>
                ))}
              </div>

              <dl className="mt-10 flex flex-col gap-x-12 gap-y-5 border-t border-line pt-6 sm:flex-row sm:flex-wrap">
                {study.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="text-sm text-muted">{fact.label}</dt>
                    <dd className="mt-1 font-semibold text-ink">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </header>

          <div className="mx-auto max-w-6xl px-5 md:px-8">
            {study.slug === "healthylife-ai" ? (
              <div className="panel-dark rounded-3xl p-5 text-white md:p-8">
                <ProductShowcase text={t.healthyLife.showcase} />
              </div>
            ) : (
              <BrowserFrame label={study.image.frame}>
                <div className="relative aspect-[4/3] bg-paper sm:aspect-[5/2]">
                  <Image
                    src={study.image.src}
                    alt={study.image.alt}
                    fill
                    sizes="(min-width: 1152px) 1088px, (min-width: 640px) 100vw, 180vw"
                    className="object-cover object-top"
                    loading="eager"
                    fetchPriority="high"
                  />
                </div>
              </BrowserFrame>
            )}
          </div>

          <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-16 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-[14rem_minmax(0,1fr)]">
            <nav aria-labelledby="on-this-page" className="hidden self-start lg:sticky lg:top-28 lg:block">
              <p id="on-this-page" className="text-sm font-semibold text-ink">
                {t.casePage.onThisPage}
              </p>
              <ul className="mt-4 space-y-3 border-s border-line ps-4 text-sm leading-snug">
                {study.sections.map((section) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`} className="text-muted transition-colors hover:text-accent">
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="space-y-14 md:space-y-16">
              {study.sections.map((section) => (
                <section key={section.id} aria-labelledby={section.id}>
                  <h2 id={section.id} className="text-balance font-display text-2xl font-bold tracking-tight text-ink md:text-3xl">
                    {section.heading}
                  </h2>
                  <Paragraphs items={section.body} />
                  {section.points && (
                    <ul className="mt-5 max-w-3xl divide-y divide-line border-y border-line">
                      {section.points.map((point) => (
                        <li key={point.lead} className="py-5">
                          <h3 className="font-semibold text-ink">{point.lead}</h3>
                          <p className="mt-1.5 leading-relaxed text-ink/80">{point.text}</p>
                        </li>
                      ))}
                    </ul>
                  )}
                  {section.code && (
                    <div className="mt-6 max-w-3xl">
                      <CodeBlock {...section.code} />
                    </div>
                  )}
                  <Paragraphs items={section.after} />
                </section>
              ))}
            </div>
          </div>
        </article>

        <section aria-labelledby="more-projects" className="border-t border-line bg-surface">
          <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
            <h2 id="more-projects" className="font-display text-3xl font-bold tracking-tight text-ink">
              {t.casePage.more}
            </h2>
            <ul className="mt-8 grid gap-x-5 gap-y-10 sm:grid-cols-3">
              {others.map((other) => (
                <li key={other.slug}>
                  <Link href={casePath(lang, other.slug)} className="group block">
                    <span className="relative block aspect-[2/1] overflow-hidden rounded-2xl border border-line bg-paper">
                      <Image
                        src={other.image.src}
                        alt=""
                        fill
                        sizes="(min-width: 1152px) 360px, (min-width: 640px) 31vw, 100vw"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </span>
                    <span className="mt-3 block font-semibold text-ink group-hover:text-accent">{other.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="contact" className="contact-panel text-white">
          <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
            <h2 id="contact" className="font-display text-3xl font-extrabold tracking-tight md:text-5xl">
              {t.casePage.ctaTitle}
            </h2>
            <p className="mt-4 max-w-2xl text-lg text-white/75">{t.casePage.ctaText}</p>
            <a
              href={`mailto:${EMAIL}?subject=${encodeURIComponent(t.hero.ctaSubject)}`}
              className="mt-8 inline-block rounded-full bg-white px-6 py-3 font-semibold text-night transition-colors hover:bg-mint"
            >
              {t.hero.ctaPrimary}
            </a>
          </div>
        </section>
      </main>
      <AssistantWidget lang={lang} t={t.assistant} />
      <footer className="bg-night text-white/50">
        <div className="mx-auto max-w-6xl border-t border-white/10 px-5 py-6 text-sm md:px-8">{t.footer}</div>
      </footer>
    </>
  );
}

function Paragraphs({ items }: { items?: string[] }) {
  return items?.map((text) => (
    <p key={text} className="mt-4 max-w-3xl leading-relaxed text-ink/80 md:text-lg md:leading-relaxed">
      {text}
    </p>
  ));
}
