import Hero from "../app/components/pages/Hero";
import About from "../app/components/pages/About";
import Services from "../app/components/pages/Services";
import Projects from "../app/components/projects/Projects";
import Contact from "../app/components/pages/Contact";
import Quote from "../app/components/pages/Quote";
import ServicePage from "../app/components/pages/ServicePage";
import JsonLd from "../app/components/shared/JsonLd";
import HomeServices from "../app/components/pages/HomeServices";
import { isServiceId } from "./service-catalog";
import { pageStructuredData } from "./structured-data";
import type { Locale, PageId } from "./locales";

export default function PageContent({ page, locale, initialService }: { page: PageId; locale: Locale; initialService?: string }) {
  let content;
  switch (page) {
    case "home": content = <><Hero locale={locale} /><HomeServices locale={locale} /></>; break;
    case "about": content = <About locale={locale} />; break;
    case "services": content = <Services />; break;
    case "projects": content = <Projects />; break;
    case "contact": content = <Contact />; break;
    case "quote": content = <Quote initialService={initialService} />; break;
    default: content = isServiceId(page) ? <ServicePage serviceId={page} locale={locale} /> : null;
  }
  return <><JsonLd data={pageStructuredData(page, locale)} />{content}</>;
}
