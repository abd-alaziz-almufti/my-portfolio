import type { MetadataRoute } from "next";
import { casePath, casePictures, caseStudies } from "./case-studies";
import { HOME_UPDATED, SITE_URL, type Lang } from "./content";
import { LANGUAGE_PATHS } from "./lib/seo";
import { servicePath, services, servicesPage } from "./services";

const absolute = (path: string) => (path === "/" ? SITE_URL : `${SITE_URL}${path}`);

/** One page in both languages, each entry naming the other as search engines expect. */
function page(paths: Record<Lang, string>, updated: string, images: string[] = []): MetadataRoute.Sitemap {
  const languages = { en: absolute(paths.en), ar: absolute(paths.ar), "x-default": absolute(paths.en) };
  return (["en", "ar"] as const).map((lang) => ({
    url: languages[lang],
    lastModified: updated,
    alternates: { languages },
    ...(images.length > 0 && { images: images.map(absolute) }),
  }));
}

/** The dates are the real ones: search engines stop trusting a sitemap where everything is always new. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...page(LANGUAGE_PATHS, HOME_UPDATED, ["/images/abdalaziz-portrait.webp"]),
    ...page({ en: servicePath("en"), ar: servicePath("ar") }, servicesPage.en.updated),
    ...services.en.flatMap(({ slug, updated }) =>
      page({ en: servicePath("en", slug), ar: servicePath("ar", slug) }, updated),
    ),
    ...caseStudies.en.flatMap((study) =>
      page({ en: casePath("en", study.slug), ar: casePath("ar", study.slug) }, study.updated, casePictures(study)),
    ),
  ];
}
