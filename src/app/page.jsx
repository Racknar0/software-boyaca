import SiteHeader from "@/components/SiteHeader/SiteHeader";
import SiteFooter from "@/components/SiteFooter/SiteFooter";
import SiteRuntime from "@/components/SiteRuntime/SiteRuntime";
import HomeBackdrop from "./components/HomeBackdrop/HomeBackdrop";
import HomeHero from "./components/HomeHero/HomeHero";
import Clients from "./components/ClientLogos/ClientLogos";
import Manifesto from "./components/Manifesto/Manifesto";
import RecentProjects from "./components/RecentProjects/RecentProjects";
import Services from "./components/Services/Services";
import Method from "./components/Method/Method";
import Operations from "./components/Team/Team";
import Questions from "./components/Reviews/Reviews";
import Contact from "./components/Contact/Contact";
import { pageMetadata, serviceArea, siteLogo, siteName, siteUrl } from "./site-metadata";

export const metadata = pageMetadata({
  path: "/",
  title: "Diseño de páginas web en Boyacá",
  description: `Diseñamos páginas web, tiendas virtuales y apps móviles en ${serviceArea}. También desarrollamos software a la medida para empresas.`,
});

const siteUrlRoot = siteUrl("/");
const organizationId = siteUrl("/#organizacion");
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: siteName,
      url: siteUrlRoot,
      logo: siteUrl(siteLogo),
      description: metadata.description,
      areaServed: [
        { "@type": "City", name: "Duitama" },
        { "@type": "City", name: "Sogamoso" },
        { "@type": "City", name: "Tunja" },
        { "@type": "AdministrativeArea", name: "Boyacá" },
      ],
    },
    {
      "@type": "WebSite",
      name: siteName,
      url: siteUrlRoot,
      inLanguage: "es-CO",
      publisher: { "@id": organizationId },
    },
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <SiteHeader />
      <HomeBackdrop>
        <main>
          <HomeHero />
          <Clients />
          <Manifesto />
          <Services />
          <RecentProjects />
          <Method />
          <Operations />
          <Questions />
          <Contact />
        </main>
        <SiteFooter home />
      </HomeBackdrop>
      <SiteRuntime />
    </>
  );
}
