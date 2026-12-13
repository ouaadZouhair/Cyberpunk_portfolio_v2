import type { Metadata } from "next";
import Services from "../components/pages/Services";

export const metadata: Metadata = {
  title: "Services",
  description: "Création de sites web, boutiques en ligne, applications sur mesure, hébergement et maintenance par Mohammed Zouhair Ouaad.",
};

export default function ServicesPage() {
  return <Services />;
}
