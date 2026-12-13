import Link from "next/link";
import { PAGE_PATHS, type Locale } from "../../../lib/locales";
import { getDictionary } from "../../../lib/translations";
import ScrambleHover from "../shared/ScrambleHover";

export default function MissingPage({ locale }: { locale: Locale }) {
  const copy = getDictionary(locale).notFound;
  return (
    <section className="page-container page-section relative z-10 flex flex-1 flex-col items-center justify-center gap-4 text-center text-white font-tech">
      <h1 className="font-cyber text-4xl text-highlight">404</h1>
      <p>{copy.message}</p>
      <Link href={PAGE_PATHS.home[locale]} className="inline-flex min-h-11 items-center border border-primary px-5 py-2 hover:bg-primary/20"><ScrambleHover>{copy.home}</ScrambleHover></Link>
    </section>
  );
}
