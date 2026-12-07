export const siteName = "Software Boyacá";
export const siteOrigin = "https://software-boyaca.com";
export const siteLogo = "/assets/software-boyaca-vertical.png";
export const siteIcon = "/assets/software-boyaca-map-icon.png";
export const serviceArea = "Duitama, Sogamoso, Tunja y Boyacá";
const whatsappMessage = "Hola, vengo de la web de Software Boyacá y quiero contarles sobre mi proyecto.";
export const whatsappUrl = `https://wa.me/573132588093?text=${encodeURIComponent(whatsappMessage)}`;

export function siteUrl(path) {
  if (path === "/") return siteOrigin;
  return new URL(path, siteOrigin).href;
}

export function pageMetadata({ path, title, description }) {
  const url = siteUrl(path);
  const fullTitle = `${title} | ${siteName}`;

  return {
    title: fullTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName,
      locale: "es_CO",
      title: fullTitle,
      description,
      url,
      images: [{
        url: siteUrl("/assets/pantano-vargas-marfil-inward.png"),
        width: 1536,
        height: 1024,
        alt: "Monumento a los Lanceros del Pantano de Vargas",
      }],
    },
  };
}
