import Link from "next/link";
import { ViewTransition } from "react";
import { ArrowRight } from "lucide-react";
import AssistantWidget from "./AssistantWidget";
import Contact, { Footer } from "./Contact";
import Crumbs from "./Crumbs";
import Facts from "./Facts";
import Faq from "./Faq";
import Motion from "./Motion";
import Navbar from "./Navbar";
import { content, type Lang } from "../content";
import { servicePath, services, servicesPage } from "../services";
import { jsonLd, servicesStructuredData } from "../lib/seo";

/** Every service on its shelf, and the questions that come before the first message. */
export default function ServicesPage({ lang }: { lang: Lang }) {
  const t = content[lang];
  const page = servicesPage[lang];
  const home = lang === "ar" ? "/ar" : "/";

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(servicesStructuredData(lang)) }} />
      <Motion />
      <Navbar
        name={t.name}
        nav={t.nav}
        base={home}
        skipTo={page.groups[0].id}
        switchHref={servicePath(lang === "ar" ? "en" : "ar")}
      />
      <ViewTransition enter="page" exit="page" default="none">
        <main id="top">
          <header className="case-head">
            <div className="wrap case-top">
              <div>
                <Crumbs
                  label={t.casePage.breadcrumb}
                  trail={[{ name: t.casePage.home, href: home }]}
                  here={t.servicePage.crumb}
                />
                <h1 className="case-title">{page.title}</h1>
                <p className="lead muted mt-5 max-w-[36em]">{page.lead}</p>
              </div>
              <Facts lang={lang} />
            </div>
          </header>

          <div className="sheet sheet-mist">
            <div className="wrap space-y-14 md:space-y-16">
              {page.groups.map((group) => {
                const shelf = services[lang].filter((service) => service.group === group.id);
                return (
                  <section key={group.id} aria-labelledby={group.id}>
                    <h2 id={group.id} className="case-h2 mb-6">
                      {group.title}
                    </h2>
                    <ul className={`cards ${shelf.length === 2 ? "cards-2" : "cards-3"}`} data-reveal>
                      {shelf.map((service) => (
                        <li key={service.slug}>
                          <Link href={servicePath(lang, service.slug)} className="card card-lift service h-full">
                            <h3 className="h3">{service.shortTitle}</h3>
                            <p className="muted mt-3">{service.summary}</p>
                            <ul className="tags mt-5 mb-6">
                              <li>{service.facts[0].value}</li>
                            </ul>
                            <span className="more mt-auto border-t border-line pt-4">
                              {t.services.details}
                              <ArrowRight aria-hidden="true" size={18} strokeWidth={2.4} className="arrow-on" />
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </section>
                );
              })}
            </div>
          </div>

          <section aria-labelledby="faq" className="sheet sheet-last">
            <div className="wrap split">
              <h2 id="faq" className="h2">
                {page.faqTitle}
              </h2>
              <Faq items={page.faq} />
            </div>
          </section>

          <Contact
            lang={lang}
            title={page.ctaTitle}
            text={page.ctaText}
            cta={{ label: page.ctaLabel, subject: t.servicePage.crumb }}
          />
        </main>
      </ViewTransition>
      <Footer lang={lang} />
      <AssistantWidget lang={lang} t={t.assistant} />
    </>
  );
}
