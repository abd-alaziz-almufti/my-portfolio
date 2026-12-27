import type { Metadata } from "next";
import { content, links, healthyLifeUrl, heroStack, EMAIL, SITE_URL, type Lang } from "../content";
import { casePath, PUBLISHED, type CaseStudy } from "../case-studies";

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
const HEALTHYLIFE_ID = `${SITE_URL}/#healthylife`;

const pages = {
  en: {
    path: "/",
    title: "Abdalaziz Almufti | Laravel Backend Developer (Next.js)",
    description:
      "Abdalaziz Almufti (عبدالعزيز المفتي), Laravel backend developer in Gaza, Palestine. Secure APIs, multi-tenant SaaS and AI features. Founder of HealthyLife AI.",
    shareTitle: "Abdalaziz Almufti | Laravel Backend Developer",
    shareDescription:
      "Founder and tech lead of HealthyLife AI. Laravel, Next.js, multi-tenant SaaS and AI integration.",
    image: "/og/home-en.jpg",
    locale: "en_US",
    jobTitle: "Laravel Backend Developer",
    givenName: "Abdalaziz",
    familyName: "Almufti",
  },
  ar: {
    path: "/ar",
    title: "عبدالعزيز المفتي | مطوّر Backend لارافيل (Laravel)",
    description:
      "عبد العزيز المفتي (Abdalaziz Almufti) مطوّر باك إند لارافيل من غزة، فلسطين. يبني واجهات API آمنة وأنظمة SaaS وميزات ذكاء اصطناعي، وأسّس منصة HealthyLife AI.",
    shareTitle: "عبدالعزيز المفتي | مطوّر Backend بـ Laravel",
    shareDescription: "مؤسس HealthyLife AI وقائدها التقني. Laravel و Next.js وأنظمة SaaS وتكامل الذكاء الاصطناعي.",
    image: "/og/home-ar.jpg",
    locale: "ar_AR",
    jobTitle: "مطوّر Backend لارافيل",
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

/** Share image of a case study: /public/og/<slug>-<lang>.jpg, 1200 × 630. */
const caseImage = (lang: Lang, slug: string) => `/og/${slug}-${lang}.jpg`;

/** Replaces the home page's title, canonical address and share preview on a case study page. */
export function caseMetadata(lang: Lang, study: CaseStudy): Metadata {
  const path = casePath(lang, study.slug);
  const images = [{ url: caseImage(lang, study.slug), width: 1200, height: 630, alt: study.title }];
  return {
    title: study.metaTitle,
    description: study.metaDescription,
    alternates: {
      canonical: path,
      languages: {
        en: casePath("en", study.slug),
        ar: casePath("ar", study.slug),
        "x-default": casePath("en", study.slug),
      },
    },
    robots: ROBOTS,
    openGraph: {
      type: "article",
      url: path,
      siteName: content.en.name,
      locale: pages[lang].locale,
      alternateLocale: pages[lang === "ar" ? "en" : "ar"].locale,
      title: study.title,
      description: study.metaDescription,
      images,
      publishedTime: PUBLISHED,
      modifiedTime: study.updated,
      authors: [SITE_URL],
    },
    twitter: { card: "summary_large_image", title: study.title, description: study.metaDescription, images },
  };
}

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
    sameAs: [links.linkedin, links.github, links.mostaql, links.khamsat],
  };
}

function healthyLife(lang: Lang) {
  return {
    "@type": "Organization",
    "@id": HEALTHYLIFE_ID,
    name: "HealthyLife AI",
    url: healthyLifeUrl(lang),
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

/**
 * Home page graph: the person, his company, the website (which gives search results the
 * site name "Abdalaziz Almufti" instead of the host name) and the profile page linking them.
 */
export function structuredData(lang: Lang) {
  const url = lang === "ar" ? `${SITE_URL}/ar` : `${SITE_URL}/`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      person(lang),
      healthyLife(lang),
      website(),
      {
        "@type": "ProfilePage",
        "@id": `${url}#profile`,
        url,
        name: pages[lang].title,
        inLanguage: lang,
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: { "@id": PERSON_ID },
      },
    ],
  };
}

/** Case study graph: the article, the code it describes and the breadcrumb shown in results. */
export function caseStructuredData(lang: Lang, study: CaseStudy) {
  const url = `${SITE_URL}${casePath(lang, study.slug)}`;
  const home = lang === "ar" ? `${SITE_URL}/ar` : `${SITE_URL}/`;
  const t = content[lang];
  const repositories = study.links.map((link) => link.url).filter((link) => link.startsWith("https://github.com/"));
  const crumbs = [
    { name: t.casePage.home, item: home },
    { name: t.work.title, item: `${home}#work` },
    { name: study.shortTitle, item: url },
  ];
  return {
    "@context": "https://schema.org",
    "@graph": [
      person(lang),
      healthyLife(lang),
      website(),
      {
        "@type": "TechArticle",
        "@id": `${url}#article`,
        headline: study.title,
        description: study.metaDescription,
        image: [caseImage(lang, study.slug), study.cover.src, study.image.src].map((src) => SITE_URL + src),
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
      {
        "@type": "BreadcrumbList",
        itemListElement: crumbs.map((crumb, i) => ({ "@type": "ListItem", position: i + 1, ...crumb })),
      },
    ],
  };
}
