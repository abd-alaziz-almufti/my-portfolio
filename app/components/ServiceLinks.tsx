import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { content, type Lang } from "../content";
import { servicePath, type Service } from "../services";

/** Services as short links. The last card always leads to the whole list. */
export default function ServiceLinks({ lang, items }: { lang: Lang; items: Service[] }) {
  return (
    <ul className="cards cards-3" data-reveal>
      {items.map((service) => (
        <li key={service.slug}>
          <Link href={servicePath(lang, service.slug)} className="card card-lift compact h-full">
            <span>
              <span className="h4 block">{service.shortTitle}</span>
              <span className="muted mt-1 block">{service.summary}</span>
            </span>
            <ArrowRight aria-hidden="true" size={20} strokeWidth={2.4} className="arrow-on" />
          </Link>
        </li>
      ))}
      <li>
        <Link href={servicePath(lang)} className="card card-lift card-deep compact h-full">
          <span className="h4">{content[lang].services.all}</span>
          <ArrowRight aria-hidden="true" size={20} strokeWidth={2.4} className="arrow-on" />
        </Link>
      </li>
    </ul>
  );
}
