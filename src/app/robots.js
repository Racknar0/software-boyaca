import { siteUrl } from "./site-metadata";

export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: siteUrl("/sitemap.xml"),
  };
}
