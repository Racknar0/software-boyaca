import ProjectList from "@/app/projets/components/ProjectList/ProjectList";
import "./RecentProjects.scss";

export default function RecentProjects() {
  return (
    <section id="projets" className="home-solutions" aria-labelledby="home-solutions-title">
      <div className="sb-shell">
        <div className="home-solutions_header">
          <div>
            <p className="home-solutions_label">Portafolio de soluciones</p>
            <h2 id="home-solutions-title">¿Qué podemos desarrollar?</h2>
          </div>
          <p>Explora ejemplos de software para vender, organizar el trabajo y conectar los sistemas de tu empresa.</p>
        </div>
        <ProjectList compact />
        <a className="sb-button home-solutions_link" href="/projets">
          Explorar las soluciones <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}
