import { notFound, redirect } from "next/navigation";
import SiteHeader from "@/components/SiteHeader/SiteHeader";
import SiteFooter from "@/components/SiteFooter/SiteFooter";
import { pageMetadata } from "../../site-metadata";
import { solutions } from "../solutions";
import "../Solutions.scss";

const formerProjectSlugs = new Set([
  "cyruss",
  "formind",
  "gigi",
  "ileo",
  "joko",
  "kali-bio-yr4bn",
  "lbdd",
  "paxity",
  "sifflet-data",
  "supply",
  "tomorro",
  "verlinghem-immo",
]);

export function generateStaticParams() {
  return solutions.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const solution = solutions.find((item) => item.slug === slug);
  if (!solution) return {};

  return pageMetadata({
    path: `/projets/${solution.slug}`,
    title: solution.title,
    description: solution.summary,
  });
}

export default async function SolutionPage({ params }) {
  const { slug } = await params;
  if (formerProjectSlugs.has(slug)) redirect("/#projets");

  const solutionIndex = solutions.findIndex((item) => item.slug === slug);
  if (solutionIndex === -1) notFound();

  const solution = solutions[solutionIndex];
  const nextSolution = solutions[(solutionIndex + 1) % solutions.length];

  return (
    <div className="page-wrapper">
      <SiteHeader active="projects" />
      <main className="solutions-content solution-detail">
        <div className="sb-shell">
          <header className="solutions-intro">
            <a className="solutions-text-link solution-back" href="/#projets"><span aria-hidden="true">←</span> Volver a los ejemplos</a>
            <p className="solutions-kicker">Ejemplo de aplicación <span aria-hidden="true">/</span> {solution.category}</p>
            <h1>{solution.title}</h1>
            <p>{solution.summary}</p>
          </header>

          <section className="solution-context" aria-labelledby="solution-context-title">
            <h2 id="solution-context-title">El reto</h2>
            <p>{solution.context}</p>
          </section>

          <section className="solution-detail-section" aria-labelledby="solution-flow-title">
            <h2 id="solution-flow-title">Cómo funcionaría</h2>
            <ol className="solution-detail-flow">
              {solution.flow.map(([title, description]) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="solution-detail-section" aria-labelledby="solution-scope-title">
            <h2 id="solution-scope-title">Qué podría incluir</h2>
            <dl className="solution-scope">
              {solution.scope.map(([title, description]) => (
                <div key={title}>
                  <dt>{title}</dt>
                  <dd>{description}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="solution-pilot" aria-labelledby="solution-pilot-title">
            <h2 id="solution-pilot-title">Una primera versión</h2>
            <p>{solution.firstRelease}</p>
            <div className="solutions-actions">
              <a className="sb-button sb-button--primary" href="/#contact">Hablar sobre una solución así <span aria-hidden="true">↗</span></a>
              <a className="solutions-text-link" href="/offres">Ver servicios</a>
            </div>
          </section>

          <nav className="solution-next-link" aria-label="Más ejemplos de soluciones">
            <a className="solutions-text-link" href={`/projets/${nextSolution.slug}`}>
              Siguiente ejemplo <span>{nextSolution.title} <span aria-hidden="true">↗</span></span>
            </a>
          </nav>
        </div>
      </main>
      <SiteFooter page="project" />
    </div>
  );
}
