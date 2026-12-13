import Image from "next/image";
import Link from "next/link";
import { FiArrowLeft, FiArrowUpRight, FiCheck } from "react-icons/fi";
import { LOCALE_INFO, PAGE_PATHS, type Locale } from "../../../lib/locales";
import { SERVICE_CATALOG, type ServiceId } from "../../../lib/service-catalog";
import { SERVICE_CONTENT } from "../../../lib/service-content";
import { getDictionary } from "../../../lib/translations";
import { absoluteUrl, SITE } from "../../../lib/seo";
import JsonLd from "../shared/JsonLd";
import ScrambleHover from "../shared/ScrambleHover";
import projectStyles from "../projects/Card.module.css";
import styles from "./ServicePage.module.css";

const PROJECT_PREVIEWS: Record<number, { image: string; aspectRatio?: string }> = {
  0: { image: "/projectsImg/Ecommerce.webp" }, 1: { image: "/projectsImg/bankistDashbord.webp" },
  2: { image: "/projectsImg/bankist.webp" }, 4: { image: "/projectsImg/forkify.webp" },
  5: { image: "/projectsImg/Portfolio.webp" }, 6: { image: "/projectsImg/mockup_7titaaa.jpeg", aspectRatio: "1120 / 825" },
};

const labels = {
  fr: { home: "Accueil", services: "Services", benefits: "Ce que votre entreprise y gagne", features: "Fonctionnalités et périmètre", audience: "À qui s'adresse ce service ?", pricing: "Tarif et devis", starting: "À partir de", year: "/an", process: "Les étapes de votre projet", projects: "Exemples de projets", viewProjects: "Voir les réalisations web", faq: "Questions fréquentes", related: "Les services complémentaires", quote: "Démarrer un projet", contact: "Discutons de votre besoin", back: "Retour aux services" },
  en: { home: "Home", services: "Services", benefits: "Benefits for your business", features: "Features and scope", audience: "Who is this service for?", pricing: "Pricing and quotation", starting: "Starting at", year: "/year", process: "Your project, step by step", projects: "Project examples", viewProjects: "Explore my web development portfolio", faq: "Frequently asked questions", related: "Related services", quote: "Start a project", contact: "Let's discuss your requirements", back: "Back to services" },
  ar: { home: "الرئيسية", services: "الخدمات", benefits: "فوائد لنشاطك", features: "الوظائف ونطاق الخدمة", audience: "لمن تناسب هذه الخدمة؟", pricing: "الأسعار وعرض السعر", starting: "ابتداءً من", year: "/سنة", process: "مراحل مشروعك", projects: "نماذج مشاريع", viewProjects: "اكتشف معرض أعمالي", faq: "الأسئلة الشائعة", related: "خدمات مكملة", quote: "ابدأ مشروعك", contact: "لنتحدث عن احتياجاتك", back: "العودة إلى الخدمات" },
};

export default function ServicePage({ serviceId, locale }: { serviceId: ServiceId; locale: Locale }) {
  const service = SERVICE_CATALOG.find(({ id }) => id === serviceId)!;
  const copy = SERVICE_CONTENT[locale][serviceId];
  const dictionary = getDictionary(locale);
  const text = labels[locale];
  const url = absoluteUrl(PAGE_PATHS[serviceId][locale]);
  const quoteUrl = `${PAGE_PATHS.quote[locale]}?service=${serviceId}`;
  return (
    <article className={`page-container page-section ${styles.page}`}>
      <JsonLd data={{
        "@context": "https://schema.org", "@graph": [
          {
            "@type": "Service", "@id": `${url}#service`, name: copy.heading,
            serviceType: copy.heading, description: copy.intro, url,
            provider: { "@id": `${SITE.url}/#business` }, areaServed: { "@type": "Country", name: "Morocco" },
            offers: { "@type": "Offer", url: absoluteUrl(quoteUrl), description: copy.pricing,
              priceSpecification: { "@type": "PriceSpecification", minPrice: service.price, priceCurrency: "MAD", ...(service.annual ? { unitText: text.year.slice(1) } : {}) } },
          },
          {
            "@type": "BreadcrumbList", itemListElement: [
              { "@type": "ListItem", position: 1, name: text.home, item: absoluteUrl(PAGE_PATHS.home[locale]) },
              { "@type": "ListItem", position: 2, name: text.services, item: absoluteUrl(PAGE_PATHS.services[locale]) },
              { "@type": "ListItem", position: 3, name: dictionary.servicesSection.items[serviceId].title, item: url },
            ],
          },
        ],
      }} />
      <Link href={PAGE_PATHS.services[locale]} className={styles.backButton}>
        <FiArrowLeft data-directional aria-hidden="true" /><ScrambleHover>{text.back}</ScrambleHover>
      </Link>
      <header className={styles.header}>
        <h1>{copy.heading}</h1>
        <p>{copy.intro}</p>
        <Link href={quoteUrl} className={styles.cta}><ScrambleHover>{text.quote}</ScrambleHover><FiArrowUpRight data-directional aria-hidden="true" /></Link>
      </header>

      <div className={styles.columns}>
        <section className={styles.panel} aria-labelledby="service-benefits">
          <h2 id="service-benefits">{text.benefits}</h2>
          <ul>{copy.benefits.map((benefit) => <li key={benefit}><FiCheck aria-hidden="true" /><span>{benefit}</span></li>)}</ul>
        </section>
        <section className={styles.panel} aria-labelledby="service-features">
          <h2 id="service-features">{text.features}</h2>
          <ul>{copy.features.map((feature) => <li key={feature}><FiCheck aria-hidden="true" /><span>{feature}</span></li>)}</ul>
        </section>
      </div>
      <section className={`${styles.panel} ${styles.section} ${styles.audience}`} aria-labelledby="service-audience">
        <h2 id="service-audience">{text.audience}</h2>
        <p>{copy.audience}</p>
      </section>
      <section className={`${styles.panel} ${styles.section} ${styles.process}`} aria-labelledby="service-process">
        <h2 id="service-process">{text.process}</h2>
        <ol className={styles.steps}>{copy.process.map((step) => <li key={step.title}><h3>{step.title}</h3><p>{step.description}</p></li>)}</ol>
      </section>
      <section className={`${styles.panel} ${styles.pricing}`} aria-labelledby="service-pricing">
        <h2 id="service-pricing">{text.pricing}</h2>
        <p className={styles.pricingDescription}>{copy.pricing}</p>
        <div className={styles.pricingRow}>
          <p className={styles.price}>{text.starting} <strong>{new Intl.NumberFormat(LOCALE_INFO[locale].numberLocale).format(service.price)} {locale === "ar" ? "درهم" : locale === "fr" ? "DH" : "MAD"}{service.annual ? text.year : ""}</strong></p>
          <Link href={quoteUrl} className={styles.cta}><ScrambleHover>{text.quote}</ScrambleHover><FiArrowUpRight data-directional aria-hidden="true" /></Link>
        </div>
      </section>
      <section className={styles.section} aria-labelledby="service-projects">
        <h2 id="service-projects">{text.projects}</h2>
        <div className={styles.columns}>{service.projects.map((index) => {
          const project = dictionary.projects[index];
          const preview = PROJECT_PREVIEWS[index];
          return <figure className={`${projectStyles.card} ${styles.projectExample}`} key={index}>
            <div className={projectStyles.previewFrame}>
              <div className={projectStyles.preview} style={{ aspectRatio: preview.aspectRatio }}>
                <Image src={preview.image} alt={`${project.title} — ${project.summary}`} fill sizes="(min-width: 1280px) 588px, (min-width: 900px) 46vw, 94vw" className={projectStyles.image} />
              </div>
            </div>
            <figcaption className={projectStyles.info}>
              <h3 className={projectStyles.title}>{project.title}</h3>
              <p className={projectStyles.summary}>{project.summary}</p>
            </figcaption>
          </figure>;
        })}</div>
        <div className={styles.projectActions}>
          <Link className={`${styles.cta} ${styles.projectsButton}`} href={PAGE_PATHS.projects[locale]}>
            <ScrambleHover>{text.viewProjects}</ScrambleHover><FiArrowUpRight data-directional aria-hidden="true" />
          </Link>
        </div>
      </section>
      <section className={styles.section} aria-labelledby="service-faq">
        <h2 id="service-faq">{text.faq}</h2>
        {copy.faq.map(({ question, answer }) => <details className={`${styles.panel} ${styles.faq}`} key={question}><summary>{question}</summary><p>{answer}</p></details>)}
      </section>
      <section className={styles.section} aria-labelledby="service-related">
        <h2 id="service-related">{text.related}</h2>
        <ul className={styles.related}>{SERVICE_CATALOG.filter(({ id }) => id !== serviceId).map(({ id }) => <li key={id}><Link href={PAGE_PATHS[id][locale]}>{dictionary.servicesSection.items[id].title} <FiArrowUpRight data-directional aria-hidden="true" /></Link></li>)}</ul>
        <Link className={styles.textLink} href={PAGE_PATHS.contact[locale]}>{text.contact} <FiArrowUpRight data-directional aria-hidden="true" /></Link>
      </section>
    </article>
  );
}
