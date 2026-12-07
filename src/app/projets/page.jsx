import SiteHeader from "@/components/SiteHeader/SiteHeader";
import SiteFooter from "@/components/SiteFooter/SiteFooter";
import ProjectList from "./components/ProjectList/ProjectList";
import "./Solutions.scss";

export const metadata = {
  title: "Soluciones de software",
  description: "Ejemplos de desarrollo web y móvil, software a la medida, automatización, IA, infraestructura y analítica para empresas.",
};

export default function SolutionsPage() {
  return (
    <div className="page-wrapper">
      <SiteHeader active="projects" />
      <main className="solutions-content">
        <div className="sb-shell">
          <header className="solutions-intro">
            <p className="solutions-kicker">Portafolio de soluciones</p>
            <h1>Software para problemas concretos.</h1>
            <p>Explora cómo podría funcionar una tienda conectada al inventario, una app de trabajo en campo o un asistente que consulte tus documentos.</p>
            <a className="sb-button sb-button--primary" href="#liste">Ver ejemplos <span aria-hidden="true">↓</span></a>
          </header>

          <section id="liste" className="solutions-examples" aria-labelledby="solutions-examples-title">
            <div className="solutions-section-heading">
              <h2 id="solutions-examples-title">Ejemplos de aplicación</h2>
              <p>Cada ejemplo incluye un problema habitual, un flujo de trabajo y el alcance que tendría una primera versión.</p>
            </div>
            <ProjectList />
          </section>

          <section className="solutions-next" aria-labelledby="solutions-next-title">
            <div>
              <h2 id="solutions-next-title">¿Tu empresa tiene un reto parecido?</h2>
              <p>Cuéntanos quién usaría el sistema, qué proceso quieres mejorar y con cuáles herramientas tendría que conectarse.</p>
            </div>
            <div className="solutions-actions">
              <a className="sb-button sb-button--primary" href="/#contact">Cuéntanos tu proyecto <span aria-hidden="true">↗</span></a>
              <a className="solutions-text-link" href="/offres">Ver servicios</a>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter page="projects" />
    </div>
  );
}
