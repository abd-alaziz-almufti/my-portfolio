import type { MetadataRoute } from "next";
import { SITE_URL } from "./content";
import { LANGUAGE_PATHS } from "./lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    Object.entries(LANGUAGE_PATHS).map(([lang, path]) => [lang, path === "/" ? SITE_URL : `${SITE_URL}${path}`]),
  );
  const lastModified = new Date();
  return [
    { url: SITE_URL, lastModified, changeFrequency: "monthly", priority: 1, alternates: { languages } },
    { url: `${SITE_URL}/ar`, lastModified, changeFrequency: "monthly", priority: 0.9, alternates: { languages } },
  ];
}
