import SiteHeader from "@/components/SiteHeader/SiteHeader";
import SiteRuntime from "@/components/SiteRuntime/SiteRuntime";
import "@/styles/reference/projets.css";
import ProjectConstellation from "./components/ProjectConstellation/ProjectConstellation";
import ProjectList from "./components/ProjectList/ProjectList";
import SiteFooter from "@/components/SiteFooter/SiteFooter";
import ProjectPreview from "./components/ProjectPreview/ProjectPreview";

export const metadata = {"title": "Projets · Askane, studio de design augmenté", "description": "Branding, sites web, UX/UI et motion design : glissez dans la constellation des projets Askane et ouvrez un aperçu avant l’étude de cas."};

export default function Page() {
  return (
    <div className={"page-wrapper"}>
      <SiteHeader active="projects" />
      <main className={"main-wrapper"}>
        <ProjectConstellation />
        <ProjectList />
      </main>
      <SiteFooter page="projects" />
      <div className="prj-scrim"></div>
      <ProjectPreview />
      <SiteRuntime page="projects" pageId="6af50bd9e9620656c9b0754a" />
    </div>
  );
}
