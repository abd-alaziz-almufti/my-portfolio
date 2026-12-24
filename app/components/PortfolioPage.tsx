import Image from "next/image";
import Link from "next/link";
import AssistantWidget from "./AssistantWidget";
import CopyEmail from "./CopyEmail";
import { Name } from "./Lettering";
import LocalTime from "./LocalTime";
import MailLine from "./MailLine";
import Motion from "./Motion";
import Navbar from "./Navbar";
import Stage from "./Stage";
import StretchHeading from "./StretchHeading";
import { casePath, getCaseStudy } from "../case-studies";
import { content, healthyLifeUrl, links, EMAIL, type Lang } from "../content";
import { structuredData } from "../lib/seo";

function External({
  href,
  className = "inline-link",
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}

export default function PortfolioPage({ lang }: { lang: Lang }) {
  const t = content[lang];
  const listSeparator = lang === "ar" ? "، " : ", ";
  const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(t.hero.ctaSubject)}`;

  const work = [
    {
      id: "project-healthylife",
      slug: "healthylife-ai",
      summary: t.healthyLife.summary,
      image: t.healthyLife.showcase.views[0].image,
    },
    ...t.projects,
  ].map((item) => ({ ...item, title: getCaseStudy(lang, item.slug)!.shortTitle }));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(lang)).replace(/</g, "\\u003c") }}
      />
      <Motion />
      <Navbar name={t.name} nav={t.nav} />

      <main id="top">
        {/* He is the backdrop: no frame, the photo's own studio wall fills the screen */}
        <section className="hero room grain" data-tone="dark" data-studio aria-labelledby="name">
          <div className="lamp" aria-hidden="true" data-lamp />
          <Name />
          <div className="portrait">
            <Image
              src="/images/abdalaziz-cutout.webp"
              alt={t.hero.photoAlt}
              width={1032}
              height={1290}
              sizes="(max-aspect-ratio: 5/4) 110vw, 52vw"
              loading="eager"
              fetchPriority="high"
            />
          </div>
          <div className="floor" aria-hidden="true" />
          <div className="hero-copy">
            <h1 id="name">
              <span className="hero-lead">{t.hero.lead}</span> <span className="hero-sub font-light">{t.hero.sub}</span>
            </h1>
            <div className="hero-side">
              <p className="hero-intro">{t.hero.intro}</p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                <a href={mailto} className="btn">
                  {t.hero.ctaPrimary}
                </a>
                <a href="#work" className="more">
                  {t.hero.seeWork}
                </a>
              </div>
            </div>
          </div>
        </section>

        <div className="rest">
          <div className="sheet" data-tone="light">
            <section aria-labelledby="work" className="band !px-0">
              <div className="px-[var(--m)]">
                <StretchHeading id="work" text={t.work.heading} />
              </div>
              <ul className="wall mt-[clamp(2.5rem,5vw,4.5rem)]" data-tone="dark">
                {work.map((item) => (
                  <Stage
                    key={item.slug}
                    id={item.id}
                    slug={item.slug}
                    href={casePath(lang, item.slug)}
                    image={item.image}
                    alt={t.work.shotAlt(item.title)}
                    sizes="(min-width: 56rem) 40vw, 80vw"
                  >
                    <h3 className="more">{item.title}</h3>
                    <p>{item.summary}</p>
                  </Stage>
                ))}
              </ul>
              <p className="muted px-[var(--m)] pt-8">
                {t.work.alsoOnGitHub}
                {": "}
                {t.moreWork.map((item, i) => (
                  <span key={item.url}>
                    {i > 0 && listSeparator}
                    <External href={item.url} className="inline-link text-room">
                      {item.title}
                    </External>
                  </span>
                ))}
              </p>
            </section>

            <section aria-labelledby="services" className="band">
              <StretchHeading id="services" text={t.services.heading} />
              <ul className="mt-[clamp(2.5rem,5vw,4.5rem)] grid gap-x-[clamp(2rem,5vw,5rem)] gap-y-12 md:grid-cols-3">
                {t.services.items.map((item) => (
                  <li key={item.title} className="flex flex-col">
                    <h3 className="h3">{item.title}</h3>
                    <p className="muted mt-3 mb-5 max-w-[34em]">{item.text}</p>
                    <Link href={casePath(lang, item.slug)} className="more mt-auto self-start">
                      {item.proof}
                    </Link>
                  </li>
                ))}
              </ul>

              <details className="fold mt-[clamp(3rem,6vw,5.5rem)]">
                <summary className="h3">
                  {t.services.processTitle}
                  <span className="fold-sign" aria-hidden="true" />
                </summary>
                <div className="pt-10 pb-4">
                  <ol className="grid gap-x-[clamp(1.5rem,3vw,3rem)] gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
                    {t.services.process.map((step, i) => (
                      <li key={step.title}>
                        <h4 className="font-medium">
                          <span className="muted tabular-nums">{i + 1}.</span> {step.title}
                        </h4>
                        <p className="muted mt-2">{step.text}</p>
                      </li>
                    ))}
                  </ol>
                  <div className="mt-12 grid gap-10 md:grid-cols-2">
                    {[
                      { title: t.services.firstWeekTitle, items: t.services.firstWeek },
                      { title: t.services.needTitle, items: t.services.need },
                    ].map((block) => (
                      <div key={block.title}>
                        <h4 className="font-medium">{block.title}</h4>
                        <ul className="dots muted mt-3 space-y-2">
                          {block.items.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  <p className="muted mt-10 max-w-[46em]">
                    {t.services.timeline}{" "}
                    <External href={links.brightGaza} className="inline-link text-room">
                      {t.services.cta}
                    </External>
                  </p>
                </div>
              </details>
            </section>

            <section aria-labelledby="about" className="band">
              <StretchHeading id="about" text={t.about.heading} />
              <p className="lead mt-[clamp(2.5rem,5vw,4.5rem)] max-w-[34em]">
                {t.about.textBefore}
                <External href={healthyLifeUrl(lang)} className="inline-link font-normal">
                  HealthyLife AI
                </External>
                {t.about.textAfter}
              </p>
              <ul className="mt-[clamp(2.5rem,5vw,4.5rem)] grid gap-x-[clamp(2rem,5vw,5rem)] gap-y-3 sm:grid-cols-3">
                {t.about.numbers.map((n) => (
                  <li key={n.label} className="flex items-baseline gap-4 sm:block">
                    <span className="figure">
                      <bdi dir="ltr" data-count>
                        {n.value}
                      </bdi>
                    </span>
                    {n.href ? (
                      <a href={n.href} className="inline-link muted">
                        {n.label}
                      </a>
                    ) : (
                      <span className="muted">{n.label}</span>
                    )}
                  </li>
                ))}
              </ul>

              <div className="mt-[clamp(4rem,8vw,7rem)] space-y-[clamp(3.5rem,6vw,5.5rem)]">
                <div className="rows">
                  <h3 id="experience" className="h3">
                    {t.experience.title}
                  </h3>
                  <ol>
                    {t.experience.items.map((item) => (
                      <li key={item.role + item.org}>
                        <span className="muted">{item.period}</span>
                        <div>
                          <h4 className="font-medium">
                            {item.role}
                            {listSeparator}
                            {item.org}
                          </h4>
                          <p className="muted mt-1 max-w-[40em]">{item.text}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="rows">
                  <h3 id="skills" className="h3">
                    {t.skills.title}
                  </h3>
                  <dl>
                    {t.skills.groups.map((group) => (
                      <div key={group.group}>
                        <dt className="muted">{group.group}</dt>
                        <dd>
                          {group.items.map((item, i) => (
                            <span key={item}>
                              {i > 0 && listSeparator}
                              <bdi>{item}</bdi>
                            </span>
                          ))}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="rows">
                  <h3 id="certifications" className="h3">
                    {t.skills.certsTitle}
                  </h3>
                  <ul>
                    {t.skills.certifications.map((c) => (
                      <li key={c.title}>
                        <External href={c.url} className="inline-link muted">
                          {t.skills.verify}
                        </External>
                        <span dir="ltr" className="rtl:text-end">
                          {c.title}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          </div>

          <span id="contact" className="absolute bottom-0" />
          <section aria-labelledby="contact-title" className="contact room grain" data-tone="dark" data-studio>
            <div className="lamp" aria-hidden="true" data-lamp />
            <div className="relative">
              <h2 id="contact-title">{t.contact.title}</h2>
              <p className="mt-5 max-w-[34em] text-lg text-[#e2e3e8]">{t.contact.text}</p>
            </div>
            <div className="relative">
              <MailLine href={mailto} />
              <div className="mt-6 flex flex-wrap items-center justify-between gap-x-10 gap-y-4 text-[0.9375rem]">
                <ul className="flex flex-wrap items-center gap-x-7 gap-y-2">
                  <li>
                    <CopyEmail email={EMAIL} label={t.contact.copy} done={t.contact.copied} />
                  </li>
                  {[
                    { label: "LinkedIn", url: links.linkedin },
                    { label: "GitHub", url: links.github },
                    { label: "WhatsApp", url: links.whatsapp },
                    { label: "BrightGaza", url: links.brightGaza },
                  ].map((l) => (
                    <li key={l.label}>
                      <External href={l.url} className="bar-link inline-block">
                        {l.label}
                      </External>
                    </li>
                  ))}
                </ul>
                <LocalTime label={t.contact.timeLabel} lang={lang} />
              </div>
              <p className="mt-8 text-sm text-[#a9abb4]">{t.footer}</p>
            </div>
          </section>
        </div>
      </main>
      <AssistantWidget lang={lang} t={t.assistant} />
    </>
  );
}
