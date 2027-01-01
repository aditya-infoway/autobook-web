import type { RouteKey } from "../types/routes";

export const moduleLinks: { label: string; route: RouteKey }[] = [
  { label: "Sales & CRM", route: "mod-sales-crm" },
  { label: "Purchase & Inventory", route: "mod-purchase-inventory" },
  { label: "Finance & Banking", route: "mod-finance-banking" },
  { label: "Service & Workshop", route: "mod-service-workshop" },
  { label: "Vehicle & Gate", route: "mod-vehicle-gate" },
  { label: "HR & Payroll", route: "mod-hr-payroll" },
];

export const industryLinks: { label: string; route: RouteKey }[] = [
  { label: "Car Dealership", route: "ind-car" },
  { label: "Two Wheeler Dealer", route: "ind-two-wheeler" },
  { label: "EV Dealer", route: "ind-ev" },
  { label: "Commercial Dealer", route: "ind-commercial" },
];

export const companyLinks: { label: string; route: RouteKey }[] = [
  { label: "About us", route: "company" },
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