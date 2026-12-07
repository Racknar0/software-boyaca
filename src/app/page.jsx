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

export const metadata = {
  title: { absolute: "Software Boyacá | Desarrollo de software a la medida" },
  description: "Creamos sitios web, apps móviles y sistemas para empresas. Integración de APIs, inteligencia artificial e infraestructura desde Boyacá, Colombia.",
};

export default function Page() {
  return (
    <>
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
