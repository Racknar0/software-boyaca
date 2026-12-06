// Estructura JSX recuperada de la referencia; recursos locales y comportamiento en SiteRuntime.
export default function SiteHeader({ active = 'home' }) {
  return (
    <nav className={"home-nav_component"}>
      <a aria-label={"Askane, inicio"} href={"/"} aria-current={active === 'home' ? 'page' : undefined} className={"home-nav_logo-link w-inline-block" + (active === 'home' ? ' w--current' : '')}>
        <img src={"/assets/6af47f8420b836dfebfa92df_askane-logo.svg"} loading={"lazy"} alt={"askane."} className={"home-nav_logo"} />
      </a>
      <div className={"home-nav_menu"}>
        <a href={"/projets"} className={"home-nav_link"}>
          {"Proyectos"}
        </a>
        <a href={"/offres"} className={"home-nav_link"}>
          {"Servicios"}
        </a>
        <a href={"/#methode"} className={"home-nav_link"}>
          {"Método"}
        </a>
      </div>
      <a href={"/#contact"} className={"home-nav_button w-inline-block"}>
        <div className={"home-button_text"}>
          {"Reservar una llamada"}
        </div>
        <div className={"home-button_line"}></div>
        <img src={"/assets/6af47f8520b836dfebfa92f3_icon-arrow-white.svg"} loading={"lazy"} alt={"Flecha blanca hacia la esquina superior derecha."} className={"home-button_icon"} />
      </a>
      <a role={"button"} aria-controls={"nav-panel"} aria-expanded={"false"} aria-label={"Abrir el menú"} href={"#nav-panel"} className={"nav-burger"}>
        <span className={"nav-burger_line"}></span>
        <span className={"nav-burger_line"}></span>
      </a>
      <div id={"nav-panel"} className={"nav-panel"}>
        <div className={"nav-panel_inner"}>
          <div className={"nav-panel_links"}>
            <a href={"/projets"} className={"nav-panel_link"}>
              <span className={"nav-panel_text"}>
                {"Proyectos"}
              </span>
            </a>
            <a href={"/offres"} className={"nav-panel_link"}>
              <span className={"nav-panel_text"}>
                {"Servicios"}
              </span>
            </a>
            <a href={"/#methode"} className={"nav-panel_link"}>
              <span className={"nav-panel_text"}>
                {"Método"}
              </span>
            </a>
            <a href={"/#contact"} className={"nav-panel_link"}>
              <span className={"nav-panel_text"}>
                {"Contacto"}
              </span>
            </a>
          </div>
          <div className={"nav-panel_foot"}>
            <a href={"/#contact"} className={"nav-panel_cta"}>
              {"¿Tienes un proyecto en mente? "}
              <span className={"nav-panel_em"}>
                {"Hablemos."}
              </span>
            </a>
            <a href={"/mentions-legales"} className={"nav-panel_legal"}>
              {"Aviso legal"}
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
