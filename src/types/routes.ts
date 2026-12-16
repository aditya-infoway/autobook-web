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
  | "support";

export const routePath = (route: RouteKey) =>
  route === "home" ? "#" : `#${route}`;

export function currentRoute(): RouteKey {
  const value = window.location.hash.slice(1) as RouteKey;
  const routes: RouteKey[] = [
    "home",
    "platform",
    "customer-360",
    "analytics-ai",
    "solutions",
    "sales-crm",
    "workshop",
    "leadership",
    "integrations",
    "pricing",
    "company",
    "contact",
    "careers",
    "security",
    "support",
  ];
  return routes.includes(value) ? value : "home";
}
