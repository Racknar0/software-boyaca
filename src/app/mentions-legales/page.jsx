import SiteRuntime from "@/components/SiteRuntime/SiteRuntime";
import "@/styles/reference/mentions-legales.css";
import LegalContent from "./components/LegalContent/LegalContent";

export const metadata = {"title": "Mentions légales · Askane", "description": "Mentions légales du site Askane : présentation du site, conditions d’utilisation, propriété intellectuelle, gestion des données personnelles et cookies."};

export default function Page() {
  return (
    <div className={"page-wrapper"}>
      <LegalContent />
      <SiteRuntime page="legal" pageId="695fe687dbf5be68d4c14a4d" />
    </div>
  );
}
