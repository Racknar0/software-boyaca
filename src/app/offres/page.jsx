import SiteHeader from "@/components/SiteHeader/SiteHeader";
import SiteFooter from "@/components/SiteFooter/SiteFooter";
import { pageMetadata } from "../site-metadata";
import OffersHero from "./components/OffersHero/OffersHero";
import ServiceCatalog from "./components/ServiceCatalog/ServiceCatalog";
import QualityCharter from "./components/QualityCharter/QualityCharter";
import OffersProjects from "./components/OffersProjects/OffersProjects";
import OffersFaq from "./components/OffersFaq/OffersFaq";
import "./Offers.scss";

export const metadata = pageMetadata({
  path: "/offres",
  title: "Páginas web, tiendas virtuales y apps",
  description: "Servicios de diseño de páginas web, tiendas virtuales, desarrollo de apps y automatización con IA para empresas de Duitama, Sogamoso y Tunja, Boyacá.",
});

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
