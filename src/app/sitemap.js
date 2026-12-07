import { solutions } from "./projets/solutions";
import { siteUrl } from "./site-metadata";

export default function sitemap() {
  const paths = [
    "/",
    "/offres",
    "/projets",
    "/mentions-legales",
    ...solutions.map(({ slug }) => `/projets/${slug}`),
  ];

  return paths.map((path) => ({ url: siteUrl(path) }));
}
