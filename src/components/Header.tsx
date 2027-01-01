import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Mail, Menu, Phone, X } from "lucide-react";
import { companyLinks, industryLinks, moduleLinks } from "../data/navigation";
import { AppLink } from "./Link";

function Brand() {
  return (
    <AppLink route="home" className="brand shrink-0">
      <img src="/autobook-logo.webp" alt="AutoBook" className="block h-9! w-auto! max-w-none! md:h-10!" />
    </AppLink>
  );
}
function Dropdown({
  label,
  items,
  expanded,
  onToggle,
}: {
  label: string;
  items: typeof moduleLinks;
  expanded: boolean;
  onToggle: () => void;
}) {
  return (
    <div className={expanded ? "dropdown is-expanded" : "dropdown"}>
      <button
        type="button"
        aria-expanded={expanded}
        aria-haspopup="menu"
        onClick={(event) => {
          event.stopPropagation();
          onToggle();
        }}
      >
        {label}
        <ChevronDown size={14} />
      </button>
      <div className="dropdown-menu" role="menu" aria-label={`${label} menu`}>
        {items.map((item) => (
          <AppLink route={item.route} key={item.route}>
            {item.label}
          </AppLink>
        ))}
      </div>
    </div>
  );
}
export function Header() {
  const [open, setOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const closeMenus = (event: MouseEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) {
        setActiveDropdown(null);
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", closeMenus);
    return () => document.removeEventListener("mousedown", closeMenus);
  }, []);

  // the breadcrumb asks the header to open one of its dropdowns
  useEffect(() => {
    const openFromBreadcrumb = (event: Event) => {
      const name = (event as CustomEvent<string>).detail;
      window.scrollTo({ top: 0, behavior: "smooth" });
      // on phones the menu lives in the side panel, so open that first
      const burger = headerRef.current?.querySelector(".mobile-menu");
      const onPhone = burger ? getComputedStyle(burger).display !== "none" : false;
      if (onPhone) setOpen(true);
      setActiveDropdown(name);
    };
    window.addEventListener("autobook:open-menu", openFromBreadcrumb);
    return () => window.removeEventListener("autobook:open-menu", openFromBreadcrumb);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("nav-sidebar-open", open);
    return () => document.body.classList.remove("nav-sidebar-open");
  }, [open]);

  const closeSidebar = () => {
    setOpen(false);
    setActiveDropdown(null);
  };

  const toggleDropdown = (name: string) => {
    setActiveDropdown((active) => (active === name ? null : name));
  };

  const navMenu = (
    <>
      <AppLink route="platform">Platform</AppLink>
      <Dropdown
        label="Modules"
        items={moduleLinks}
        expanded={activeDropdown === "modules"}
        onToggle={() => toggleDropdown("modules")}
      />
      <Dropdown
        label="Industries"
        items={industryLinks}
        expanded={activeDropdown === "industries"}
        onToggle={() => toggleDropdown("industries")}
      />
      
      <AppLink route="pricing">Pricing</AppLink>
      <Dropdown
        label="Company"
        items={companyLinks}
        expanded={activeDropdown === "company"}
        onToggle={() => toggleDropdown("company")}
      />

    </>
  );

  return (
    <header className="site-header sticky! top-0! z-[1000]! rounded-b-[24px]! md:rounded-b-[40px]!" ref={headerRef}>
      <nav className="container nav box-border px-4! md:px-6!" aria-label="Main">
        <Brand />
        <div
          className="nav-links nav-links--desktop"
          onClick={(event) => {
            if ((event.target as HTMLElement).closest("a")) {
              setActiveDropdown(null);
            }
          }}
        >
          {navMenu}
        </div>
        <div className="nav-actions shrink-0 gap-3">
          <button
            type="button"
            className="mobile-menu"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            onClick={() => {
              setOpen(!open);
              setActiveDropdown(null);
            }}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
          <AppLink route="contact" className="button nav-cta shrink-0 whitespace-nowrap shadow-none">
            Book a demo <ArrowRight size={15} />
          </AppLink>
        </div>
      </nav>
      <button
        type="button"
        className={`${open ? "sidebar-backdrop is-visible" : "sidebar-backdrop"} inset-0! top-0! z-[1001]!`}
        aria-label="Close navigation"
        tabIndex={open ? 0 : -1}
        onClick={closeSidebar}
      />
      <aside
        className={`${open ? "mobile-sidebar is-open" : "mobile-sidebar"} inset-y-0! top-0! right-0! z-[1002]! flex! h-dvh! flex-col! overflow-x-hidden! overflow-y-auto! rounded-l-[28px]!`}
        aria-hidden={!open}
      >
        <div className="mobile-sidebar-head h-[66px]! shrink-0! rounded-tl-[28px]! rounded-tr-none! border-t-[3px]! border-t-[#e20a17]! border-b! border-b-white/15!">
          <Brand />
          <button
            type="button"
            className="mobile-sidebar-close text-white!"
            aria-label="Close navigation"
            onClick={closeSidebar}
          >
            <X size={22} className="stroke-white! text-white!" />
          </button>
        </div>
        <div
          className="nav-links nav-links--mobile ml-0! w-full! flex-1!"
          onClick={(event) => {
            if ((event.target as HTMLElement).closest("a")) {
              closeSidebar();
            }
          }}
        >
          {navMenu}
        </div>
        <div className="mt-auto! shrink-0! border-t! border-t-slate-200! bg-slate-50! px-5! py-5!">
          <p className="m-0! mb-3! text-[11px]! font-bold! tracking-[0.14em]! text-slate-400!">
            CONTACT US
          </p>
          <div className="grid! gap-2.5!">
            <a
              href="tel:+919081540775"
              onClick={closeSidebar}
              className="flex! items-center! gap-3! rounded-xl! px-2! py-1.5! text-sm! font-semibold! text-[#101d3d]! no-underline! transition hover:bg-white!"
            >
              <span className="grid! size-9! shrink-0! place-items-center! rounded-lg! bg-red-50! text-[#e20a17]!">
                <Phone size={16} />
              </span>
              +91 90815 40775
            </a>
            <a
              href="mailto:info@autobook.in"
              onClick={closeSidebar}
              className="flex! items-center! gap-3! rounded-xl! px-2! py-1.5! text-sm! font-semibold! text-[#101d3d]! no-underline! transition hover:bg-white!"
            >
              <span className="grid! size-9! shrink-0! place-items-center! rounded-lg! bg-red-50! text-[#e20a17]!">
                <Mail size={16} />
              </span>
              info@autobook.in
            </a>
          </div>
        </div>
      </aside>
    </header>
  );
}