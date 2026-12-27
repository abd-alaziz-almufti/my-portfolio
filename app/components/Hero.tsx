import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Doorway from "./Doorway";
import External from "./External";
import { getCaseStudy } from "../case-studies";
import { content, healthyLifeUrl, EMAIL, type Lang } from "../content";

/** Who he is and what he builds, with him standing in the layer behind the page. */
export default function Hero({ lang }: { lang: Lang }) {
  const t = content[lang].hero;
  const [before, after] = t.title.split(t.titleAccent);
  const { cover } = getCaseStudy(lang, "healthylife-ai")!;

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap hero-grid" data-door>
        <div className="hero-copy">
          <p className="badge">
            <span className="live" aria-hidden="true" />
            {t.badge}
          </p>
          <h1 id="hero-title" className="h1">
            {/* room for the plate, on this side so that a word that starts a line stays in line */}
            <span className="ltr:me-[0.09em]">{before}</span>
            <span className="plate">{t.titleAccent}</span>
            {after}
          </h1>
          <p className="hero-intro lead">
            {t.introBefore}
            <External href={healthyLifeUrl(lang)} className="link text-ink">
              HealthyLife&nbsp;AI
            </External>
            {t.introAfter}
          </p>
          <div className="hero-actions">
            <a href={`mailto:${EMAIL}?subject=${encodeURIComponent(t.ctaSubject)}`} className="btn">
              {t.ctaPrimary}
            </a>
            <a href="#work" className="btn btn-line">
              {t.seeWork}
            </a>
          </div>
        </div>

        <a href={healthyLifeUrl(lang)} target="_blank" rel="noopener noreferrer" className="card hero-card">
          <Image src={cover.src} alt="" width={1680} height={1120} sizes="126px" loading="eager" className="hero-thumb" />
          <span className="min-w-0 flex-1">
            <span className="period">
              <span className="live" aria-hidden="true" />
              {t.liveChip}
            </span>
            <span className="hero-card-title">HealthyLife AI</span>
            <span className="link small">{content[lang].healthyLife.visit}</span>
          </span>
          <ArrowUpRight aria-hidden="true" size={22} strokeWidth={2.4} className="arrow-up self-start" />
        </a>

        <ul className="stats">
          {t.stats.map((stat) => {
            const body = (
              <>
                <bdi dir="ltr" className="stat-value rtl:text-right">
                  {stat.value}
                </bdi>
                <span className="stat-label">{stat.label}</span>
              </>
            );
            return <li key={stat.label}>{stat.href ? <a href={stat.href}>{body}</a> : body}</li>;
          })}
        </ul>

        <div className="door-side">
          <Doorway sizes="(min-width: 48rem) 36vw, 25rem" eager>
            <Image
              src="/images/abdalaziz-cutout.webp"
              alt={t.photoAlt}
              width={1032}
              height={1290}
              sizes="(min-width: 48rem) 39vw, min(100vw, 27rem)"
              loading="eager"
              fetchPriority="high"
              className="door-man"
            />
          </Doorway>
        </div>
      </div>
    </section>
  );
}
