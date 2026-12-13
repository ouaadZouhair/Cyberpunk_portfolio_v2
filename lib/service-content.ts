import type { Locale } from "./locales";
import type { ServiceId } from "./service-catalog";
import ar from "../lang/ArServices.json";

type ServiceCopy = {
  heading: string;
  intro: string;
  audience: string;
  benefits: string[];
  features: string[];
  process: { title: string; description: string }[];
  pricing: string;
  examples: string;
  faq: { question: string; answer: string }[];
};

export const SERVICE_CONTENT: Record<Locale, Record<ServiceId, ServiceCopy>> = {
  ar,
  fr: {
    website: {
      heading: "Création de site vitrine au Maroc",
      intro: "Votre site doit expliquer votre activité et donner envie de vous contacter. Basé à Rabat, je crée des sites vitrines professionnels pour les entrepreneurs et PME au Maroc, avec une présentation claire de vos services et un parcours adapté aux visiteurs sur mobile.",
      audience: "Cette offre s'adresse aux indépendants, commerces, artisans et petites entreprises qui souhaitent présenter leurs prestations. Elle convient à un premier site internet ou à une refonte lorsque votre site actuel ne reflète plus votre activité. Si vous souhaitez vendre directement en ligne, l'offre e-commerce sera plus adaptée.",
      benefits: [
        "Présenter votre offre, vos coordonnées et votre zone d'intervention au même endroit.",
        "Orienter chaque visiteur vers une action utile : demande de devis, appel ou message.",
        "Disposer d'un site lisible sur téléphone, tablette et ordinateur, avec des pages organisées autour de vos services.",
      ],
      features: [
        "Pages de présentation, services et contact définies ensemble selon votre contenu.",
        "Design responsive et intégration de vos textes, visuels et identité de marque.",
        "Formulaire de contact et liens vers vos moyens de communication professionnels.",
        "Structure de titres, métadonnées et images optimisées pour faciliter la découverte du site.",
      ],
      process: [
        { title: "Cadrage", description: "Nous identifions votre public, vos prestations et les demandes que vous souhaitez recevoir." },
        { title: "Structure et contenu", description: "Nous validons les pages, les textes et les visuels avant leur intégration." },
        { title: "Création et validation", description: "Je développe le site et vous le présente pour vérifier son contenu et son usage sur mobile." },
        { title: "Mise en ligne", description: "Après validation, nous préparons le domaine, l'hébergement et les indications nécessaires au suivi du site." },
      ],
      pricing: "Création à partir de 2 990 DH. Le devis précise le nombre de pages, les contenus à fournir et les éventuelles options. La rédaction, la traduction, le domaine, l'hébergement et la maintenance sont à confirmer selon le périmètre retenu.",
      examples: "La page Bankist illustre la présentation de services pour une banque fictive. Le portfolio développeur montre une autre façon d'organiser une identité et des réalisations. Ces exemples servent à discuter d'interface et de structure, sans promettre de résultats commerciaux.",
      faq: [
        { question: "Combien coûte un site vitrine au Maroc ?", answer: "L'offre débute à 2 990 DH. Le prix final dépend du nombre de pages, du contenu et des fonctionnalités. Un devis écrit précise ce qui est inclus avant le développement." },
        { question: "Puis-je avoir un site en français et en anglais ?", answer: "Oui, une version bilingue peut être prévue. Nous définissons les pages à traduire, la fourniture des traductions et leur coût dans le devis." },
        { question: "Mon site sera-t-il visible sur Google ?", answer: "Je prépare les bases techniques du référencement. L'indexation et le positionnement dépendent aussi du contenu, de la concurrence et du suivi du site ; aucune position précise n'est garantie." },
        { question: "Quel est le délai de création ?", answer: "Le calendrier est fixé après validation des pages et des fonctionnalités. La disponibilité de vos textes, images et retours influence la date de mise en ligne." },
      ],
    },
    ecommerce: {
      heading: "Création de site e-commerce au Maroc",
      intro: "Transformez votre catalogue en une boutique en ligne adaptée à votre façon de vendre. Je développe des sites e-commerce pour les commerçants et marques au Maroc, en reliant la présentation des produits, les stocks et le traitement des commandes.",
      audience: "Cette solution convient aux détaillants, marques et petites entreprises qui veulent vendre leurs produits en ligne. Elle peut compléter une boutique physique ou structurer des ventes aujourd'hui reçues par messages. Nous définissons d'abord vos produits, vos variantes, vos zones de livraison et votre organisation commerciale.",
      benefits: [
        "Présenter vos produits avec leurs caractéristiques, prix et disponibilités.",
        "Centraliser les commandes pour limiter les ressaisies et suivre leur traitement.",
        "Proposer un parcours d'achat compréhensible sur mobile, du catalogue à la confirmation.",
      ],
      features: [
        "Catalogue organisé par catégories, fiches produits et variantes selon votre besoin.",
        "Panier, commande et interface de gestion des produits et des stocks.",
        "Modes de livraison et paiement à la livraison si ce fonctionnement correspond à votre activité.",
        "Paiement en ligne à définir selon le prestataire, votre éligibilité et les frais applicables.",
      ],
      process: [
        { title: "Organisation de la vente", description: "Nous décrivons le catalogue, les stocks, les livraisons et le traitement d'une commande." },
        { title: "Parcours client", description: "Nous définissons les fiches produits, le panier et les informations demandées à l'achat." },
        { title: "Développement et essais", description: "Je développe la boutique et nous testons les commandes, les stocks et les modes de paiement retenus." },
        { title: "Lancement", description: "Nous vérifions le catalogue initial et la prise en main de la gestion avant l'ouverture." },
      ],
      pricing: "Création de boutique en ligne à partir de 5 990 DH. Le volume du catalogue, les variantes et les intégrations déterminent le devis. Les commissions de paiement, frais de livraison, abonnements et services externes sont précisés séparément lorsqu'ils s'appliquent.",
      examples: "7titaaa Shop et Epic7ata Store illustrent des interfaces de boutiques de vêtements. Leur catalogue et leurs parcours permettent d'échanger sur les fonctionnalités pertinentes pour votre commerce. Les fonctionnalités de votre propre boutique sont définies dans votre devis.",
      faq: [
        { question: "Quel est le prix d'un site e-commerce au Maroc ?", answer: "Le tarif de départ est de 5 990 DH. Le devis dépend du catalogue, des variantes, de la gestion attendue et des connexions à d'autres services." },
        { question: "Peut-on proposer le paiement à la livraison ?", answer: "Oui, ce mode peut être prévu. Nous définissons les zones, les frais et la confirmation des commandes selon votre organisation et votre transporteur." },
        { question: "Puis-je gérer mes produits et mon stock ?", answer: "Une interface de gestion fait partie du périmètre à définir. Nous précisons les actions nécessaires : création de produits, modification des prix, quantités et suivi des commandes." },
        { question: "Les frais de paiement en ligne sont-ils inclus ?", answer: "Les frais et contrats du prestataire de paiement sont distincts du développement. L'intégration dépend de ses conditions et de votre compte marchand." },
      ],
    },
    webApp: {
      heading: "Développement d'applications web sur mesure au Maroc",
      intro: "Lorsque vos outils ne suivent plus votre organisation, une application web peut rassembler vos données et simplifier le travail quotidien. À Rabat, je développe des solutions sur mesure pour les entreprises au Maroc, à partir de leurs processus réels et des besoins de leurs utilisateurs.",
      audience: "Cette offre s'adresse aux PME et équipes qui travaillent avec plusieurs fichiers, ressaisissent les mêmes informations ou manquent de visibilité sur leur activité. Une application peut servir à gérer un stock, suivre des dossiers ou construire un tableau de bord. Un cadrage initial permet de vérifier si un développement spécifique est justifié.",
      benefits: [
        "Rassembler les informations utiles dans une interface commune à votre équipe.",
        "Réduire les tâches répétitives grâce à des règles métier et des traitements définis ensemble.",
        "Adapter les accès aux responsabilités des utilisateurs et rendre les actions plus faciles à suivre.",
      ],
      features: [
        "Interfaces de gestion et tableaux de bord centrés sur vos indicateurs utiles.",
        "Authentification et droits d'accès adaptés aux différents profils.",
        "Formulaires, recherche et gestion de données selon vos règles métier.",
        "Imports, exports et connexions API à étudier selon vos outils existants.",
      ],
      process: [
        { title: "Analyse métier", description: "Nous décrivons le fonctionnement actuel, les utilisateurs et les difficultés à résoudre." },
        { title: "Périmètre prioritaire", description: "Nous choisissons les fonctions indispensables à une première version et les critères de validation." },
        { title: "Développement progressif", description: "Je construis les écrans et traitements, avec des validations sur des cas représentatifs de votre activité." },
        { title: "Déploiement et suivi", description: "Nous préparons la mise en service, les données et les besoins de maintenance ou d'évolution." },
      ],
      pricing: "Développement à partir de 15 000 DH. Le budget dépend des rôles, des workflows, des données à reprendre et des intégrations. Le devis décrit la première version et distingue les évolutions futures, l'hébergement et la maintenance.",
      examples: "Forkify illustre la recherche et la présentation de données issues d'une API. Bankist Dashboard est un projet de démonstration d'interface bancaire, sans service bancaire réel. Ces exemples montrent des interactions et ne constituent pas des logiciels métier prêts à être déployés dans votre entreprise.",
      faq: [
        { question: "Quand choisir une application sur mesure ?", answer: "Elle est pertinente lorsque des outils existants ne couvrent pas vos règles métier ou vos échanges de données. Nous étudions d'abord les besoins pour éviter de développer des fonctions inutiles." },
        { question: "Peut-on commencer par une version limitée ?", answer: "Oui. Nous pouvons définir une première version autour des fonctions prioritaires, puis chiffrer séparément les évolutions après les premiers retours d'usage." },
        { question: "L'application peut-elle se connecter à mes outils ?", answer: "Cela dépend des API, des droits d'accès et des formats disponibles. Chaque intégration est vérifiée et chiffrée avant d'être incluse dans le projet." },
        { question: "Comment sont prévus les accès et les sauvegardes ?", answer: "Les rôles, les données sensibles, l'hébergement et les sauvegardes sont étudiés au cadrage. Les responsabilités de suivi sont précisées dans l'offre de maintenance retenue." },
      ],
    },
    hosting: {
      heading: "Hébergement et maintenance de site web au Maroc",
      intro: "La mise en ligne est le début de la vie de votre site. Je vous accompagne pour choisir un hébergement adapté, gérer le domaine et organiser le suivi technique de votre site internet au Maroc. L'objectif est de disposer d'un cadre clair pour les sauvegardes, les mises à jour et l'assistance.",
      audience: "Ce service s'adresse aux indépendants, commerçants et PME qui souhaitent confier le suivi technique de leur site à un interlocuteur identifié. Il peut accompagner un nouveau projet ou la reprise d'un site existant après vérification de sa technologie, de ses accès et de son état.",
      benefits: [
        "Identifier qui s'occupe de l'hébergement, des renouvellements et des demandes techniques.",
        "Prévoir des sauvegardes et une méthode de restauration selon les besoins du site.",
        "Planifier les mises à jour et les interventions au lieu de les découvrir au moment d'un incident.",
      ],
      features: [
        "Choix et configuration de l'hébergement selon la technologie et les ressources nécessaires.",
        "Gestion du nom de domaine, du DNS et de la configuration HTTPS selon l'offre retenue.",
        "Sauvegardes, vérifications et mises à jour dont la fréquence est définie dans le devis.",
        "Assistance technique et corrections selon le périmètre et les délais convenus.",
      ],
      process: [
        { title: "État des lieux", description: "Nous identifions le site, sa technologie, les accès disponibles et les contrats existants." },
        { title: "Choix de l'offre", description: "Nous définissons l'hébergement, les sauvegardes, les responsabilités et le périmètre d'assistance." },
        { title: "Configuration ou migration", description: "Je prépare les réglages, puis nous vérifions les pages et formulaires après la mise en service." },
        { title: "Suivi", description: "Les renouvellements, mises à jour et demandes techniques suivent les modalités convenues." },
      ],
      pricing: "L'hébergement commence à 790 DH/an. Ce montant n'est pas un forfait de maintenance complet : le domaine, les migrations, les ressources supplémentaires et la maintenance sont précisés dans le devis selon le site et le niveau de suivi souhaité.",
      examples: "Une boutique comme 7titaaa Shop et un portfolio ont des contraintes différentes en matière de données, de trafic et de mises à jour. Ces projets permettent d'expliquer le choix d'une architecture ; les liens du portfolio ne prouvent pas l'existence d'un contrat de maintenance.",
      faq: [
        { question: "Que comprend le tarif de 790 DH/an ?", answer: "Il s'agit du tarif de départ de l'hébergement. Les ressources, le domaine et les éventuels services complémentaires sont précisés dans le devis ; la maintenance est définie séparément." },
        { question: "Pouvez-vous reprendre un site existant ?", answer: "Une reprise peut être étudiée après vérification de la technologie, de l'état du site et des accès. Une migration ou une remise à niveau peut être nécessaire et sera chiffrée avant intervention." },
        { question: "À quelle fréquence le site est-il sauvegardé ?", answer: "La fréquence, la conservation et la procédure de restauration sont convenues selon la fréquence de modification de vos données et les possibilités de l'hébergement." },
        { question: "L'assistance est-elle disponible en permanence ?", answer: "Les horaires, les canaux de contact et les délais d'intervention sont convenus dans l'offre. Aucun support 24 h/24 ni délai garanti n'est annoncé sans engagement spécifique." },
      ],
    },
  },
  en: {
    website: {
      heading: "Business website development in Morocco",
      intro: "Your website should explain what you do and make it easy to contact you. Based in Rabat, I build professional business websites for entrepreneurs and small businesses in Morocco, with clear service information and a layout that works on mobile.",
      audience: "This service suits independent professionals, retailers, tradespeople and small businesses that need to present their services online. It can cover a first website or a redesign when an existing site no longer represents the business. If you need to sell products directly, consider the e-commerce service instead.",
      benefits: ["Keep your services, contact details and service area in one accessible place.", "Guide visitors towards a useful action: requesting a quote, calling or sending a message.", "Present your business clearly on phones, tablets and computers."],
      features: ["Business, service and contact pages agreed around your actual content.", "Responsive design using your brand identity, text and images.", "Contact forms and links to your business communication channels.", "Organized headings, page metadata and optimized images to support search discovery."],
      process: [
        { title: "Discovery", description: "We identify your audience, services and the enquiries you want to receive." },
        { title: "Structure and content", description: "We agree on pages, copy and images before integration." },
        { title: "Build and review", description: "I develop the site and share it for content and mobile usability checks." },
        { title: "Launch", description: "After approval, we prepare the domain, hosting and instructions for ongoing management." },
      ],
      pricing: "Website development starts at 2,990 MAD. Your quote specifies the page count, required content and options. Copywriting, translations, the domain, hosting and maintenance are confirmed separately according to the agreed scope.",
      examples: "The Bankist landing page demonstrates service presentation for a fictional bank. The developer portfolio shows another way to organize a personal identity and selected work. These examples help discuss structure and interface choices without implying commercial results.",
      faq: [
        { question: "How much does a business website cost in Morocco?", answer: "The starting price is 2,990 MAD. The final price depends on pages, content and features. A written quote sets out what is included before development begins." },
        { question: "Can the website be in French and English?", answer: "Yes, a bilingual version can be included. We agree on which pages need translation, who supplies the translated text and the additional scope." },
        { question: "Will my website appear on Google?", answer: "I prepare the technical SEO foundations. Indexing and rankings also depend on content, competition and ongoing work; no particular search position is guaranteed." },
        { question: "How long does development take?", answer: "We agree on a schedule after confirming pages and features. The availability of your text, images and feedback affects the launch date." },
      ],
    },
    ecommerce: {
      heading: "E-commerce website development in Morocco",
      intro: "Turn your catalog into an online store that fits the way you sell. I develop e-commerce websites for retailers and brands in Morocco, connecting product presentation, inventory and order handling in a coherent shopping experience.",
      audience: "This service is for retailers, brands and small businesses ready to sell products online. It can complement a physical shop or organize sales currently received through messages. We start with your products, variants, delivery areas and order management process.",
      benefits: ["Present products with clear specifications, prices and availability.", "Centralize orders to reduce manual re-entry and follow their progress.", "Give mobile shoppers a clear route from browsing to order confirmation."],
      features: ["Product categories, product pages and variants according to your catalog.", "Cart, checkout and product and inventory management screens.", "Delivery methods and cash on delivery when they fit your business.", "Online payments subject to the provider, merchant eligibility and applicable fees."],
      process: [
        { title: "Sales requirements", description: "We map your catalog, inventory, deliveries and order handling." },
        { title: "Customer journey", description: "We define product pages, checkout and the information needed to place an order." },
        { title: "Build and test", description: "I develop the store and we test orders, stock changes and the selected payment methods." },
        { title: "Launch", description: "We check the initial catalog and how to manage the store before opening it." },
      ],
      pricing: "Online store development starts at 5,990 MAD. Catalog size, variants and integrations determine the final quote. Payment commissions, delivery fees, subscriptions and external services are listed separately when applicable.",
      examples: "7titaaa Shop and Epic7ata Store demonstrate clothing store interfaces. Their catalogs and shopping flows provide useful starting points for discussing your requirements. Your own store's features are confirmed in its quotation.",
      faq: [
        { question: "How much does an e-commerce website cost in Morocco?", answer: "The starting price is 5,990 MAD. The quote depends on your catalog, variants, management requirements and connections to other services." },
        { question: "Can I offer cash on delivery?", answer: "Yes, this can be included. We define delivery areas, fees and order confirmation around your business and delivery partner." },
        { question: "Can I manage products and inventory myself?", answer: "Management screens form part of the agreed scope. We specify actions such as adding products, updating prices and stock, and reviewing orders." },
        { question: "Are online payment fees included?", answer: "Payment provider fees and contracts are separate from development. Integration depends on the provider's conditions and your merchant account." },
      ],
    },
    webApp: {
      heading: "Custom web application development in Morocco",
      intro: "When your tools no longer fit the way you work, a web application can bring your data together and simplify daily operations. Based in Rabat, I develop custom solutions for businesses in Morocco around their actual processes and users.",
      audience: "This service is for small businesses and teams working across multiple spreadsheets, entering the same information repeatedly or struggling to monitor their activity. An application could support inventory, case tracking or a business dashboard. Initial discovery helps decide whether custom development is justified.",
      benefits: ["Bring useful information into a shared interface for your team.", "Reduce repetitive work with clearly defined business rules and automated tasks.", "Adapt access to users' responsibilities and make actions easier to track."],
      features: ["Management screens and dashboards focused on the indicators you need.", "Authentication and permissions adapted to different user roles.", "Forms, search and data management based on your business rules.", "Imports, exports and API connections assessed against your existing tools."],
      process: [
        { title: "Business discovery", description: "We describe current processes, users and the problems to solve." },
        { title: "Priorities", description: "We choose the essential features for a first version and agree on acceptance criteria." },
        { title: "Iterative development", description: "I build screens and workflows, reviewing them against representative business scenarios." },
        { title: "Deployment and support", description: "We prepare the launch, data setup and requirements for maintenance or later improvements." },
      ],
      pricing: "Custom development starts at 15,000 MAD. Roles, workflows, data migration and integrations determine the budget. The quote describes the first version and distinguishes future changes, hosting and maintenance.",
      examples: "Forkify demonstrates searching and displaying information from an API. Bankist Dashboard is a banking interface demonstration, with no real banking service. These examples illustrate interactions; they are not business systems ready for deployment in your company.",
      faq: [
        { question: "When should I choose a custom application?", answer: "It can be useful when existing tools do not cover your business rules or data flows. We first review requirements to avoid building features you do not need." },
        { question: "Can we start with a smaller version?", answer: "Yes. We can scope a first release around the most useful features, then quote further improvements separately after user feedback." },
        { question: "Can it connect to my existing tools?", answer: "This depends on the available APIs, permissions and data formats. Each integration is reviewed and priced before it becomes part of the project." },
        { question: "How are access and backups handled?", answer: "We review roles, sensitive data, hosting and backups during discovery. Ongoing responsibilities are specified in the selected maintenance agreement." },
      ],
    },
    hosting: {
      heading: "Website hosting and maintenance in Morocco",
      intro: "Launching a website is the start of its working life. I help you choose hosting, manage your domain and organize ongoing technical support in Morocco, with clear arrangements for backups, updates and assistance.",
      audience: "This service suits independent professionals, retailers and small businesses that want an identified contact for technical management. It can accompany a new project or cover an existing website after a review of its technology, access credentials and current condition.",
      benefits: ["Know who handles hosting, renewals and technical requests.", "Plan backups and a recovery approach suited to your site's data.", "Schedule updates and interventions before an incident forces the issue."],
      features: ["Hosting selection and setup based on the site's technology and resource requirements.", "Domain, DNS and HTTPS configuration according to the agreed package.", "Backups, checks and updates at frequencies specified in your quote.", "Technical assistance and corrections within the agreed scope and response arrangements."],
      process: [
        { title: "Review", description: "We identify the site, technology, available access and existing contracts." },
        { title: "Service scope", description: "We define hosting, backups, responsibilities and the level of assistance." },
        { title: "Setup or migration", description: "I prepare the configuration, then we check pages and forms after launch." },
        { title: "Ongoing support", description: "Renewals, updates and technical requests follow the agreed arrangements." },
      ],
      pricing: "Hosting starts at 790 MAD per year. This is not a full maintenance package: domain fees, migrations, extra resources and maintenance are specified in the quote according to the website and level of support required.",
      examples: "A store such as 7titaaa Shop and a portfolio have different data, traffic and update requirements. These projects help explain architectural choices; portfolio links do not establish an ongoing maintenance contract.",
      faq: [
        { question: "What does the 790 MAD annual price cover?", answer: "It is the starting hosting price. Resources, domain fees and optional services are specified in the quote; maintenance is scoped separately." },
        { question: "Can you take over an existing website?", answer: "This can be assessed after reviewing its technology, condition and access. A migration or initial update may be required and will be priced before work begins." },
        { question: "How often will my website be backed up?", answer: "Backup frequency, retention and recovery procedures are agreed according to how often your data changes and what the hosting platform supports." },
        { question: "Is support available around the clock?", answer: "Hours, contact channels and response arrangements are agreed in the service offer. No 24-hour availability or guaranteed response time is promised without a specific agreement." },
      ],
    },
  },
};
