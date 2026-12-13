export const QUOTE_PROJECT_TYPES = [
  { id: "website", value: "Showcase website" },
  { id: "ecommerce", value: "E-commerce store" },
  { id: "webApp", value: "Custom web application" },
  { id: "redesign", value: "Website redesign" },
  { id: "other", value: "Other project" },
] as const;

export const QUOTE_NEEDS = [
  "design",
  "payments",
  "inventory",
  "multilingual",
  "hosting",
  "maintenance",
  "seo",
] as const;

export const QUOTE_BUDGETS = [
  { id: "under3000", value: "Less than 3,000 MAD" },
  { id: "from3000to6000", value: "3,000 - 6,000 MAD" },
  { id: "from6000to12000", value: "6,000 - 12,000 MAD" },
  { id: "over12000", value: "More than 12,000 MAD" },
  { id: "discuss", value: "To be discussed" },
] as const;

type QuoteSelection = {
  projectType: (typeof QUOTE_PROJECT_TYPES)[number]["id"] | "";
  needs: (typeof QUOTE_NEEDS)[number][];
  budget: (typeof QUOTE_BUDGETS)[number]["id"];
};

export function getQuoteDefaults(service?: string): QuoteSelection {
  switch (service) {
    case "website":
    case "ecommerce":
    case "webApp":
      return { projectType: service, needs: [], budget: "discuss" };
    case "hosting":
      return { projectType: "other", needs: ["hosting", "maintenance"], budget: "discuss" };
    default:
      return { projectType: "", needs: [], budget: "discuss" };
  }
}
