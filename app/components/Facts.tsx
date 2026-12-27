import LocalTime from "./LocalTime";
import { content, unbroken, type Lang } from "../content";

/** Who he is in four lines: what he does now, his degree, what he is open to and where he is. */
export default function Facts({ lang }: { lang: Lang }) {
  return (
    <dl className="card card-deep facts px-6 py-2 md:px-8">
      {content[lang].about.facts.map((fact) => (
        <div key={fact.label}>
          <dt>{fact.label}</dt>
          <dd>
            {unbroken(fact.value)}
            {fact.clock && <LocalTime lang={lang} />}
          </dd>
        </div>
      ))}
    </dl>
  );
}
