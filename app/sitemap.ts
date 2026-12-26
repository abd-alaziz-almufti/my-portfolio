import type { MetadataRoute } from "next";
import { casePath, caseStudies } from "./case-studies";
import { SITE_URL } from "./content";
import { LANGUAGE_PATHS } from "./lib/seo";

const absolute = (path: string) => (path === "/" ? SITE_URL : `${SITE_URL}${path}`);

/** The same address in every language, as search engines expect it on each entry. */
const alternates = (paths: Record<string, string>) => ({
  languages: Object.fromEntries(Object.entries(paths).map(([lang, path]) => [lang, absolute(path)])),
});

export default function sitemap(): MetadataRoute.Sitemap {
  const home = (["en", "ar"] as const).map((lang) => ({
    url: absolute(LANGUAGE_PATHS[lang]),
    lastModified: new Date(),
    alternates: alternates(LANGUAGE_PATHS),
    images: [absolute("/images/abdalaziz-portrait.webp")],
  }));

  const work = caseStudies.en.flatMap((study) => {
    const paths = {
      en: casePath("en", study.slug),
      ar: casePath("ar", study.slug),
      "x-default": casePath("en", study.slug),
    };
    return (["en", "ar"] as const).map((lang) => ({
      url: absolute(paths[lang]),
      lastModified: study.updated,
      alternates: alternates(paths),
      images: [absolute(study.cover.src), absolute(study.image.src)],
    }));
  });

  return [...home, ...work];
}
