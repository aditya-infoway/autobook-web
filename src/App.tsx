import { useEffect, useState } from "react";
import type { LucideIcon } from "lucide-react";
import { ChevronRight, House, Layers, Tag } from "lucide-react";
import { AppLink } from "./components/Link";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { WhatsAppButton } from "./components/WhatsAppButton";
import { BreadcrumbMenu } from "./components/BreadcrumbMenu";
import { currentRoute, type RouteKey } from "./types/routes";
import { HomePage } from "./pages/HomePage";
import { DetailPage } from "./pages/PlatformPages";
import { SolutionsPage, SolutionDetailPage } from "./pages/SolutionPages";
import { IntegrationsPage } from "./pages/BusinessPages";
import { ContactPage } from "./pages/ContactPage";
import { PricingPage } from "./pages/PricingPage";
import { CompanyPage } from "./pages/CompanyPage";
import { CareersPage } from "./pages/CareersPage";
import { SecurityPage } from "./pages/SecurityPage";
import { SupportPage } from "./pages/SupportPage";
import { SalesCrmModulePage } from "./pages/SalesCrmModulePage";
import { PurchaseInventoryModulePage } from "./pages/PurchaseInventryModulePage";
import { FinanceBankingModulePage } from "./pages/FinanceBankingModulePage";
import { ServiceWorkshopModulePage } from "./pages/ServiceWorkShopeModulePage";
import { VehicleGateModulePage } from "./pages/VehicaleGteModulePage";
import { HrPayrollModulePage } from "./pages/HrPayrollModulEPage";
import { CarDealershipPage } from "./pages/CarDealershipPage";
import { TwoWheelerDealerPage } from "./pages/TwoWheelerDealerPage";
import { EvDealerPage } from "./pages/EvDealerPage";
import { CommercialDealerPage } from "./pages/CommercialDealerPage";
import { PlatformOverviewPage } from "./pages/PlatformOverviewPage";

// pages that get the shared breadcrumb (Home > Group > Page) from here
const crumbGroup: Partial<Record<RouteKey, "modules" | "industries" | "company">> = {
  "mod-sales-crm": "modules",
  "mod-purchase-inventory": "modules",
  "mod-finance-banking": "modules",
  "mod-service-workshop": "modules",
  "mod-vehicle-gate": "modules",
  "mod-hr-payroll": "modules",
  "ind-car": "industries",
  "ind-two-wheeler": "industries",
  "ind-ev": "industries",
  "ind-commercial": "industries",
  company: "company",
  careers: "company",
  security: "company",
  support: "company",
};

// simple breadcrumb (Home > Page) for pages that are not inside a menu group
const simpleCrumb: Partial<Record<RouteKey, { label: string; icon: LucideIcon }>> = {
  platform: { label: "Platform", icon: Layers },
  pricing: { label: "Pricing", icon: Tag },
};

function SimpleBreadcrumb({ label, icon: Icon }: { label: string; icon: LucideIcon }) {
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
        <li
          aria-current="page"
          className="flex items-center gap-1 whitespace-nowrap px-1 py-1 text-xs font-bold text-[#e30613] sm:gap-2 sm:px-2 sm:text-sm"
        >
          <Icon size={16} />
          {label}
        </li>
      </ol>
    </nav>
  );
}

function App() {
  const [route, setRoute] = useState<RouteKey>(currentRoute());
  useEffect(() => {
    const change = () => {
      setRoute(currentRoute());
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);
  const page =
    route === "home" ? (
      <HomePage />
    ) : route === "platform" ? (
      <PlatformOverviewPage />
    ) : route === "customer-360" || route === "analytics-ai" ? (
      <DetailPage route={route} />
    ) : route === "mod-sales-crm" ? (
      <SalesCrmModulePage />
    ) : route === "mod-purchase-inventory" ? (
      <PurchaseInventoryModulePage />
    ) : route === "mod-finance-banking" ? (
      <FinanceBankingModulePage />
    ) : route === "mod-service-workshop" ? (
      <ServiceWorkshopModulePage />
    ) : route === "mod-vehicle-gate" ? (
      <VehicleGateModulePage />
    ) : route === "mod-hr-payroll" ? (
      <HrPayrollModulePage />
    ) : route === "ind-car" ? (
      <CarDealershipPage />
    ) : route === "ind-two-wheeler" ? (
      <TwoWheelerDealerPage />
    ) : route === "ind-ev" ? (
      <EvDealerPage />
    ) : route === "ind-commercial" ? (
      <CommercialDealerPage />
    ) : route === "solutions" ? (
      <SolutionsPage />
    ) : route === "sales-crm" ||
      route === "workshop" ||
      route === "leadership" ? (
      <SolutionDetailPage route={route} />
    ) : route === "integrations" ? (
      <IntegrationsPage />
    ) : route === "pricing" ? (
      <PricingPage />
    ) : route === "company" ? (
      <CompanyPage />
    ) : route === "careers" ? (
      <CareersPage />
    ) : route === "security" ? (
      <SecurityPage />
    ) : route === "support" ? (
      <SupportPage />
    ) : (
      <ContactPage />
    );
  const group = crumbGroup[route];
  const simple = simpleCrumb[route];
  return (
    <main className="min-h-screen overflow-x-clip bg-white">
      <Header />
      <div className="page-shell">
        {group && <BreadcrumbMenu group={group} current={route} />}
        {simple && <SimpleBreadcrumb label={simple.label} icon={simple.icon} />}
        {page}
      </div>
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
export default App;