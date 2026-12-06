export default function SiteFooter({ home = false, page = 'project' }) {
  const sectionLinks = home
    ? [['Proyectos', '#projets'], ['Servicios', '#offres'], ['Método', '#methode'], ['Equipo', '#equipe'], ['Opiniones', '#temoignages']]
    : page === 'projects'
      ? [['La constelación', '#projets'], ['La lista', '#liste']]
      : [['El proyecto', '#projet'], ['Proyecto siguiente', '#suivant']];
  const globalLinks = [
    home ? ['Todos los proyectos', '/projets'] : ['Inicio', '/'],
    ['Servicios y precios', '/offres'],
    ['Reservar una llamada', home ? '#contact' : '/#contact'],
  ];
  return (
    <footer className={"home-footer_component"}>
      <div className={"home-footer_top"}>
        <div className={"home-footer_intro"}>
          <h2 className={"home-footer_title"}>
            {"¿Tienes una idea pendiente?"}
            <span className={"home-footer_title-em"}>
              {"Le damos forma."}
            </span>
          </h2>
          <p className={"home-footer_text"}>
            {"Estudio de diseño con IA en Lille. Identidad de marca "}
            {"y"}
            {" web, UX y animación para empresas emergentes B2B."}
          </p>
          <div className={"home-footer_cta"}>
            <a href={home ? "#contact" : "/#contact"} className={"home-button is-gradient w-inline-block"}>
              <div className={"home-button_text"}>
                {"Reservar 15 minutos"}
              </div>
              <div className={"home-button_line"}></div>
              <img src={"/assets/6af47f8520b836dfebfa92f3_icon-arrow-white.svg"} loading={"lazy"} alt={"Flecha blanca hacia la esquina superior derecha."} className={"home-button_icon"} />
            </a>
          </div>
        </div>
        <div className={"home-footer_nav"}>
          <div className={"home-footer_col"}>
            <p className={"home-footer_label"}>
              {"En esta página"}
            </p>
            <div className={"home-footer_links"}>
              {sectionLinks.map(([label, href]) => (
              <a key={href} href={href} className="home-footer_link">{label}</a>
            ))}
            </div>
          </div>
          <div className={"home-footer_col"}>
            <p className={"home-footer_label"}>
              {"Explorar más"}
            </p>
            <div className={"home-footer_links"}>
              {globalLinks.map(([label, href]) => (
              <a key={href} href={href} className="home-footer_link">{label}</a>
            ))}
            </div>
          </div>
        </div>
      </div>
      <div className={"home-footer_projects"}>
        <p className={"home-footer_projects-label"}>
          {"Nuestros proyectos"}
        </p>
        <div className={"home-footer_projects-wrap w-dyn-list"}>
          <div role={"list"} className={"home-footer_projects-list w-dyn-items"}>
            <div role={"listitem"} className={"w-dyn-item"}>
              <a data-slug={"cyruss"} href={"/projets/cyruss"} className={"home-footer_project-link"}>
                {"Cyruss"}
              </a>
            </div>
            <div role={"listitem"} className={"w-dyn-item"}>
              <a data-slug={"formind"} href={"/projets/formind"} className={"home-footer_project-link"}>
                {"Formind - Muniro"}
              </a>
            </div>
            <div role={"listitem"} className={"w-dyn-item"}>
              <a data-slug={"gigi"} href={"/projets/gigi"} className={"home-footer_project-link"}>
                {"Gigi"}
              </a>
            </div>
            <div role={"listitem"} className={"w-dyn-item"}>
              <a data-slug={"ileo"} href={"/projets/ileo"} className={"home-footer_project-link"}>
                {"iLeo"}
              </a>
            </div>
            <div role={"listitem"} className={"w-dyn-item"}>
              <a data-slug={"joko"} href={"/projets/joko"} className={"home-footer_project-link"}>
                {"Joko"}
              </a>
            </div>
            <div role={"listitem"} className={"w-dyn-item"}>
              <a data-slug={"kali-bio-yr4bn"} href={"/projets/kali-bio-yr4bn"} className={"home-footer_project-link"}>
                {"Kali Bio"}
              </a>
            </div>
            <div role={"listitem"} className={"w-dyn-item"}>
              <a data-slug={"lbdd"} href={"/projets/lbdd"} className={"home-footer_project-link"}>
                {"Le Blog du Dirigeant"}
              </a>
            </div>
            <div role={"listitem"} className={"w-dyn-item"}>
              <a data-slug={"paxity"} href={"/projets/paxity"} className={"home-footer_project-link"}>
                {"Paxity"}
              </a>
            </div>
            <div role={"listitem"} className={"w-dyn-item"}>
              <a data-slug={"sifflet-data"} href={"/projets/sifflet-data"} className={"home-footer_project-link"}>
                {"Sifflet Data"}
              </a>
            </div>
            <div role={"listitem"} className={"w-dyn-item"}>
              <a data-slug={"supply"} href={"/projets/supply"} className={"home-footer_project-link"}>
                {"SupplyOS"}
              </a>
            </div>
            <div role={"listitem"} className={"w-dyn-item"}>
              <a data-slug={"tomorro"} href={"/projets/tomorro"} className={"home-footer_project-link"}>
                {"Tomorro"}
              </a>
            </div>
            <div role={"listitem"} className={"w-dyn-item"}>
              <a data-slug={"verlinghem-immo"} href={"/projets/verlinghem-immo"} className={"home-footer_project-link"}>
                {"Verlinghem Immo"}
              </a>
            </div>
          </div>
        </div>
      </div>
      <div aria-hidden={"true"} className={"home-footer_mark"}>
        <img src={"/assets/6af47f8420b836dfebfa92df_askane-logo.svg"} loading={"lazy"} alt={""} className={"home-footer_mark-img"} />
        <div className={"home-footer_mark-hi"}></div>
      </div>
      <div className={"home-footer_bottom"}>
        <p className={"home-footer_legal"}>
          {"© "}
          <span>
            {"2026"}
          </span>
          {" Askane Agency. Todos los derechos reservados."}
        </p>
        <div className={"home-footer_bottom-links"}>
          <a href={"/mentions-legales"} className={"home-footer_small-link"}>
            {"Aviso legal"}
          </a>
          <a href={home ? "#hero" : page === "projects" ? "#projets" : "#projet"} className={"home-footer_small-link w-inline-block"}>
            {"Volver arriba"}
            <img src={"/assets/6af47f8520b836dfebfa92f3_icon-arrow-white.svg"} loading={"lazy"} alt={"Flecha blanca hacia la esquina superior derecha."} className={"home-footer_top-icon"} />
          </a>
        </div>
      </div>
    </footer>
  );
}
