import "@/styles/globals.scss";
import { siteName, siteOrigin } from "./site-metadata";

export const metadata = {
  metadataBase: new URL(siteOrigin),
  title: siteName,
  applicationName: siteName,
  icons: { icon: "/assets/software-boyaca-icon.png" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es-CO">
      <body>{children}</body>
    </html>
  );
}
