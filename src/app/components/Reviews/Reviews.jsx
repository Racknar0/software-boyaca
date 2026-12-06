// Estructura JSX recuperada de la referencia; recursos locales y comportamiento en SiteRuntime.
export default function Reviews() {
  return (
    <section id={"temoignages"} className={"home-reviews_component"}>
      <div className={"home-container"}>
        <h2 className={"home-reviews_title"}>
          {"Nuestros clientes te lo cuentan "}
          <span className={"home-reviews_title-em"}>
            {"mejor que nosotros"}
            {" "}
            {"!"}
          </span>
        </h2>
        <div className={"home-reviews_grid"}>
          <article className={"home-reviews_card is-wide"}>
            <div className={"home-reviews_visual"}>
              <img src={"/assets/6af4c8c33f34dee0a8f5efba_temoignage-sifflet.avif"} loading={"lazy"} sizes={"(max-width: 1200px) 100vw, 1200px"} srcSet={"/assets/6af4c8c33f34dee0a8f5efba_temoignage-sifflet-p-500.avif 500w, /assets/6af4c8c33f34dee0a8f5efba_temoignage-sifflet-p-800.avif 800w, /assets/6af4c8c33f34dee0a8f5efba_temoignage-sifflet-p-1080.avif 1080w, /assets/6af4c8c33f34dee0a8f5efba_temoignage-sifflet.avif 1200w"} alt={"Interfaz de Sentinel que detecta anomalías en los pedidos diarios, con alertas sobre distribución, métricas, actualización de datos y cambios de esquema, además de supervisión automática de valores nulos y variaciones de correlación."} className={"home-reviews_visual-img"} />
              <div className={"home-reviews_fade"}></div>
            </div>
            <div className={"home-reviews_card-inner is-wide"}>
              <p className={"home-reviews_quote is-wide"}>
                {"«"}
                {" "}
                {"Recomiendo Askane sin dudarlo si buscas un colaborador de confianza."}
                {" "}
                {"»"}
              </p>
              <div className={"home-reviews_who"}>
                <div className={"home-reviews_name"}>
                  {"Lindsay King"}
                </div>
                <div className={"home-reviews_role"}>
                  {"Responsable de marketing integrado "}
                  {"y"}
                  {" estrategia de marca, Sifflet Data"}
                </div>
              </div>
              <img src={"/assets/6af4c8c4778020294b0fd3ec_temoignage-logo-sifflet.avif"} loading={"lazy"} alt={"Sifflet Data"} className={"home-reviews_logo"} />
            </div>
          </article>
          <article className={"home-reviews_card"}>
            <div className={"home-reviews_card-inner"}>
              <p className={"home-reviews_quote"}>
                {"«"}
                {" "}
                {"Valoré mucho su capacidad de respuesta, su creatividad y el trato humano durante todo el proceso."}
                {" "}
                {"»"}
              </p>
              <div className={"home-reviews_who"}>
                <div className={"home-reviews_name"}>
                  {"Benoît Duhamel"}
                </div>
                <div className={"home-reviews_role"}>
                  {"Director general "}
                  {"y"}
                  {" fundador, S"}
                </div>
              </div>
            </div>
          </article>
          <article className={"home-reviews_card"}>
            <div className={"home-reviews_card-inner"}>
              <p className={"home-reviews_quote"}>
                {"«"}
                {" "}
                {"La web ha quedado espectacular y volvería a trabajar con vosotros con los ojos cerrados."}
                {" "}
                {"»"}
              </p>
              <div className={"home-reviews_who"}>
                <div className={"home-reviews_name"}>
                  {"Isabelle Lejeune"}
                </div>
                <div className={"home-reviews_role"}>
                  {"Responsable de marketing, Joko"}
                </div>
              </div>
              <img src={"/assets/6af4c8c4caf991bd0b1d6699_temoignage-logo-joko.avif"} loading={"lazy"} alt={"Joko"} className={"home-reviews_logo"} />
            </div>
          </article>
          <article className={"home-reviews_card is-wide"}>
            <div className={"home-reviews_visual"}>
              <img src={"/assets/6af65b1e85943eaa9628aa2a_4%20%C2%B7%202_1.avif"} loading={"lazy"} sizes={"(max-width: 3200px) 100vw, 3200px"} srcSet={"/assets/6af65b1e85943eaa9628aa2a_4%20%C2%B7%202_1-p-500.png 500w, /assets/6af65b1e85943eaa9628aa2a_4%20%C2%B7%202_1-p-800.png 800w, /assets/6af65b1e85943eaa9628aa2a_4%20%C2%B7%202_1.avif 3200w"} alt={"Interfaz web de Smart Property con una galería de imágenes y vídeos, filtros de marketing y comunicación, y opciones para editar, duplicar, desactivar o descargar. Un panel lateral permite configurar fechas, horarios, temperatura y previsión meteorológica."} className={"home-reviews_visual-img"} />
              <div className={"home-reviews_fade"}></div>
            </div>
            <div className={"home-reviews_card-inner is-wide"}>
              <p className={"home-reviews_quote is-wide"}>
                {"¡La mejor agencia! Buen ambiente y un gran resultado final, desde hace ya 5 años."}
              </p>
              <div className={"home-reviews_who"}>
                <div className={"home-reviews_name"}>
                  {"Oussama Abbou"}
                </div>
                <div className={"home-reviews_role"}>
                  {"Director general y fundador, SmartProspective"}
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
