import SiteHeader from "@/components/SiteHeader/SiteHeader";
import SiteRuntime from "@/components/SiteRuntime/SiteRuntime";
import "@/styles/reference/offres.css";
import OffersHero from "./components/OffersHero/OffersHero";
import ServiceCatalog from "./components/ServiceCatalog/ServiceCatalog";
import QualityCharter from "./components/QualityCharter/QualityCharter";
import Testimonials from "./components/Testimonials/Testimonials";
import Booking from "./components/Booking/Booking";
import OffersFaq from "./components/OffersFaq/OffersFaq";
import OffersProjects from "./components/OffersProjects/OffersProjects";
import OffersFooter from "./components/OffersFooter/OffersFooter";

export const metadata = {"title": "Servicios y precios · Askane, estudio de diseño aumentado", "description": "Identidad de marca, sitios web, UX y animación para empresas emergentes B2B. Servicios con precios iniciales claros, compromiso con la IA y reserva en 15 minutos."};

export default function Page() {
  return (
    <div className={"page-wrapper"}>
      <SiteHeader active="offers" />
      <main className={"main-wrapper"}>
        <OffersHero />
        <ServiceCatalog />
        <QualityCharter />
        <Testimonials />
        <Booking />
        <OffersFaq />
        <OffersProjects />
        <OffersFooter />
      </main>
      <SiteRuntime page="offers" pageId="6aea0c381d98234e51f4831b" />
    </div>
  );
}
