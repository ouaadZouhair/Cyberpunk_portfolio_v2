import PageContent from "../../../lib/page-content";
import { pageMetadata } from "../../../lib/seo";

export const metadata = pageMetadata("projects", "fr");

export default function Page() {
  return <PageContent page="projects" locale="fr" />;
}
