import { serviceArea, whatsappUrl } from "../../site-metadata";
import "./HomeHero.scss";

export default function HomeHero() {
  return (
    <section id="hero" className="home-hero_component">
      <img
        src="/assets/pantano-vargas-marfil-inward.png"
        width={1536}
        height={1024}
        fetchPriority="high"
        alt="Interpretación en marfil del Monumento a los Lanceros del Pantano de Vargas"
        className="home-hero_render"
      />
      <div className="sb-shell sb-hero_layout">
        <div className="sb-hero_content">
          <p className="sb-hero_location"><span aria-hidden="true" /> Desde Boyacá, Colombia</p>
          <h1>Páginas web y <em>software a la medida.</em></h1>
          <p className="sb-hero_lead">
            Creamos páginas web, tiendas virtuales y apps móviles para empresas. Desarrollamos software a la medida y automatizamos procesos con IA en <strong>{serviceArea}</strong>.
          </p>
          <div className="sb-hero_actions">
            <a className="sb-button sb-button--primary" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              Escríbenos por WhatsApp <span aria-hidden="true">↗</span>
            </a>
            <a className="sb-button" href="/offres">
              Ver servicios <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
        <span className="sb-hero_caption" aria-hidden="true">Monumento a los Lanceros del Pantano de Vargas</span>
      </div>
    </section>
  );
}
