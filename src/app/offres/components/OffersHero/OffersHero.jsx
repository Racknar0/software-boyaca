export default function OffersHero() {
  return (
    <section className="sb-offers-hero" aria-labelledby="servicios-titulo">
      <div className="sb-shell sb-offers-hero__layout">
        <div>
          <p className="sb-offers-label">Servicios de desarrollo</p>
          <h1 id="servicios-titulo">Software para hacer que tu empresa <em>funcione mejor.</em></h1>
          <p className="sb-offers-hero__description">
            Desarrollamos software para empresas de Duitama, Sogamoso, Tunja y otros municipios de Boyacá.
            Creamos aplicaciones, conectamos sistemas y preparamos la infraestructura para operar.
          </p>
          <div className="sb-offers-actions">
            <a className="sb-button sb-button--primary" href="#services">Explorar servicios <span aria-hidden="true">↓</span></a>
            <a className="sb-button" href="/#contact">Conversemos sobre tu proyecto <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <figure className="sb-offers-flow">
          <figcaption>Así se conecta un pedido con tu operación</figcaption>
          <ol>
            <li><span>Ventas</span><strong>Pedido confirmado</strong></li>
            <li><span>Inventario</span><strong>Existencias actualizadas</strong></li>
            <li><span>Despacho</span><strong>Equipo notificado</strong></li>
          </ol>
        </figure>
      </div>
    </section>
  );
}
