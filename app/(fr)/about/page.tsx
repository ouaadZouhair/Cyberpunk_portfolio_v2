import PageContent from "../../../lib/page-content";
import { pageMetadata } from "../../../lib/seo";

export const metadata = pageMetadata("about", "fr");

export default function Page() {
  return <PageContent page="about" locale="fr" />;
}
