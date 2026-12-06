// Estructura JSX recuperada de la referencia; recursos locales y comportamiento en SiteRuntime.
export default function SiteHeader({ active = 'home' }) {
  return (
    <nav className={"home-nav_component"}>
      <a aria-label={"Askane, accueil"} href={"/"} aria-current={active === 'home' ? 'page' : undefined} className={"home-nav_logo-link w-inline-block" + (active === 'home' ? ' w--current' : '')}>
        <img src={"/assets/6af47f8420b836dfebfa92df_askane-logo.svg"} loading={"lazy"} alt={"askane."} className={"home-nav_logo"} />
      </a>
      <div className={"home-nav_menu"}>
        <a href={"/projets"} className={"home-nav_link"}>
          {"Projets"}
        </a>
        <a href={"/offres"} className={"home-nav_link"}>
          {"Offres"}
        </a>
        <a href={"/#methode"} className={"home-nav_link"}>
          {"Méthode"}
        </a>
      </div>
      <a href={"/#contact"} className={"home-nav_button w-inline-block"}>
        <div className={"home-button_text"}>
          {"Réserver un appel"}
        </div>
        <div className={"home-button_line"}></div>
        <img src={"/assets/6af47f8520b836dfebfa92f3_icon-arrow-white.svg"} loading={"lazy"} alt={"Flèche blanche pointant vers le coin supérieur droit."} className={"home-button_icon"} />
      </a>
      <a role={"button"} aria-controls={"nav-panel"} aria-expanded={"false"} aria-label={"Ouvrir le menu"} href={"#nav-panel"} className={"nav-burger"}>
        <span className={"nav-burger_line"}></span>
        <span className={"nav-burger_line"}></span>
      </a>
      <div id={"nav-panel"} className={"nav-panel"}>
        <div className={"nav-panel_inner"}>
          <div className={"nav-panel_links"}>
            <a href={"/projets"} className={"nav-panel_link"}>
              <span className={"nav-panel_text"}>
                {"Projets"}
              </span>
            </a>
            <a href={"/offres"} className={"nav-panel_link"}>
              <span className={"nav-panel_text"}>
                {"Offres"}
              </span>
            </a>
            <a href={"/#methode"} className={"nav-panel_link"}>
              <span className={"nav-panel_text"}>
                {"Méthode"}
              </span>
            </a>
            <a href={"/#contact"} className={"nav-panel_link"}>
              <span className={"nav-panel_text"}>
                {"Contact"}
              </span>
            </a>
          </div>
          <div className={"nav-panel_foot"}>
            <a href={"/#contact"} className={"nav-panel_cta"}>
              {"Un projet en tête ? "}
              <span className={"nav-panel_em"}>
                {"On en parle."}
              </span>
            </a>
            <a href={"/mentions-legales"} className={"nav-panel_legal"}>
              {"Mentions légales"}
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
