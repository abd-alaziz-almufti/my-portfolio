import Facts from "./Facts";
import HabitFigure from "./HabitFigure";
import { content, type Lang } from "../content";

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
          <Facts lang={lang} />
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
