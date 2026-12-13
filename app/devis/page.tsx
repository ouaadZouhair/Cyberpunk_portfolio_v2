import type { Metadata } from "next";
import Quote from "../components/pages/Quote";

export const metadata: Metadata = {
  title: "Devis gratuit",
  description: "Demandez un devis gratuit et personnalisé pour votre site web, boutique en ligne, application ou hébergement avec Zouhair.od.",
};

export default async function QuotePage({ searchParams }: { searchParams: Promise<{ service?: string | string[] }> }) {
  const { service } = await searchParams;
  return <Quote initialService={typeof service === "string" ? service : undefined} />;
}
