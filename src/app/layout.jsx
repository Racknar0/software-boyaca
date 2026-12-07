import "@/styles/globals.scss";
import WhatsAppFloat from "@/components/WhatsAppFloat/WhatsAppFloat";
import { siteIcon, siteName, siteOrigin } from "./site-metadata";

export const metadata = {
  metadataBase: new URL(siteOrigin),
  title: siteName,
  applicationName: siteName,
  icons: { icon: { url: siteIcon, type: "image/png", sizes: "256x256" } },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es-CO">
      <body>
        {children}
        <WhatsAppFloat />
      </body>
    </html>
  );
}
