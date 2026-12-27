import { ViewTransition } from "react";
import AssistantWidget from "./AssistantWidget";
import Contact, { Footer } from "./Contact";
import Crumbs from "./Crumbs";
import External from "./External";
import Faq from "./Faq";
import Motion from "./Motion";
import Navbar from "./Navbar";
import OnThisPage from "./OnThisPage";
import ProjectCards from "./ProjectCards";
import Section from "./Section";
import ServiceLinks from "./ServiceLinks";
import { getCaseStudy } from "../case-studies";
import { content, links, EMAIL, type Lang } from "../content";
import { servicePath, services, type Service } from "../services";
import { jsonLd, serviceStructuredData } from "../lib/seo";

/** The page behind each service: what the client gets, how it goes, and what the work taught him. */
export default function ServicePage({ lang, service }: { lang: Lang; service: Service }) {
  const t = content[lang];
  const words = t.servicePage;
  const home = lang === "ar" ? "/ar" : "/";
  const order = service.order ?? { label: words.whatsapp, url: links.whatsapp };
  // its neighbours on the shelf first
  const others = services[lang]
    .filter((other) => other.slug !== service.slug)
    .sort((a, b) => Number(b.group === service.group) - Number(a.group === service.group))
    .slice(0, 2);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(serviceStructuredData(lang, service)) }} />
      <Motion />
      <Navbar
        name={t.name}
        nav={t.nav}
        base={home}
        skipTo="includes"
        switchHref={servicePath(lang === "ar" ? "en" : "ar", service.slug)}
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
                        { name: words.crumb, href: servicePath(lang) },
                      ]}
                      here={service.shortTitle}
                    />
                    <h1 className="case-title service-title">{service.title}</h1>
                    <p className="lead muted mt-5 max-w-[36em]">{service.lead}</p>
                    <div className="mt-8 flex flex-wrap items-center gap-3">
                      <a href={`mailto:${EMAIL}?subject=${encodeURIComponent(service.shortTitle)}`} className="btn">
                        {words.email}
                      </a>
                      <External href={order.url} className="btn btn-line" arrow>
                        {order.label}
                      </External>
                    </div>
                  </div>
                  <section aria-labelledby="includes" className="card card-deep offer">
                    <h2 id="includes" className="h3">
                      {words.includes}
                    </h2>
                    <ul className="checks mt-5">
                      {service.includes.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </section>
                </div>

                <dl className="case-facts">
                  {service.facts.map((fact) => (
                    <div key={fact.label}>
                      <dt>{fact.label}</dt>
                      <dd>{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </header>

            <div className="sheet sheet-mist">
              <div className="wrap case-body">
                <OnThisPage
                  title={t.casePage.onThisPage}
                  sections={[
                    { id: "steps", heading: words.steps },
                    ...service.sections.map(({ id, heading }) => ({ id, heading })),
                    { id: "proof", heading: words.proof },
                    ...(service.extras ? [{ id: "extras", heading: words.extras }] : []),
                    { id: "faq", heading: words.faq },
                  ]}
                />

                <div className="space-y-16 md:space-y-20">
                  <section aria-labelledby="steps">
                    <h2 id="steps" className="case-h2">
                      {words.steps}
                    </h2>
                    <ol className="steps mt-8 max-w-[40em]">
                      {service.steps.map((step, i) => (
                        <li key={step.title}>
                          <span className="step-number" aria-hidden="true">
                            {i + 1}
                          </span>
                          <h3 className="h4">{step.title}</h3>
                          <p className="muted mt-1.5">{step.text}</p>
                        </li>
                      ))}
                    </ol>
                  </section>

                  {service.sections.map((section) => (
                    <Section key={section.id} section={section} />
                  ))}

                  <section aria-labelledby="proof">
                    <h2 id="proof" className="case-h2 mb-8">
                      {words.proof}
                    </h2>
                    <ProjectCards
                      lang={lang}
                      studies={service.proof.map((slug) => getCaseStudy(lang, slug)!)}
                      className="cards-2 max-w-[52rem]"
                      sizes="(min-width: 64rem) 26rem, (min-width: 56rem) 47vw, 94vw"
                    />
                  </section>

                  {service.extras && (
                    <section aria-labelledby="extras">
                      <h2 id="extras" className="case-h2">
                        {words.extras}
                      </h2>
                      <p className="muted mt-3">{words.extrasNote}</p>
                      <ul className="checks mt-6 max-w-[40em] text-[1.125rem]">
                        {service.extras.map((extra) => (
                          <li key={extra}>{extra}</li>
                        ))}
                      </ul>
                    </section>
                  )}

                  <section aria-labelledby="faq">
                    <h2 id="faq" className="case-h2 mb-6">
                      {words.faq}
                    </h2>
                    <Faq items={service.faq} />
                  </section>
                </div>
              </div>
            </div>
          </article>

          <section aria-labelledby="other-services" className="sheet sheet-last">
            <div className="wrap">
              <h2 id="other-services" className="case-h2 mb-8">
                {words.others}
              </h2>
              <ServiceLinks lang={lang} items={others} />
            </div>
          </section>

          <Contact
            lang={lang}
            title={words.ctaTitle}
            text={words.ctaText}
            cta={{ label: words.email, subject: service.shortTitle }}
          />
        </main>
      </ViewTransition>
      <Footer lang={lang} />
      <AssistantWidget lang={lang} t={t.assistant} />
    </>
  );
}
