import type { LucideIcon } from "lucide-react";
import { Building2, ChevronDown, ChevronRight, House, LayoutGrid } from "lucide-react";
import { AppLink } from "./Link";
import { companyLinks, industryLinks, moduleLinks } from "../data/navigation";
import type { RouteKey } from "../types/routes";

/* =====================================================================
   Shared breadcrumb:  Home  >  Group  >  Current page

   Usage on a page:
     <BreadcrumbMenu group="industries" current="ind-car" />
     <BreadcrumbMenu group="modules" current="mod-sales-crm" />
     <BreadcrumbMenu group="company" current="careers" />

   Clicking "Home" goes home. Clicking the middle crumb (Industries,
   Modules or Company) opens that same dropdown in the HEADER, so the
   menu is defined in one place only. The Header listens for the event
   "autobook:open-menu" (see Header.tsx).
   ===================================================================== */

type Group = "modules" | "industries" | "company";

const groups: Record<Group, { label: string; icon: LucideIcon; links: { label: string; route: RouteKey }[] }> = {
  modules: { label: "Modules", icon: LayoutGrid, links: moduleLinks },
  industries: { label: "Industries", icon: Building2, links: industryLinks },
  company: { label: "Company", icon: Building2, links: companyLinks },
};

export function BreadcrumbMenu({ group, current }: { group: Group; current: RouteKey }) {
  const { label, icon: GroupIcon, links } = groups[group];
  const currentLabel = links.find((l) => l.route === current)?.label ?? "";

  // ask the header to open this dropdown
  const openHeaderMenu = () => {
    window.dispatchEvent(new CustomEvent("autobook:open-menu", { detail: group }));
  };

  return (
    <nav aria-label="Breadcrumb" className="border-0 border-b border-solid border-slate-200 bg-[#f4f5f8]! px-4 py-2">
      <ol className="m-0 mx-auto flex max-w-6xl list-none flex-nowrap items-center gap-0 p-0 sm:gap-1">
        <li>
          <AppLink
            route="home"
            className="flex items-center gap-1.5 whitespace-nowrap rounded-xl px-1 py-1 text-xs font-bold text-[#0b1630] no-underline transition hover:bg-slate-200 sm:gap-2 sm:px-2 sm:text-sm"
          >
            <span className="grid size-7 place-items-center rounded-full bg-[#0b1630] text-white sm:size-8">
              <House size={16} />
            </span>
            Home
          </AppLink>
        </li>

        <li aria-hidden="true" className="text-slate-300">
          <ChevronRight size={16} />
        </li>

        <li>
          <button
            type="button"
            onClick={openHeaderMenu}
            aria-haspopup="menu"
            className="box-border flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-xl border-0 bg-transparent px-1 py-1 text-xs font-bold text-[#0b1630] transition hover:bg-slate-200 sm:gap-2 sm:px-2 sm:text-sm"
          >
            <GroupIcon size={16} className="text-[#e30613]" />
            {label}
            <ChevronDown size={14} />
          </button>
        </li>

        <li aria-hidden="true" className="text-slate-300">
          <ChevronRight size={16} />
        </li>

        <li
          aria-current="page"
          className="whitespace-nowrap rounded bg-slate-200 px-2.5 py-0.5 text-xs font-bold text-[#0b1630] sm:text-sm"
        >
          {currentLabel}
        </li>
      </ol>
    </nav>
  );
}