import { content, type Lang } from "../content";

/** Where he worked and studied, newest first, beside the short version in numbers. */
export default function Experience({ lang }: { lang: Lang }) {
  const t = content[lang].experience;
  return (
    <section className="sheet" aria-labelledby="experience">
      <div className="wrap split">
        <div className="split-side">
          <h2 id="experience" className="h2">
            {t.title}
          </h2>
          <p className="muted lead mt-5 max-w-[30em]">{t.blurb}</p>
          <dl className="numbers mt-8">
            {t.numbers.map((n) => (
              <div key={n.label}>
                <dt className="muted">{n.label}</dt>
                <dd>
                  <bdi dir="ltr">{n.value}</bdi>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative">
          <ol className="timeline" data-timeline>
            <li className="timeline-line" aria-hidden="true" role="presentation" />
            {t.items.map((item) => (
              <li key={item.role + item.org} className={`card job ${item.current ? "job-now" : ""}`}>
                <span className="job-node" aria-hidden="true" />
                <p className="period">
                  {item.current && <span className="live" aria-hidden="true" />}
                  {item.period}
                </p>
                <h3 className="h3 mt-1.5">{item.role}</h3>
                <p className="strong mt-1">{item.org}</p>
                <p className="muted mt-2">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
