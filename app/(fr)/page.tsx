import PageContent from "../../lib/page-content";
import { pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata("home", "fr");

export default function Page() {
  return <PageContent page="home" locale="fr" />;
}
