// Estructura JSX recuperada de la referencia; recursos locales y comportamiento en SiteRuntime.
export default function HomeHero() {
  return (
    <section id={"hero"} className={"home-hero_component"}>
      <img src={"/assets/6af47f847b5e385c47411010_home-hero-buste.avif"} loading={"lazy"} sizes={"(max-width: 3024px) 100vw, 3024px"} srcSet={"/assets/6af47f847b5e385c47411010_home-hero-buste-p-500.avif 500w, /assets/6af47f847b5e385c47411010_home-hero-buste-p-800.avif 800w, /assets/6af47f847b5e385c47411010_home-hero-buste-p-1080.avif 1080w, /assets/6af47f847b5e385c47411010_home-hero-buste-p-1600.avif 1600w, /assets/6af47f847b5e385c47411010_home-hero-buste-p-2000.avif 2000w, /assets/6af47f847b5e385c47411010_home-hero-buste-p-2600.avif 2600w, /assets/6af47f847b5e385c47411010_home-hero-buste.avif 3024w"} alt={"Hero section representing a greek statue enhanced by AI."} className={"home-hero_render"} />
      <div className={"home-hero_content"}>
        <div className={"home-hero_head"}>
          <p className={"home-hero_kicker"}>
            {"Studio de design augmenté"}
          </p>
          <h1 className={"home-hero_title"}>
            {"Taillé par"}
            <br />
            {"des humains."}
            <span className={"home-hero_title-em"}>
              {"Poli par l’IA."}
            </span>
          </h1>
        </div>
        <p className={"home-hero_text"}>
          {"Brand "}
          {"&"}
          {" web, UX et motion design pour les startups B2B. La créativité reste humaine, et rien ne sort sans notre contrôle."}
        </p>
        <div className={"home-hero_buttons"}>
          <a href={"#contact"} className={"home-button is-gradient w-inline-block"}>
            <div className={"home-button_text"}>
              {"Réserver 15 minutes"}
            </div>
            <div className={"home-button_line"}></div>
            <img src={"/assets/6af47f8520b836dfebfa92f3_icon-arrow-white.svg"} loading={"lazy"} alt={""} className={"home-button_icon"} />
          </a>
          <a href={"#projets"} className={"home-button is-light w-inline-block"}>
            <div className={"home-button_text"}>
              {"Voir les projets"}
            </div>
            <div className={"home-button_line is-dark"}></div>
            <img src={"/assets/6af47f85602df3af968fc5bb_icon-arrow-dark.svg"} loading={"lazy"} alt={""} className={"home-button_icon"} />
          </a>
        </div>
      </div>
      <a href={"https://vimeo.com/1246439147?share=copy&fl=sv&fe=ci"} target={"_blank"} className={"home-hero_showreel w-inline-block"}>
        <div className={"home-hero_showreel-text"}>
          {"Découvrir notre showreel"}
        </div>
        <div className={"home-hero_play"}>
          <img src={"/assets/6af47f857b5e385c47411045_icon-play.svg"} loading={"lazy"} alt={""} className={"home-hero_play-icon"} />
        </div>
      </a>
    </section>
  );
}
