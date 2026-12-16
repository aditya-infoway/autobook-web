import { useEffect, useState } from "react";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { WhatsAppButton } from "./components/WhatsAppButton";
import { currentRoute, type RouteKey } from "./types/routes";
import { HomePage } from "./pages/HomePage";
import { PlatformPage, DetailPage } from "./pages/PlatformPages";
import { SolutionsPage, SolutionDetailPage } from "./pages/SolutionPages";
import {
  IntegrationsPage,
  PricingPage,
  CompanyPage,
  ContactPage,
  ResourcePage,
} from "./pages/BusinessPages";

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
      <PlatformPage />
    ) : route === "customer-360" || route === "analytics-ai" ? (
      <DetailPage route={route} />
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
    ) : route === "careers" || route === "security" || route === "support" ? (
      <ResourcePage route={route} />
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
