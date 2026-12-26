import HabitFigure from "./HabitFigure";
import LocalTime from "./LocalTime";
import { content, unbroken, type Lang } from "../content";

/** The first section on the layer behind: how he works, and the facts a client looks for. */
export default function About({ lang }: { lang: Lang }) {
  const t = content[lang].about;
  return (
    <section className="about deep" aria-labelledby="about">
      <div className="wrap">
        <div className="about-top">
          <div>
            <h2 id="about" className="h2">
              {t.title}
            </h2>
            <p className="lead mt-6 max-w-[33em]">{t.text}</p>
          </div>
          <dl className="card card-deep facts px-6 py-2 md:px-8">
            {t.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>
                  {unbroken(fact.value)}
                  {fact.clock && <LocalTime lang={lang} />}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <ul className="cards cards-3 mt-[clamp(2.5rem,4.5vw,4rem)]" data-reveal>
          {t.principles.map((principle, i) => (
            <li key={principle.title} className="card card-deep habit">
              <HabitFigure index={i} />
              <h3 className="h3">{principle.title}</h3>
              <p className="muted mt-2">{principle.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
