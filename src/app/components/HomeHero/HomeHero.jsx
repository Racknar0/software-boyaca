import "./HomeHero.scss";

// Estructura JSX recuperada de la referencia; recursos locales y comportamiento en SiteRuntime.
export default function HomeHero() {
  return (
    <section id={"hero"} className={"home-hero_component home-hero_component--monument"}>
      <img
        src="/assets/pantano-vargas-marfil-inward.png"
        width={1536}
        height={1024}
        fetchPriority="high"
        alt="Interpretación en mármol marfil del monumento a los Lanceros del Pantano de Vargas, en Boyacá, orientado hacia el centro de la página."
        className="home-hero_render"
      />
      <div className={"home-hero_content"}>
        <div className={"home-hero_head"}>
          <p className={"home-hero_kicker"}>
            {"Estudio de diseño aumentado"}
          </p>
          <h1 className={"home-hero_title"}>
            {"Creado por"}
            <br />
            {"humanos."}
            <span className={"home-hero_title-em"}>
              {"Pulido por la IA."}
            </span>
          </h1>
        </div>
        <p className={"home-hero_text"}>
          {"Identidad de marca "}
          {"y"}
          {" web, UX y animación para empresas emergentes B2B. La creatividad sigue siendo humana y nada se entrega sin nuestra revisión."}
        </p>
        <div className={"home-hero_buttons"}>
          <a href={"#contact"} className={"home-button is-gradient w-inline-block"}>
            <div className={"home-button_text"}>
              {"Reservar 15 minutos"}
            </div>
            <div className={"home-button_line"}></div>
            <img src={"/assets/6af47f8520b836dfebfa92f3_icon-arrow-white.svg"} loading={"lazy"} alt={""} className={"home-button_icon"} />
          </a>
          <a href={"#projets"} className={"home-button is-light w-inline-block"}>
            <div className={"home-button_text"}>
              {"Ver los proyectos"}
            </div>
            <div className={"home-button_line is-dark"}></div>
            <img src={"/assets/6af47f85602df3af968fc5bb_icon-arrow-dark.svg"} loading={"lazy"} alt={""} className={"home-button_icon"} />
          </a>
        </div>
      </div>
      <a href={"https://vimeo.com/1246439147?share=copy&fl=sv&fe=ci"} target={"_blank"} className={"home-hero_showreel w-inline-block"}>
        <div className={"home-hero_showreel-text"}>
          {"Ver nuestro vídeo de presentación"}
        </div>
        <div className={"home-hero_play"}>
          <img src={"/assets/6af47f857b5e385c47411045_icon-play.svg"} loading={"lazy"} alt={""} className={"home-hero_play-icon"} />
        </div>
      </a>
    </section>
  );
}
