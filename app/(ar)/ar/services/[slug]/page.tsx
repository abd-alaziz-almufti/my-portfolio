import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServicePage from "../../../../components/ServicePage";
import { getService, serviceSlugs } from "../../../../services";
import { serviceMetadata } from "../../../../lib/seo";

type Props = { params: Promise<{ slug: string }> };

// Only the listed services exist; any other address is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getService("ar", (await params).slug);
  return service ? serviceMetadata("ar", service) : {};
}

export default async function Page({ params }: Props) {
  const service = getService("ar", (await params).slug);
  if (!service) notFound();
  return <ServicePage lang="ar" service={service} />;
}
