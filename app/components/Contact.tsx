import CopyEmail from "./CopyEmail";
import Doorway from "./Doorway";
import External from "./External";
import Logo from "./Logo";
import { content, links, EMAIL, type Lang } from "../content";

const PLACES = [
  { label: "LinkedIn", url: links.linkedin },
  { label: "GitHub", url: links.github },
  { label: "WhatsApp", url: links.whatsapp },
  { label: "BrightGaza", url: links.brightGaza },
];

/** The last section of every page: one address, one button, and where else to find him. */
export default function Contact({ lang, title, text }: { lang: Lang; title: string; text: string }) {
  const t = content[lang];
  const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(t.hero.ctaSubject)}`;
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
              {t.hero.ctaPrimary}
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
