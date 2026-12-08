import type { Metadata } from "next";
import { content, links, heroStack, EMAIL, SITE_URL, type Lang } from "../content";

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

const pages = {
  en: {
    path: "/",
    title: "Abdalaziz Almufti | Backend Developer (Laravel) with Next.js experience",
    description:
      "Abdalaziz Almufti (عبدالعزيز المفتي) is a Laravel backend developer in Gaza, Palestine, with front-end experience in Next.js. Founder and tech lead of HealthyLife AI, an Arabic-first SaaS platform for nutrition specialists.",
    shareTitle: "Abdalaziz Almufti | Backend Developer (Laravel)",
    shareDescription:
      "Founder and tech lead of HealthyLife AI. Laravel, Next.js, multi-tenant SaaS and AI integration.",
    image: "/og-en.png",
    locale: "en_US",
    jobTitle: "Backend Developer",
    givenName: "Abdalaziz",
    familyName: "Almufti",
  },
  ar: {
    path: "/ar",
    title: "عبدالعزيز المفتي | مطوّر Backend بـ Laravel وخبرة في Next.js",
    description:
      "عبد العزيز المفتي (Abdalaziz Almufti) مطوّر Backend بـ Laravel من غزة، فلسطين، ولديه خبرة في الواجهات الأمامية بـ Next.js. مؤسس HealthyLife AI وقائدها التقني، منصة SaaS عربية لأخصائيي التغذية.",
    shareTitle: "عبدالعزيز المفتي | مطوّر Backend بـ Laravel",
    shareDescription: "مؤسس HealthyLife AI وقائدها التقني. Laravel و Next.js وأنظمة SaaS وتكامل الذكاء الاصطناعي.",
    image: "/og-ar.png",
    locale: "ar_AR",
    jobTitle: "مطوّر Backend",
    givenName: "عبدالعزيز",
    familyName: "المفتي",
  },
} as const;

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
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    },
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

/**
 * One graph per page: the person, the website (which gives search results the site
 * name "Abdalaziz Almufti" instead of the host name) and the profile page linking them.
 */
export function structuredData(lang: Lang) {
  const page = pages[lang];
  const name = content[lang].name;
  const url = lang === "ar" ? `${SITE_URL}/ar` : `${SITE_URL}/`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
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
        worksFor: { "@type": "Organization", name: "HealthyLife AI", url: links.healthyLife },
        knowsAbout: heroStack,
        sameAs: [links.linkedin, links.github, links.mostaql, links.khamsat],
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: `${SITE_URL}/`,
        name: content.en.name,
        alternateName: [content.ar.name, "عبد العزيز المفتي"],
        inLanguage: ["en", "ar"],
        about: { "@id": PERSON_ID },
      },
      {
        "@type": "ProfilePage",
        "@id": `${url}#profile`,
        url,
        name: page.title,
        inLanguage: lang,
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: { "@id": PERSON_ID },
      },
    ],
  };
}
