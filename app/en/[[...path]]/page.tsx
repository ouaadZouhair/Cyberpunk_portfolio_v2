import { notFound } from "next/navigation";
import { PAGE_IDS, PAGE_PATHS, pageForPath } from "../../../lib/locales";
import { pageMetadata } from "../../../lib/seo";
import PageContent from "../../../lib/page-content";

type Props = { params: Promise<{ path?: string[] }>; searchParams: Promise<{ service?: string | string[] }> };

export function generateStaticParams() {
  return PAGE_IDS.map((id) => ({ path: PAGE_PATHS[id].en.split("/").slice(2) }));
}

async function resolvePage(params: Props["params"]) {
  const { path = [] } = await params;
  const page = pageForPath(`/en${path.length ? `/${path.join("/")}` : ""}`);
  return page;
}

export async function generateMetadata({ params }: Props) {
  const page = await resolvePage(params);
  return page ? pageMetadata(page, "en") : { title: "Page not found | Zouhair.od", robots: { index: false, follow: true } };
}

export default async function EnglishPage({ params, searchParams }: Props) {
  const page = await resolvePage(params);
  if (!page) notFound();
  const service = page === "quote" ? (await searchParams).service : undefined;
  return <PageContent page={page} locale="en" initialService={typeof service === "string" ? service : undefined} />;
}
