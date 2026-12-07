import SiteHeader from "@/components/SiteHeader/SiteHeader";
import SiteFooter from "@/components/SiteFooter/SiteFooter";
import { pageMetadata } from "../site-metadata";
import LegalContent from "./components/LegalContent/LegalContent";

export const metadata = pageMetadata({
  path: "/mentions-legales",
  title: "Acerca de este sitio y privacidad",
  description: "Infórmate sobre el sitio de Software Boyacá y el tratamiento de los datos que ingresas al preparar tu proyecto.",
});

export default function Page() {
  return (
    <>
      <SiteHeader active="legal" />
      <LegalContent />
      <SiteFooter />
    </>
  );
}
