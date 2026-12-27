import { ArrowUpRight, BadgeCheck } from "lucide-react";
import SectionHead from "./SectionHead";
import { content, type Lang } from "../content";

/** The stack in groups, then the certificates, each with a link that proves it. */
export default function Skills({ lang }: { lang: Lang }) {
  const t = content[lang].skills;
  return (
    <section className="sheet sheet-mist sheet-last" aria-labelledby="skills">
      <div className="wrap">
        <SectionHead id="skills" title={t.title} note={t.note} />
        <ul className="skills" data-reveal>
          {t.groups.map((group) => (
            <li key={group.group} className="card skill">
              <h3 className="h3">{group.group}</h3>
              <ul className="tags">
                {group.items.map((item) => (
                  <li key={item}>
                    <bdi>{item}</bdi>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        <div className="card card-deep certs">
          <h3 id="certifications" className="h3">
            {t.certsTitle}
          </h3>
          <ul className="cards cards-3 mt-6">
            {t.certifications.map((certificate) => (
              <li key={certificate.url}>
                <a href={certificate.url} target="_blank" rel="noopener noreferrer" className="cert">
                  <BadgeCheck aria-hidden="true" size={30} strokeWidth={1.8} className="text-apricot" />
                  <span dir="ltr" className="h4 rtl:text-right">
                    {certificate.title}
                  </span>
                  <span className="more muted mt-auto">
                    {t.verify}
                    <ArrowUpRight aria-hidden="true" size={18} strokeWidth={2.4} className="arrow-up" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
