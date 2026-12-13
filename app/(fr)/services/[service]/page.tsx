import { notFound } from "next/navigation";
import PageContent from "../../../../lib/page-content";
import { PAGE_PATHS } from "../../../../lib/locales";
import { SERVICE_CATALOG } from "../../../../lib/service-catalog";
import { pageMetadata } from "../../../../lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  return SERVICE_CATALOG.map(({ id }) => ({ service: PAGE_PATHS[id].fr.split("/").pop()! }));
}

function serviceForSlug(slug: string) {
  return SERVICE_CATALOG.find(({ id }) => PAGE_PATHS[id].fr === `/services/${slug}`)?.id;
}

export async function generateMetadata({ params }: { params: Promise<{ service: string }> }) {
  const id = serviceForSlug((await params).service);
  if (!id) notFound();
  return pageMetadata(id, "fr");
}

export default async function Page({ params }: { params: Promise<{ service: string }> }) {
  const id = serviceForSlug((await params).service);
  if (!id) notFound();
  return <PageContent page={id} locale="fr" />;
}
