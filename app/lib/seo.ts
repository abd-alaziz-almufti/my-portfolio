import type { Metadata } from "next";
import { content, links, heroStack, EMAIL, HEALTHYLIFE_URL, HOME_UPDATED, SITE_URL, type Lang } from "../content";
import { casePath, casePictures, PUBLISHED, type CaseStudy } from "../case-studies";
import { servicePath, services, servicesPage, type Service } from "../services";

/**
 * Spellings people may type when they search for Abdalaziz. Structured data lists
 * them as alternate names so search engines tie every spelling to the same person.
 */
export const NAME_VARIANTS = [
  "Abdalaziz Almufti",
  "Abdalaziz Al-Mufti",
  "Abd Alaziz Almufti",
  "Abdulaziz Almufti",
  "Abdelaziz Almufti",
  "عبدالعزيز المفتي",
  "عبد العزيز المفتي",
];

/** hreflang map shared by both pages and the sitemap. English is the default. */
export const LANGUAGE_PATHS = { en: "/", ar: "/ar", "x-default": "/" } as const;

/** Google Search Console ownership token (public by design; the file in /public verifies too). */
const GOOGLE_SITE_VERIFICATION = "J9iaJKAiKaQGusUbgny4TCVxwigLvnjC83Y85OPFWtw";

const PORTRAIT = `${SITE_URL}/images/abdalaziz-portrait.webp`;
const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;
/** The id HealthyLife's own site uses for itself, so both sites describe one company. */
const HEALTHYLIFE_ID = `${HEALTHYLIFE_URL}/#organization`;

const pages = {
  en: {
    path: "/",
    title: "Abdalaziz Almufti | Laravel Backend Developer (Next.js)",
    description:
      "Abdalaziz Almufti (عبدالعزيز المفتي) is a Laravel backend developer in Gaza, Palestine. Secure APIs, SaaS platforms and AI features. Founder of HealthyLife AI.",
    shareTitle: "Abdalaziz Almufti | Laravel Backend Developer",
    shareDescription:
      "Founder and tech lead of HealthyLife AI. Laravel, Next.js, multi-tenant SaaS and AI integration.",
    image: "/og/home-en.jpg",
    locale: "en_US",
    jobTitle: "Laravel Backend Developer",
    disambiguation: "Palestinian software developer from Gaza, founder of HealthyLife AI",
    givenName: "Abdalaziz",
    familyName: "Almufti",
  },
  ar: {
    path: "/ar",
    title: "عبدالعزيز المفتي | مبرمج لارافيل ومطوّر Backend",
    description:
      "عبد العزيز المفتي (Abdalaziz Almufti) مبرمج لارافيل (Laravel) من غزة، فلسطين. يبني أنظمة ومواقع وواجهات API وميزات ذكاء اصطناعي، وأسّس منصة HealthyLife AI.",
    shareTitle: "عبدالعزيز المفتي | مبرمج ومطوّر Backend بـ Laravel",
    shareDescription: "مؤسس HealthyLife AI وقائدها التقني. Laravel و Next.js وأنظمة SaaS وتكامل الذكاء الاصطناعي.",
    image: "/og/home-ar.jpg",
    locale: "ar_AR",
    jobTitle: "مبرمج لارافيل ومطوّر Backend",
    disambiguation: "مبرمج فلسطيني من غزة، مؤسس منصة HealthyLife AI",
    givenName: "عبدالعزيز",
    familyName: "المفتي",
  },
} as const;

const ROBOTS: Metadata["robots"] = {
  index: true,
  follow: true,
  googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
};

export function pageMetadata(lang: Lang): Metadata {
  const page = pages[lang];
  const name = content[lang].name;
  return {
    metadataBase: new URL(SITE_URL),
    title: page.title,
    description: page.description,
    authors: [{ name, url: SITE_URL }],
    creator: name,
    alternates: { canonical: page.path, languages: LANGUAGE_PATHS },
    verification: { google: GOOGLE_SITE_VERIFICATION },
    robots: ROBOTS,
    openGraph: {
      type: "website",
      url: page.path,
      siteName: content.en.name,
      locale: page.locale,
      alternateLocale: lang === "ar" ? pages.en.locale : pages.ar.locale,
      title: page.shareTitle,
      description: page.shareDescription,
      images: [{ url: page.image, width: 1200, height: 630, alt: name }],
    },
    twitter: {
      card: "summary_large_image",
      title: page.shareTitle,
      description: page.shareDescription,
      images: [page.image],
    },
  };
}

/** Share image of a page: /public/og/<slug>-<lang>.jpg, 1200 × 630. */
const shareImage = (lang: Lang, slug: string) => `/og/${slug}-${lang}.jpg`;

/** Replaces the home page's title, canonical address and share preview on every other page. */
function innerMetadata(
  lang: Lang,
  page: {
    pathIn: (lang: Lang) => string;
    title: string;
    description: string;
    shareTitle: string;
    image: string;
    /** For pages that read as an article, with a date of their own. */
    article?: { publishedTime: string; modifiedTime: string };
  },
): Metadata {
  const path = page.pathIn(lang);
  const images = [{ url: page.image, width: 1200, height: 630, alt: page.shareTitle }];
  const share = { title: page.shareTitle, description: page.description, images };
  return {
    title: page.title,
    description: page.description,
    alternates: {
      canonical: path,
      languages: { en: page.pathIn("en"), ar: page.pathIn("ar"), "x-default": page.pathIn("en") },
    },
    robots: ROBOTS,
    openGraph: {
      ...(page.article ? { type: "article", ...page.article, authors: [SITE_URL] } : { type: "website" }),
      url: path,
      siteName: content.en.name,
      locale: pages[lang].locale,
      alternateLocale: pages[lang === "ar" ? "en" : "ar"].locale,
      ...share,
    },
    twitter: { card: "summary_large_image", ...share },
  };
}

export function caseMetadata(lang: Lang, study: CaseStudy): Metadata {
  return innerMetadata(lang, {
    pathIn: (language) => casePath(language, study.slug),
    title: study.metaTitle,
    description: study.metaDescription,
    shareTitle: study.title,
    image: shareImage(lang, study.slug),
    article: { publishedTime: PUBLISHED, modifiedTime: study.updated },
  });
}

export function serviceMetadata(lang: Lang, service: Service): Metadata {
  return innerMetadata(lang, {
    pathIn: (language) => servicePath(language, service.slug),
    title: service.metaTitle,
    description: service.metaDescription,
    shareTitle: service.title,
    image: shareImage(lang, service.slug),
  });
}

export function servicesMetadata(lang: Lang): Metadata {
  const page = servicesPage[lang];
  return innerMetadata(lang, {
    pathIn: (language) => servicePath(language),
    title: page.metaTitle,
    description: page.metaDescription,
    shareTitle: page.title,
    image: shareImage(lang, "services"),
  });
}

/** Structured data as text that is safe inside a script tag. */
export const jsonLd = (data: object) => JSON.stringify(data).replace(/</g, "\\u003c");

function person(lang: Lang) {
  const page = pages[lang];
  const name = content[lang].name;
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name,
    alternateName: NAME_VARIANTS.filter((variant) => variant !== name),
    givenName: page.givenName,
    familyName: page.familyName,
    jobTitle: page.jobTitle,
    description: page.description,
    // other people share this name, so say which one this is
    disambiguatingDescription: page.disambiguation,
    url: `${SITE_URL}/`,
    image: PORTRAIT,
    email: `mailto:${EMAIL}`,
    address: { "@type": "PostalAddress", addressLocality: "Gaza", addressCountry: "PS" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Islamic University of Gaza" },
    worksFor: { "@id": HEALTHYLIFE_ID },
    knowsAbout: heroStack,
    knowsLanguage: ["ar", "en"],
    hasCredential: content[lang].skills.certifications.map((certificate) => ({
      "@type": "EducationalOccupationalCredential",
      name: certificate.title,
      url: certificate.url,
      credentialCategory: "certificate",
      recognizedBy: { "@type": "Organization", name: "Anthropic" },
    })),
    sameAs: [links.linkedin, links.github, links.brightGazaProfile, links.mostaql, links.khamsat],
  };
}

function healthyLife(lang: Lang) {
  return {
    "@type": "Organization",
    "@id": HEALTHYLIFE_ID,
    name: "HealthyLife AI",
    url: HEALTHYLIFE_URL,
    description: content[lang].healthyLife.text,
    founder: { "@id": PERSON_ID },
  };
}

function website() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: content.en.name,
    alternateName: [content.ar.name, "عبد العزيز المفتي"],
    inLanguage: ["en", "ar"],
    about: { "@id": PERSON_ID },
  };
}

const homeUrl = (lang: Lang) => (lang === "ar" ? `${SITE_URL}/ar` : `${SITE_URL}/`);

/** What every page says about who is behind it, followed by what the page itself is. */
const graph = (lang: Lang, ...nodes: object[]) => ({
  "@context": "https://schema.org",
  "@graph": [person(lang), healthyLife(lang), website(), ...nodes],
});

/** The path shown above the title in search results. */
const breadcrumbs = (steps: { name: string; item: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: steps.map((step, i) => ({ "@type": "ListItem", position: i + 1, ...step })),
});

const questions = (faq: Service["faq"]) =>
  faq.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  }));

/**
 * Home page graph: the person, his company, the website (which gives search results the
 * site name "Abdalaziz Almufti" instead of the host name) and the profile page linking them.
 */
export function structuredData(lang: Lang) {
  const url = homeUrl(lang);
  return graph(lang, {
    "@type": "ProfilePage",
    "@id": `${url}#profile`,
    url,
    name: pages[lang].title,
    inLanguage: lang,
    dateModified: HOME_UPDATED,
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: { "@id": PERSON_ID },
  });
}

/** Case study graph: the article, the code it describes and the breadcrumb shown in results. */
export function caseStructuredData(lang: Lang, study: CaseStudy) {
  const url = `${SITE_URL}${casePath(lang, study.slug)}`;
  const home = homeUrl(lang);
  const t = content[lang];
  const repositories = study.links.map((link) => link.url).filter((link) => link.startsWith("https://github.com/"));
  return graph(
    lang,
    {
      "@type": "TechArticle",
      "@id": `${url}#article`,
      headline: study.title,
      description: study.metaDescription,
      image: [shareImage(lang, study.slug), ...casePictures(study)].map((src) => SITE_URL + src),
      datePublished: PUBLISHED,
      dateModified: study.updated,
      inLanguage: lang,
      author: { "@id": PERSON_ID },
      publisher: { "@id": PERSON_ID },
      isPartOf: { "@id": WEBSITE_ID },
      mainEntityOfPage: url,
      about: repositories.map((repository) => ({
        "@type": "SoftwareSourceCode",
        name: study.shortTitle,
        codeRepository: repository,
      })),
    },
    breadcrumbs([
      { name: t.casePage.home, item: home },
      { name: t.work.title, item: `${home}#work` },
      { name: study.shortTitle, item: url },
    ]),
  );
}

/** Service graph: the page with its questions, the service itself and the breadcrumb. */
export function serviceStructuredData(lang: Lang, service: Service) {
  const url = `${SITE_URL}${servicePath(lang, service.slug)}`;
  const t = content[lang];
  return graph(
    lang,
    {
      "@type": ["WebPage", "FAQPage"],
      "@id": `${url}#page`,
      url,
      name: service.title,
      description: service.metaDescription,
      image: SITE_URL + shareImage(lang, service.slug),
      inLanguage: lang,
      dateModified: service.updated,
      author: { "@id": PERSON_ID },
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": `${url}#service` },
      mainEntity: questions(service.faq),
    },
    {
      "@type": "Service",
      "@id": `${url}#service`,
      name: service.title,
      serviceType: service.shortTitle,
      description: service.lead,
      url,
      areaServed: "Worldwide",
      provider: { "@id": PERSON_ID },
    },
    breadcrumbs([
      { name: t.casePage.home, item: homeUrl(lang) },
      { name: t.servicePage.crumb, item: SITE_URL + servicePath(lang) },
      { name: service.shortTitle, item: url },
    ]),
  );
}

/** The list of services: the page with its questions, and the services in order. */
export function servicesStructuredData(lang: Lang) {
  const url = SITE_URL + servicePath(lang);
  const page = servicesPage[lang];
  return graph(
    lang,
    {
      "@type": ["CollectionPage", "FAQPage"],
      "@id": `${url}#page`,
      url,
      name: page.title,
      description: page.metaDescription,
      image: SITE_URL + shareImage(lang, "services"),
      inLanguage: lang,
      dateModified: page.updated,
      author: { "@id": PERSON_ID },
      isPartOf: { "@id": WEBSITE_ID },
      mainEntity: questions(page.faq),
    },
    {
      "@type": "ItemList",
      itemListElement: services[lang].map((service, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: service.shortTitle,
        url: SITE_URL + servicePath(lang, service.slug),
      })),
    },
    breadcrumbs([
      { name: content[lang].casePage.home, item: homeUrl(lang) },
      { name: content[lang].servicePage.crumb, item: url },
    ]),
  );
}
