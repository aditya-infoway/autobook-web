import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { companyLinks, platformLinks, solutionLinks } from "../data/navigation";
import { AppLink } from "./Link";

function Brand() {
  return (
    <AppLink route="home" className="brand">
      <img src="/autobook-logo.webp" alt="AutoBook" />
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
  items: typeof platformLinks;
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
      <Dropdown
        label="Platform"
        items={platformLinks}
        expanded={activeDropdown === "platform"}
        onToggle={() => toggleDropdown("platform")}
      />
      <Dropdown
        label="Solutions"
        items={solutionLinks}
        expanded={activeDropdown === "solutions"}
        onToggle={() => toggleDropdown("solutions")}
      />
      <AppLink route="integrations">Integrations</AppLink>
      <AppLink route="pricing">Pricing</AppLink>
      <Dropdown
        label="Company"
        items={companyLinks}
        expanded={activeDropdown === "company"}
        onToggle={() => toggleDropdown("company")}
      />
      <AppLink route="contact" className="button nav-cta sidebar-cta shadow-none">
        Book a demo <ArrowRight size={15} />
      </AppLink>
    </>
  );

  return (
    <header className="site-header" ref={headerRef}>
      <nav className="container nav" aria-label="Main">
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
        <div className="nav-actions">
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
          <AppLink route="contact" className="button nav-cta shadow-none">
            Book a demo <ArrowRight size={15} />
          </AppLink>
        </div>
      </nav>
      <button
        type="button"
        className={open ? "sidebar-backdrop is-visible" : "sidebar-backdrop"}
        aria-label="Close navigation"
        tabIndex={open ? 0 : -1}
        onClick={closeSidebar}
      />
      <aside
        className={open ? "mobile-sidebar is-open" : "mobile-sidebar"}
        aria-hidden={!open}
      >
        <div className="mobile-sidebar-head">
          <Brand />
          <button
            type="button"
            className="mobile-sidebar-close"
            aria-label="Close navigation"
            onClick={closeSidebar}
          >
            <X size={22} />
          </button>
        </div>
        <div
          className="nav-links nav-links--mobile"
          onClick={(event) => {
            if ((event.target as HTMLElement).closest("a")) {
              closeSidebar();
            }
          }}
        >
          {navMenu}
        </div>
      </aside>
    </header>
  );
}
