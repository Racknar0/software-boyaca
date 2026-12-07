import SiteHeader from "@/components/SiteHeader/SiteHeader";
import SiteFooter from "@/components/SiteFooter/SiteFooter";
import OffersHero from "./components/OffersHero/OffersHero";
import ServiceCatalog from "./components/ServiceCatalog/ServiceCatalog";
import QualityCharter from "./components/QualityCharter/QualityCharter";
import OffersProjects from "./components/OffersProjects/OffersProjects";
import OffersFaq from "./components/OffersFaq/OffersFaq";
import "./Offers.scss";

export const metadata = {
  title: "Servicios de desarrollo de software",
  description: "Desarrollo web y móvil, software a la medida, integraciones con IA, infraestructura, analítica y mantenimiento desde Boyacá, Colombia.",
};

export default function Page() {
  return (
    <div className="page-wrapper">
      <SiteHeader active="offers" />
      <main className="sb-offers">
        <OffersHero />
        <ServiceCatalog />
        <QualityCharter />
        <OffersProjects />
        <OffersFaq />
      </main>
      <SiteFooter page="offers" />
    </div>
  );
}
