import "../SiteHeader/SiteHeader.scss";
import "./SiteFooter.scss";

const footerGroups = [
  {
    label: "Servicios",
    links: [
      ["Software a la medida", "/offres#software"],
      ["Desarrollo web", "/offres#web"],
      ["Aplicaciones móviles", "/offres#movil"],
      ["IA y automatización", "/offres#ia"],
      ["Infraestructura", "/offres#infraestructura"],
    ],
  },
  {
    label: "Software Boyacá",
    links: [
      ["Soluciones", "/projets"],
      ["Cómo trabajamos", "/#metodo"],
      ["Marcas", "/#clientes"],
      ["Preguntas frecuentes", "/#preguntas"],
      ["Contacto", "/#contact"],
    ],
  },
];

export default function SiteFooter({ home = false }) {
  return (
    <footer className="sb-footer">
      <div className="sb-shell">
        <div className="sb-footer_main">
          <div className="sb-footer_intro">
            <a className="sb-brand" href="/">
              <span className="sb-brand_mark" aria-hidden="true"><span /></span>
              <span>Software <strong>Boyacá</strong></span>
            </a>
            <p>Desarrollamos aplicaciones y sistemas para empresas de Duitama, Sogamoso, Tunja y otros municipios de Boyacá.</p>
            {!home && (
              <a className="sb-button sb-button--primary" href="/#contact">
                Cuéntanos tu proyecto <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
          {footerGroups.map(({ label, links }) => (
            <div className="sb-footer_group" key={label}>
              <h2>{label}</h2>
              <ul>
                {links.map(([name, href]) => <li key={href}><a href={href}>{name}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="sb-footer_bottom">
          <small>© {new Date().getFullYear()} Software Boyacá</small>
          <a href="/mentions-legales">Acerca de este sitio y privacidad</a>
          <a href="#inicio">Volver arriba <span aria-hidden="true">↑</span></a>
        </div>
      </div>
    </footer>
  );
}
