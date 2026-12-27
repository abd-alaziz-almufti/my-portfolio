import type { Metadata } from "next";
import ServicesPage from "../../components/ServicesPage";
import { servicesMetadata } from "../../lib/seo";

export const metadata: Metadata = servicesMetadata("en");

export default function Page() {
  return <ServicesPage lang="en" />;
}
