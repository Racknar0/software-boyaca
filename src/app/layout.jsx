import "@/styles/globals.scss";

export const metadata = {
  title: { default: "Software Boyacá", template: "%s | Software Boyacá" },
  description: "Desarrollo de software a la medida, aplicaciones web y móviles, automatización e infraestructura desde Boyacá, Colombia.",
  applicationName: "Software Boyacá",
  icons: { icon: "/assets/software-boyaca-icon.png" },
  openGraph: { siteName: "Software Boyacá", locale: "es_CO", type: "website" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es-CO">
      <body>{children}</body>
    </html>
  );
}
