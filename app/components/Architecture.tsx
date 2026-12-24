import type { Content } from "../content";

type Arch = Content["healthyLife"]["architecture"];

function Part({ name, tech }: { name: string; tech: string }) {
  return (
    <li>
      <span className="block font-medium">
        <bdi dir="ltr">{tech}</bdi>
      </span>
      <span className="muted block text-[0.9375rem]">{name}</span>
    </li>
  );
}

/** How HealthyLife AI fits together (the apps, the one API behind them, what it relies on) and why. */
export default function Architecture({ text }: { text: Arch }) {
  return (
    <>
      <figure className="mt-12 max-w-[60rem]">
        <div className="arch">
          <div>
            <p className="arch-label muted">{text.clientsLabel}</p>
            <ul className="space-y-4">
              {text.clients.map((c) => (
                <Part key={c.name} {...c} />
              ))}
            </ul>
          </div>
          <span className="arch-stroke" aria-hidden="true" />
          <div>
            <p className="arch-label muted">{text.apiLabel}</p>
            <p className="h3">
              <bdi dir="ltr">
                {text.api.tech} {text.api.name}
              </bdi>
            </p>
            <ul className="muted mt-2 text-[0.9375rem]">
              {text.api.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
          <span className="arch-stroke" aria-hidden="true" />
          <div>
            <p className="arch-label muted">{text.servicesLabel}</p>
            <ul className="space-y-4">
              {text.services.map((s) => (
                <Part key={s.name} {...s} />
              ))}
            </ul>
          </div>
        </div>
        <figcaption className="muted mt-6">{text.caption}</figcaption>
      </figure>
      <h3 className="h3 mt-14">{text.decisionsTitle}</h3>
      <ul className="mt-5 grid max-w-[60rem] gap-x-[clamp(2rem,5vw,5rem)] md:grid-cols-2">
        {text.decisions.map((decision) => (
          <li key={decision} className="border-t border-line py-4">
            {decision}
          </li>
        ))}
      </ul>
    </>
  );
}
