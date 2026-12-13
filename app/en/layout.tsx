import RootDocument from "../components/layout/RootDocument";
import "../globals.css";
import "../animations.css";
export { viewport } from "../components/layout/RootDocument";
export { rootMetadata as metadata } from "../../lib/seo";

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument locale="en">{children}</RootDocument>;
}
