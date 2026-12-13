import PageContent from "../../../lib/page-content";
import { pageMetadata } from "../../../lib/seo";

export const metadata = pageMetadata("contact", "fr");

export default function Page() {
  return <PageContent page="contact" locale="fr" />;
}
