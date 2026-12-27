import Link from "next/link";
import CopyEmail from "./CopyEmail";
import Doorway from "./Doorway";
import External from "./External";
import Logo from "./Logo";
import { casePath, caseStudies } from "../case-studies";
import { content, links, EMAIL, type Lang } from "../content";
import { servicePath, services } from "../services";

const PLACES = [
  { label: "LinkedIn", url: links.linkedin },
  { label: "GitHub", url: links.github },
  { label: "WhatsApp", url: links.whatsapp },
  { label: "BrightGaza", url: links.brightGaza },
];

/** Accounts that are him: search engines read rel="me" as "the same person". */
const PROFILES = [
  { label: "LinkedIn", url: links.linkedin },
  { label: "GitHub", url: links.github },
  { label: "BrightGaza", url: links.brightGazaProfile },
  { label: "Mostaql", url: links.mostaql },
  { label: "Khamsat", url: links.khamsat },
];

/** The last section of every page: one address, one button, and where else to find him. */
export default function Contact({
  lang,
  title,
  text,
  cta = { label: content[lang].hero.ctaPrimary, subject: content[lang].hero.ctaSubject },
}: {
  lang: Lang;
  title: string;
  text: string;
  /** The button's words and the subject of the message it starts. */
  cta?: { label: string; subject: string };
}) {
  const t = content[lang];
  const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(cta.subject)}`;
  return (
    <section className="contact deep" aria-labelledby="contact">
      <div className="wrap contact-grid">
        <div className="contact-copy">
          <h2 id="contact" className="h2">
            {title}
          </h2>
          <p className="lead muted mt-6 max-w-[34em]">{text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={mailto} className="btn btn-warm">
              {cta.label}
            </a>
            <CopyEmail email={EMAIL} label={t.contact.copy} done={t.contact.copied} />
          </div>
        </div>
        <div className="contact-door">
          <Doorway sizes="(min-width: 60rem) 30rem, 92vw" />
          <div className="card contact-card">
            <a href={mailto} className="mail" dir="ltr">
              {EMAIL}
            </a>
            <ul className="places">
              {PLACES.map((place) => (
                <li key={place.label}>
                  <External href={place.url} className="" arrow>
                    {place.label}
                  </External>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer({ lang }: { lang: Lang }) {
  const t = content[lang];
  return (
    <footer className="deep">
      <div className="wrap foot-nav">
        <nav aria-labelledby="foot-services">
          <p id="foot-services" className="h4">
            <Link href={servicePath(lang)}>{t.servicePage.crumb}</Link>
          </p>
          <ul className="foot-services">
            {services[lang].map((service) => (
              <li key={service.slug}>
                <Link href={servicePath(lang, service.slug)}>{service.shortTitle}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-labelledby="foot-work">
          <p id="foot-work" className="h4">
            {t.work.title}
          </p>
          <ul>
            {caseStudies[lang].map((study) => (
              <li key={study.slug}>
                <Link href={casePath(lang, study.slug)}>{study.shortTitle}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-labelledby="foot-profiles">
          <p id="foot-profiles" className="h4">
            {t.contact.profiles}
          </p>
          <ul>
            {PROFILES.map((profile) => (
              <li key={profile.label}>
                <a href={profile.url} target="_blank" rel="me noopener noreferrer">
                  {profile.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="wrap foot">
        <span className="flex items-center gap-3">
          <Logo className="!h-6 text-on-deep" />
          {t.footer}
        </span>
        <a href="#top" className="link">
          {t.contact.top}
        </a>
      </div>
    </footer>
  );
}
