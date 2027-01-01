export type RouteKey =
  | "home"
  | "platform"
  | "customer-360"
  | "analytics-ai"
  | "solutions"
  | "sales-crm"
  | "workshop"
  | "leadership"
  | "integrations"
  | "pricing"
  | "company"
  | "contact"
  | "careers"
  | "security"
  | "support"
  | "mod-sales-crm"
  | "mod-purchase-inventory"
  | "mod-finance-banking"
  | "mod-service-workshop"
  | "mod-vehicle-gate"
  | "mod-hr-payroll"
  | "ind-car"
  | "ind-two-wheeler"
  | "ind-ev"
  | "ind-commercial";

export const routePath = (route: RouteKey) =>
  route === "home" ? "#" : `#${route}`;

const ROUTE_LIST: RouteKey[] = [
  "home",
  "platform",
  "customer-360",
  "analytics-ai",
  "solutions",
  "sales-crm",
  "workshop",
  "leadership",
  "pricing",
  "company",
  "contact",
  "careers",
  "security",
  "support",
  "mod-sales-crm",
  "mod-purchase-inventory",
  "mod-finance-banking",
  "mod-service-workshop",
  "mod-vehicle-gate",
  "mod-hr-payroll",
  "ind-car",
  "ind-two-wheeler",
  "ind-ev",
  "ind-commercial",
];

export function currentRoute(): RouteKey {
  const value = window.location.hash.slice(1) as RouteKey;
  return ROUTE_LIST.includes(value) ? value : "home";
}