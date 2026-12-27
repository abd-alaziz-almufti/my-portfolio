import { caseStudies, casePath } from "../case-studies";
import { content, links, EMAIL, HEALTHYLIFE_URL, SITE_URL, type Lang } from "../content";
import { servicePath, services, servicesPage } from "../services";

export const dynamic = "force-static";

const link = (name: string, path: string, note: string) => `- [${name}](${SITE_URL}${path}): ${note}`;

const pages = (lang: Lang) => [
  `## ${content[lang].servicePage.crumb}`,
  "",
  ...services[lang].map((service) => link(service.shortTitle, servicePath(lang, service.slug), service.lead)),
  "",
  `## ${content[lang].work.title}`,
  "",
  ...caseStudies[lang].map((study) => link(study.shortTitle, casePath(lang, study.slug), study.metaDescription)),
  "",
];

/**
 * The site in plain text, for AI assistants that look for this file (llmstxt.org).
 * Google does not read it, and it adds nothing the pages don't say.
 */
export function GET() {
  const { hero, about } = content.en;
  const text = [
    `# ${content.en.name} (${content.ar.name})`,
    "",
    `> ${hero.introBefore}HealthyLife AI${hero.introAfter}`,
    "",
    ...about.facts.map((fact) => `- ${fact.label}: ${fact.value}`),
    `- Email: ${EMAIL}`,
    `- HealthyLife AI: ${HEALTHYLIFE_URL}`,
    `- LinkedIn: ${links.linkedin}`,
    `- GitHub: ${links.github}`,
    "",
    ...pages("en"),
    "## Working with him",
    "",
    ...servicesPage.en.faq.map((item) => `- ${item.question} ${item.answer}`),
    "",
    ...pages("ar"),
  ].join("\n");
  return new Response(text, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
