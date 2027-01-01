import {
  ArrowUp,
  BadgeIndianRupee,
  Bike,
  Briefcase,
  Building2,
  Car,
  Landmark,
  LayoutDashboard,
  LifeBuoy,
  Mail,
  MapPin,
  MessageSquare,
  Package,
  Phone,
  ScanLine,
  ShieldCheck,
  Tag,
  Truck,
  Users,
  Wrench,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { AppLink } from "./Link";
import type { RouteKey } from "../types/routes";
import { companyLinks, industryLinks, moduleLinks } from "../data/navigation";

// Change these to your real details.
const CONTACT_EMAIL = "autobook39@gmail.com";
const CONTACT_PHONE = "+91 90815 40775";
const CONTACT_ADDRESS = [
  "TF 318-319, AppleWood Prime,",
  "Opp. Moti Place Township,",
  "Junagadh, Gujarat, India",
];

const platformLinks: { label: string; route: RouteKey }[] = [
  { label: "Platform overview", route: "platform" },
  { label: "Pricing", route: "pricing" },
  { label: "Contact us", route: "contact" },
];

// One icon for every link. The key is the route name.
const icons: Partial<Record<RouteKey, LucideIcon>> = {
  platform: LayoutDashboard,
  pricing: Tag,
  contact: MessageSquare,
  "mod-sales-crm": Users,
  "mod-purchase-inventory": Package,
  "mod-finance-banking": Landmark,
  "mod-service-workshop": Wrench,
  "mod-vehicle-gate": ScanLine,
  "mod-hr-payroll": BadgeIndianRupee,
  "ind-car": Car,
  "ind-two-wheeler": Bike,
  "ind-ev": Zap,
  "ind-commercial": Truck,
  company: Building2,
  careers: Briefcase,
  security: ShieldCheck,
  support: LifeBuoy,
};

const linkClass =
  "inline-flex items-center gap-2 py-1 text-sm text-slate-300! no-underline transition duration-200 hover:translate-x-1 hover:text-white!";

function Column({ title, links }: { title: string; links: { label: string; route: RouteKey }[] }) {
  return (
    <div>
      <h3 className="m-0! mb-3! font-hand text-lg! font-bold! text-white!">{title}</h3>
      <ul className="m-0 flex list-none flex-col p-0">
        {links.map((l) => {
          const Icon = icons[l.route] ?? ArrowUp;
          return (
            <li key={l.route}>
              <AppLink route={l.route} className={linkClass}>
                <Icon size={15} className="shrink-0 text-[#e30613]" />
                {l.label}
              </AppLink>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#0b1630] px-4 pb-6 pt-14 text-slate-300">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr]">
          {/* brand + contact */}
          <div className="col-span-2 lg:col-span-1">
            <AppLink route="home" className="inline-block no-underline">
              <img src="/autobook-logo.webp" alt="AutoBook" className="h-9 w-auto" />
            </AppLink>
            <p className="m-0! mt-4! max-w-xs text-sm leading-6 text-slate-300!">
              One system for every showroom, workshop and branch. Sales, stock, accounts, service and people in one place.
            </p>
            <ul className="m-0 mt-5 flex list-none flex-col gap-2.5 p-0 text-sm">
              <li className="flex items-start gap-2.5">
                <Mail size={16} className="mt-0.5 shrink-0 text-[#e30613]" />
                <a href={`mailto:${CONTACT_EMAIL}`} className="break-all text-slate-300! no-underline hover:text-white!">
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone size={16} className="mt-0.5 shrink-0 text-[#e30613]" />
                <a href={`tel:${CONTACT_PHONE.replace(/\s/g, "")}`} className="text-slate-300! no-underline hover:text-white!">
                  {CONTACT_PHONE}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="mt-0.5 shrink-0 text-[#e30613]" />
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT_ADDRESS.join(" "))}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-300! no-underline hover:text-white!"
                >
                  {CONTACT_ADDRESS.map((line) => (
                    <span key={line} className="block leading-6">
                      {line}
                    </span>
                  ))}
                </a>
              </li>
            </ul>
          </div>

          <Column title="Platform" links={platformLinks} />
          <Column title="Modules" links={moduleLinks} />
          <Column title="Industries" links={industryLinks} />
          <Column title="Company" links={companyLinks} />
        </div>

        {/* bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-0 border-t border-solid border-white/15 pt-6 sm:flex-row">
          <p className="m-0! text-center text-xs text-slate-400! sm:text-left">
            © {new Date().getFullYear()} AutoBook. All rights reserved.
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-solid border-white/25 bg-transparent px-4 py-2 text-xs font-bold text-white transition duration-200 hover:bg-[#e30613] hover:border-[#e30613]"
          >
            Back to top <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}