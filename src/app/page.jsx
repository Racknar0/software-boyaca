import SiteHeader from "@/components/SiteHeader/SiteHeader";
import SiteRuntime from "@/components/SiteRuntime/SiteRuntime";
import "@/styles/reference/index.css";
import HomeHero from "./components/HomeHero/HomeHero";
import ClientLogos from "./components/ClientLogos/ClientLogos";
import Manifesto from "./components/Manifesto/Manifesto";
import RecentProjects from "./components/RecentProjects/RecentProjects";
import Services from "./components/Services/Services";
import Method from "./components/Method/Method";
import Team from "./components/Team/Team";
import Reviews from "./components/Reviews/Reviews";
import Contact from "./components/Contact/Contact";
import SiteFooter from "@/components/SiteFooter/SiteFooter";

export const metadata = {"title": "Agencia de diseño con ayuda de la IA | Askane", "description": "De la identidad de marca al sitio Webflow, nuestro equipo crea tu imagen visual y tus interfaces SaaS con ayuda de la IA. Descubre nuestros proyectos y precios."};

export default function Page() {
  return (
    <div className={"page-wrapper is-home"}>
      <SiteHeader />
      <main className={"main-wrapper"}>
        <HomeHero />
        <ClientLogos />
        <Manifesto />
        <RecentProjects />
        <Services />
        <Method />
        <Team />
        <Reviews />
        <Contact />
      </main>
      <SiteFooter home />
      <SiteRuntime page="home" pageId="6af47f5e4d9e3fdd7b395f80" />
    </div>
  );
}
