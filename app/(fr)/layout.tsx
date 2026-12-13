import RootDocument from "../components/layout/RootDocument";
import "../globals.css";
import "../animations.css";
export { viewport } from "../components/layout/RootDocument";
export { rootMetadata as metadata } from "../../lib/seo";

export default function FrenchLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument locale="fr">{children}</RootDocument>;
}
