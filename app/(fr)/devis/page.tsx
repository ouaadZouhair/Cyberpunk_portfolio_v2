import PageContent from "../../../lib/page-content";
import { pageMetadata } from "../../../lib/seo";

export const metadata = pageMetadata("quote", "fr");

export default async function QuotePage({ searchParams }: { searchParams: Promise<{ service?: string | string[] }> }) {
  const { service } = await searchParams;
  return <PageContent page="quote" locale="fr" initialService={typeof service === "string" ? service : undefined} />;
}
