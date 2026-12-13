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
  const copy = dictionary.homeServices;
  return (
    <section className={`page-container page-section ${styles.page}`} aria-labelledby="home-services-heading">
      <h2 id="home-services-heading">{copy.title}</h2>
      <p>{copy.description}</p>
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
        <p className={styles.quoteDescription}>{copy.quoteDescription}</p>
        <div className={styles.quoteActions}>
          <Link className={styles.cta} href={PAGE_PATHS.quote[locale]}>
            <ScrambleHover>{dictionary.contact.quote.button}</ScrambleHover><FiArrowUpRight data-directional aria-hidden="true" />
          </Link>
        </div>
      </aside>
    </section>
  );
}
