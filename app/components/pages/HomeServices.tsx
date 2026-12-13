import Link from "next/link";
import { FiArrowUpRight, FiGrid, FiMonitor, FiServer, FiShoppingCart } from "react-icons/fi";
import { PAGE_PATHS, type Locale } from "../../../lib/locales";
import { SERVICE_CATALOG } from "../../../lib/service-catalog";
import { getDictionary } from "../../../lib/translations";
import ScrambleHover from "../shared/ScrambleHover";
import styles from "./ServicePage.module.css";
import serviceStyles from "./Services.module.css";

const SERVICE_ICONS = { website: FiMonitor, ecommerce: FiShoppingCart, webApp: FiGrid, hosting: FiServer };

export default function HomeServices({ locale }: { locale: Locale }) {
  const dictionary = getDictionary(locale);
  const fr = locale === "fr";
  return (
    <section className={`page-container page-section ${styles.page}`} aria-labelledby="home-services-heading">
      <h2 id="home-services-heading">{fr ? "Des solutions digitales pour votre entreprise au Maroc" : "Digital solutions for your business in Morocco"}</h2>
      <p>{fr ? "Développeur web indépendant à Rabat, j'accompagne les entrepreneurs, commerçants et PME au Maroc. Choisissez une présentation professionnelle de votre activité, une boutique en ligne ou un outil de gestion adapté à votre organisation." : "As an independent web developer in Rabat, I work with entrepreneurs, retailers and small businesses in Morocco. Explore a professional website for your business, an online store or a management tool tailored to the way you work."}</p>
      <div className={`${serviceStyles.grid} ${serviceStyles.homeGrid}`}>
        {SERVICE_CATALOG.map(({ id }) => {
          const Icon = SERVICE_ICONS[id];
          return (
            <article className={serviceStyles.card} key={id} aria-labelledby={`home-service-${id}-heading`}>
              <div className={serviceStyles.cardHeader}>
                <Icon className={serviceStyles.icon} aria-hidden="true" />
                <h3 id={`home-service-${id}-heading`}>{dictionary.servicesSection.items[id].title}</h3>
              </div>
              <p className={serviceStyles.cardDescription}>{dictionary.servicesSection.items[id].description}</p>
            </article>
          );
        })}
      </div>
      <aside className={`${styles.panel} ${styles.pricing}`} aria-label={dictionary.navigation.freeQuote}>
        <p className={styles.quoteDescription}>{fr ? "Vous cherchez une alternative à une agence web au Maroc ? Travaillez directement avec le développeur qui conçoit votre site, du cadrage initial au suivi technique." : "Looking for an alternative to a web agency in Morocco? Work directly with the developer building your website, from initial requirements to technical support."}</p>
        <div className={styles.quoteActions}>
          <Link className={styles.cta} href={PAGE_PATHS.quote[locale]}>
            <ScrambleHover>{dictionary.contact.quote.button}</ScrambleHover><FiArrowUpRight aria-hidden="true" />
          </Link>
        </div>
      </aside>
    </section>
  );
}
