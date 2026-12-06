import SiteRuntime from "@/components/SiteRuntime/SiteRuntime";
import "@/styles/reference/mentions-legales.css";
import LegalContent from "./components/LegalContent/LegalContent";

export const metadata = {"title": "Aviso legal · Askane", "description": "Aviso legal de Askane: presentación del sitio, condiciones de uso, propiedad intelectual, gestión de datos personales y cookies."};

export default function Page() {
  return (
    <div className={"page-wrapper"}>
      <LegalContent />
      <SiteRuntime page="legal" pageId="695fe687dbf5be68d4c14a4d" />
    </div>
  );
}
