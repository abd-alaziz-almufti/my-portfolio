import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import External from "./External";
import SectionHead from "./SectionHead";
import { casePath } from "../case-studies";
import { content, links, EMAIL, type Lang } from "../content";

const PICTURES = ["/images/services/api.webp", "/images/services/saas.webp", "/images/services/ai.webp"];

/** What a client can order, then how the work goes from the first message to the handover. */
export default function Services({ lang }: { lang: Lang }) {
  const t = content[lang].services;
  const { ctaPrimary, ctaSubject } = content[lang].hero;

  return (
    <section className="sheet sheet-mist" aria-labelledby="services">
      <div className="wrap">
        <SectionHead id="services" title={t.title} note={t.note} />
        <ul className="cards cards-3" data-reveal>
          {t.items.map((item, i) => (
            <li key={item.title}>
              <Link href={casePath(lang, item.slug)} className="card card-lift service h-full">
                <Image src={PICTURES[i]} alt="" width={480} height={480} sizes="9rem" className="service-icon" />
                <h3 className="h3">{item.title}</h3>
                <p className="muted mt-3">{item.text}</p>
                <ul className="tags mt-5 mb-6">
                  {item.tech.split(" · ").map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <span className="more mt-auto border-t border-line pt-4">
                  {item.proof}
                  <ArrowRight aria-hidden="true" size={18} strokeWidth={2.4} className="arrow-on" />
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="card card-deep process">
          <h3 className="h3">{t.processTitle}</h3>
          <ol className="steps mt-8">
            {t.process.map((step, i) => (
              <li key={step.title}>
                <span className="step-number" aria-hidden="true">
                  {i + 1}
                </span>
                <h4 className="h4">{step.title}</h4>
                <p className="muted mt-1.5">{step.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 grid gap-[var(--gap)] md:grid-cols-2">
            {[
              { title: t.firstWeekTitle, items: t.firstWeek },
              { title: t.needTitle, items: t.need },
            ].map((block) => (
              <div key={block.title} className="panel">
                <h4 className="h4">{block.title}</h4>
                <ul className="checks mt-3">
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <p className="muted max-w-[42em]">{t.timeline}</p>
            <div className="flex flex-none flex-wrap gap-3">
              <a href={`mailto:${EMAIL}?subject=${encodeURIComponent(ctaSubject)}`} className="btn btn-warm">
                {ctaPrimary}
              </a>
              <External href={links.brightGaza} className="btn btn-line" arrow>
                {t.cta}
              </External>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
