import SiteHeader from "@/components/SiteHeader/SiteHeader";
import SiteFooter from "@/components/SiteFooter/SiteFooter";
import LegalContent from "./components/LegalContent/LegalContent";

export const metadata = {
  title: "Acerca de este sitio y privacidad",
  description: "Información sobre la vista previa de Software Boyacá y el funcionamiento del resumen de proyecto.",
};

export default function Page() {
  return (
    <>
      <SiteHeader active="legal" />
      <LegalContent />
      <SiteFooter />
    </>
  );
}
