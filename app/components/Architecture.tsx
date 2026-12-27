import type { Content } from "../content";

type Arch = Content["healthyLife"]["architecture"];

function Column({ label, parts }: { label: string; parts: { name: string; tech: string }[] }) {
  return (
    <div className="arch-box">
      <p className="muted small">{label}</p>
      <ul className="mt-3 space-y-3">
        {parts.map((part) => (
          <li key={part.name}>
            <bdi dir="ltr" className="strong block rtl:text-right">
              {part.tech}
            </bdi>
            <span className="muted small block">{part.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** How HealthyLife AI fits together (the apps, the one API behind them, what it relies on) and why. */
export default function Architecture({ text }: { text: Arch }) {
  return (
    <>
      <figure className="mt-10 max-w-[60rem]">
        <div className="arch">
          <Column label={text.clientsLabel} parts={text.clients} />
          <span className="arch-link" aria-hidden="true" />
          <div className="arch-box arch-api">
            <p className="small">{text.apiLabel}</p>
            <p className="h3 mt-3">
              <bdi dir="ltr">
                {text.api.tech} {text.api.name}
              </bdi>
            </p>
            <ul className="small mt-2 space-y-1">
              {text.api.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
          <span className="arch-link" aria-hidden="true" />
          <Column label={text.servicesLabel} parts={text.services} />
        </div>
        <figcaption className="muted mt-5">{text.caption}</figcaption>
      </figure>
      <h3 className="h3 mt-12">{text.decisionsTitle}</h3>
      <ul className="mt-5 grid max-w-[60rem] gap-3 md:grid-cols-2">
        {text.decisions.map((decision) => (
          <li key={decision} className="point">
            {decision}
          </li>
        ))}
      </ul>
    </>
  );
}
