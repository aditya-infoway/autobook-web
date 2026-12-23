import { useEffect, useState } from "react";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { WhatsAppButton } from "./components/WhatsAppButton";
import { currentRoute, type RouteKey } from "./types/routes";
import { HomePage } from "./pages/HomePage";
import { DetailPage } from "./pages/PlatformPages";
import { SolutionsPage, SolutionDetailPage } from "./pages/SolutionPages";
import { IntegrationsPage, ContactPage } from "./pages/BusinessPages";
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
  return (
    <main className="min-h-screen overflow-x-hidden bg-white">
      <Header />
      <div className="page-shell">{page}</div>
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
export default App;