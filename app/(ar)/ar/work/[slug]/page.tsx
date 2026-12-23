import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudyPage from "../../../../components/CaseStudyPage";
import { caseSlugs, getCaseStudy } from "../../../../case-studies";
import { caseMetadata } from "../../../../lib/seo";

type Props = { params: Promise<{ slug: string }> };

// Only the listed projects exist; any other address is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return caseSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const study = getCaseStudy("ar", (await params).slug);
  return study ? caseMetadata("ar", study) : {};
}

export default async function Page({ params }: Props) {
  const study = getCaseStudy("ar", (await params).slug);
  if (!study) notFound();
  return <CaseStudyPage lang="ar" study={study} />;
}
