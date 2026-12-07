import { services } from "@/app/offres/services";
import "./Services.scss";

export default function Services() {
  return (
    <section id="offres" className="sb-home-services" aria-labelledby="home-servicios-titulo">
      <div className="sb-shell">
        <div className="sb-home-services__header">
          <div>
            <p className="sb-home-services__label">Servicios</p>
            <h2 id="home-servicios-titulo">Desarrollo para cada parte de tu operación.</h2>
          </div>
          <p>Construye un producto nuevo, conecta las herramientas que ya usas o mejora el sistema que mueve tu negocio.</p>
        </div>
        <ul className="sb-home-services__grid">
          {services.map(({ id, title, description }) => (
            <li key={id}>
              <a className="sb-home-services__card" href={`/offres#${id}`} aria-label={`Ver servicio: ${title}`}>
                <span aria-hidden="true" className="sb-home-services__arrow">↗</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </a>
            </li>
          ))}
        </ul>
        <a href="/offres" className="sb-home-services__all">Ver el catálogo de servicios <span aria-hidden="true">↗</span></a>
      </div>
    </section>
  );
}
