import { services } from "../../services";

export default function ServiceCatalog() {
  return (
    <section className="sb-offers-section" id="services" aria-labelledby="catalogo-titulo">
      <div className="sb-shell">
        <div className="sb-offers-intro">
          <h2 id="catalogo-titulo">¿Qué necesitas resolver?</h2>
          <p>Explora qué puede incluir cada servicio y cómo se aplica a un proyecto real de tu operación.</p>
        </div>
        <nav className="sb-offers-jumps" aria-label="Ir al detalle de un servicio">
          {services.map(({ id, title }) => (
            <a key={id} href={`#${id}`}>{title}</a>
          ))}
        </nav>
        <div className="sb-offers-catalog">
          {services.map(({ id, title, description, example, deliverables }) => (
            <article key={id} id={id} className="sb-offers-card">
              <h3>{title}</h3>
              <p>{description}</p>
              <ul>
                {deliverables.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <p className="sb-offers-card__example"><strong>Un ejemplo</strong> {example}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
