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

export const metadata = {"title": "Offres et tarifs · Askane, studio de design augmenté", "description": "Brand & web, UX et motion design pour les startups B2B. Services à prix de départ affichés, charte IA et réservation en 15 minutes."};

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
