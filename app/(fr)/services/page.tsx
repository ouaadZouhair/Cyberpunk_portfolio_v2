import PageContent from "../../../lib/page-content";
import { pageMetadata } from "../../../lib/seo";

export const metadata = pageMetadata("services", "fr");

export default function Page() {
  return <PageContent page="services" locale="fr" />;
}
