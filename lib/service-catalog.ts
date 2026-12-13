export const SERVICE_CATALOG = [
  { id: "website", price: 2990, annual: false, projects: [2, 5] },
  { id: "ecommerce", price: 5990, annual: false, projects: [6, 0] },
  { id: "webApp", price: 15000, annual: false, projects: [4, 1] },
  { id: "hosting", price: 790, annual: true, projects: [6, 5] },
] as const;

export type ServiceId = (typeof SERVICE_CATALOG)[number]["id"];
export function isServiceId(id: string): id is ServiceId {
  return SERVICE_CATALOG.some((service) => service.id === id);
}
