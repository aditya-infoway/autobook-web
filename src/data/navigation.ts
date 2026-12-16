import type { RouteKey } from "../types/routes";

export const platformLinks: { label: string; route: RouteKey }[] = [
  { label: "Platform overview", route: "platform" },
  { label: "Customer 360°", route: "customer-360" },
  { label: "Analytics & AI", route: "analytics-ai" },
];
export const solutionLinks: { label: string; route: RouteKey }[] = [
  { label: "Sales & CRM", route: "sales-crm" },
  { label: "Workshop management", route: "workshop" },
  { label: "Dealer leadership", route: "leadership" },
];
export const companyLinks: { label: string; route: RouteKey }[] = [
  { label: "Our story", route: "company" },
  { label: "Careers", route: "careers" },
  { label: "Security", route: "security" },
  { label: "Help & support", route: "support" },
];
export const brandLogos = [
  "suzuki",
  "honda",
  "hyundai",
  "tata",
  "mahindra",
  "bajaj",
  "tvs",
  "eicher",
  "hero",
  "toyota",
];
