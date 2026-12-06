// Estructura JSX recuperada de la referencia; recursos locales y comportamiento en SiteRuntime.
export default function Services() {
  return (
    <section id={"offres"} className={"home-offers_component"}>
      <div className={"home-container-1"}>
        <div className={"home-offers_header"}>
          <h2 className={"home-offers_title"}>
            {"Elige tus servicios."}
            <span className={"home-offers_title-em"}>
              <strong className={"bold-text"}>
                {"Prepara tu proyecto."}
              </strong>
            </span>
          </h2>
          <p className={"home-offers_lead"}>
            {"Cada servicio tiene un precio inicial, un plazo y un alcance claros. Añade uno o varios a tu proyecto y lo hablamos en 15 minutos."}
          </p>
        </div>
      </div>
      <div className={"home-offers_scroll"}>
        <div className={"home-offers_pin"}>
          <div className={"home-offers_track"}>
            <article data-offer={"landing"} className={"home-offers_plate"}>
              <div className={"home-offers_plate-inner"}>
                <div className={"home-offers_info"}>
                  <div className={"home-offers_num"}>
                    {"01"}
                  </div>
                  <div className={"home-offers_group"}>
                    {"Lanzar"}
                  </div>
                  <h3 className={"home-offers_name"}>
                    {"Página de aterrizaje"}
                  </h3>
                  <p className={"home-offers_desc"}>
                    {"Una página que convierte: estructura, textos, diseño, integración en Webflow y publicación."}
                  </p>
                  <div className={"home-offers_price"}>
                    <div className={"home-offers_from"}>
                      {"desde"}
                    </div>
                    <div className={"home-offers_amount"}>
                      {"1 900 €"}
                    </div>
                    <div className={"home-offers_terms"}>
                      {"Sin IVA   ·   2 días"}
                    </div>
                  </div>
                  <div className={"home-offers_actions"}>
                    <a href={"/offres#services"} className={"home-offers_button is-ghost w-inline-block"}>
                      <div className={"home-button_text"}>
                        {"+ Añadir al proyecto"}
                      </div>
                      <div className={"home-button_line"}></div>
                      <img src={"/assets/6af47f8520b836dfebfa92f3_icon-arrow-white.svg"} loading={"lazy"} alt={"Flecha blanca hacia la esquina superior derecha."} className={"home-button_icon"} />
                    </a>
                    <a href={"/offres#services"} className={"home-offers_button is-light w-inline-block"}>
                      <div className={"home-button_text"}>
                        {"Descubrir"}
                      </div>
                      <div className={"home-button_line is-dark"}></div>
                      <img src={"/assets/6af47f85602df3af968fc5bb_icon-arrow-dark.svg"} loading={"lazy"} alt={"Flecha negra hacia la esquina superior derecha."} className={"home-button_icon"} />
                    </a>
                  </div>
                </div>
                <div className={"home-offers_bench"}>
                  <div className={"home-offers_spot"}></div>
                  <div className={"home-offers_dots"}></div>
                  <div className={"home-offers_visual"}>
                    <img src={"/assets/6af4a0e173dfbc04e8d0e2da_home-offre-landing.svg"} loading={"lazy"} alt={"Ilustración de una página de aterrizaje"} className={"home-offers_visual-img"} />
                  </div>
                </div>
              </div>
            </article>
            <article data-offer={"launch"} className={"home-offers_plate"}>
              <div className={"home-offers_plate-inner"}>
                <div className={"home-offers_info"}>
                  <div className={"home-offers_num"}>
                    {"02"}
                  </div>
                  <div className={"home-offers_group"}>
                    {"Lanzar"}
                  </div>
                  <h3 className={"home-offers_name"}>
                    {"Animación"}
                  </h3>
                  <div className={"home-offers_sub"}>
                    {"Lanzamiento de producto"}
                  </div>
                  <p className={"home-offers_desc"}>
                    {"El vídeo animado que explica tu producto en 30 segundos. Guion, animación y sonido, adaptados a 16:9, 1:1 y 9:16."}
                  </p>
                  <div className={"home-offers_price"}>
                    <div className={"home-offers_from"}>
                      {"desde"}
                    </div>
                    <div className={"home-offers_amount"}>
                      {"3 200 €"}
                    </div>
                    <div className={"home-offers_terms"}>
                      {"Sin IVA   ·   6 días"}
                    </div>
                  </div>
                  <div className={"home-offers_actions"}>
                    <a href={"/offres#services"} className={"home-offers_button is-ghost w-inline-block"}>
                      <div className={"home-button_text"}>
                        {"+ Añadir al proyecto"}
                      </div>
                      <div className={"home-button_line"}></div>
                      <img src={"/assets/6af47f8520b836dfebfa92f3_icon-arrow-white.svg"} loading={"lazy"} alt={"Flecha blanca hacia la esquina superior derecha."} className={"home-button_icon"} />
                    </a>
                    <a href={"/offres#services"} className={"home-offers_button is-light w-inline-block"}>
                      <div className={"home-button_text"}>
                        {"Descubrir"}
                      </div>
                      <div className={"home-button_line is-dark"}></div>
                      <img src={"/assets/6af47f85602df3af968fc5bb_icon-arrow-dark.svg"} loading={"lazy"} alt={"Flecha negra hacia la esquina superior derecha."} className={"home-button_icon"} />
                    </a>
                  </div>
                </div>
                <div className={"home-offers_bench"}>
                  <div className={"home-offers_spot"}></div>
                  <div className={"home-offers_dots"}></div>
                  <div className={"home-offers_visual is-wide"}>
                    <img src={"/assets/6af4a0e138853ff0a13b8190_home-offre-launch.svg"} loading={"lazy"} alt={"Ilustración de animación"} className={"home-offers_visual-img"} />
                  </div>
                </div>
              </div>
            </article>
            <article data-offer={"branding"} className={"home-offers_plate"}>
              <div className={"home-offers_plate-inner"}>
                <div className={"home-offers_info"}>
                  <div className={"home-offers_num"}>
                    {"03"}
                  </div>
                  <div className={"home-offers_group is-build"}>
                    {"Construir"}
                  </div>
                  <h3 className={"home-offers_name"}>
                    {"Identidad de marca"}
                  </h3>
                  <p className={"home-offers_desc"}>
                    {"Identidad, logotipo, colores, tipografías y manual de marca. La base de todo lo demás."}
                  </p>
                  <div className={"home-offers_price"}>
                    <div className={"home-offers_from"}>
                      {"desde"}
                    </div>
                    <div className={"home-offers_amount"}>
                      {"2 200 €"}
                    </div>
                    <div className={"home-offers_terms"}>
                      {"Sin IVA   ·   4 a 6 semanas"}
                    </div>
                  </div>
                  <div className={"home-offers_actions"}>
                    <a href={"/offres#services"} className={"home-offers_button is-ghost w-inline-block"}>
                      <div className={"home-button_text"}>
                        {"+ Añadir al proyecto"}
                      </div>
                      <div className={"home-button_line"}></div>
                      <img src={"/assets/6af47f8520b836dfebfa92f3_icon-arrow-white.svg"} loading={"lazy"} alt={"Flecha blanca hacia la esquina superior derecha."} className={"home-button_icon"} />
                    </a>
                    <a href={"/offres#services"} className={"home-offers_button is-light w-inline-block"}>
                      <div className={"home-button_text"}>
                        {"Descubrir"}
                      </div>
                      <div className={"home-button_line is-dark"}></div>
                      <img src={"/assets/6af47f85602df3af968fc5bb_icon-arrow-dark.svg"} loading={"lazy"} alt={"Flecha negra hacia la esquina superior derecha."} className={"home-button_icon"} />
                    </a>
                  </div>
                </div>
                <div className={"home-offers_bench"}>
                  <div className={"home-offers_spot"}></div>
                  <div className={"home-offers_dots"}></div>
                  <div className={"home-offers_visual"}>
                    <img src={"/assets/6af4a0e233cd47a3f4d18b9b_home-offre-branding.svg"} loading={"lazy"} alt={"Ilustración de identidad de marca"} className={"home-offers_visual-img"} />
                  </div>
                </div>
              </div>
            </article>
            <article data-offer={"website"} className={"home-offers_plate"}>
              <div className={"home-offers_plate-inner"}>
                <div className={"home-offers_info"}>
                  <div className={"home-offers_num"}>
                    {"04"}
                  </div>
                  <div className={"home-offers_group is-build"}>
                    {"Construir"}
                  </div>
                  <h3 className={"home-offers_name"}>
                    {"Sitio web"}
                  </h3>
                  <p className={"home-offers_desc"}>
                    {"Web corporativa a medida en Webflow: inicio y 4 páginas, SEO y autonomía para gestionarla."}
                  </p>
                  <div className={"home-offers_price"}>
                    <div className={"home-offers_from"}>
                      {"desde"}
                    </div>
                    <div className={"home-offers_amount"}>
                      {"3 800 €"}
                    </div>
                    <div className={"home-offers_terms"}>
                      {"Sin IVA   ·   4 a 6 semanas"}
                    </div>
                  </div>
                  <div className={"home-offers_actions"}>
                    <a href={"/offres#services"} className={"home-offers_button is-ghost w-inline-block"}>
                      <div className={"home-button_text"}>
                        {"+ Añadir al proyecto"}
                      </div>
                      <div className={"home-button_line"}></div>
                      <img src={"/assets/6af47f8520b836dfebfa92f3_icon-arrow-white.svg"} loading={"lazy"} alt={"Flecha blanca hacia la esquina superior derecha."} className={"home-button_icon"} />
                    </a>
                    <a href={"/offres#services"} className={"home-offers_button is-light w-inline-block"}>
                      <div className={"home-button_text"}>
                        {"Descubrir"}
                      </div>
                      <div className={"home-button_line is-dark"}></div>
                      <img src={"/assets/6af47f85602df3af968fc5bb_icon-arrow-dark.svg"} loading={"lazy"} alt={"Flecha negra hacia la esquina superior derecha."} className={"home-button_icon"} />
                    </a>
                  </div>
                </div>
                <div className={"home-offers_bench"}>
                  <div className={"home-offers_spot"}></div>
                  <div className={"home-offers_dots"}></div>
                  <div className={"home-offers_visual"}>
                    <img src={"/assets/6af4a0e2d9de25d88cdcab3e_home-offre-website.svg"} loading={"lazy"} alt={"Ilustración de sitio web"} className={"home-offers_visual-img"} />
                  </div>
                </div>
              </div>
            </article>
            <article data-offer={"ux"} className={"home-offers_plate"}>
              <div className={"home-offers_plate-inner"}>
                <div className={"home-offers_info"}>
                  <div className={"home-offers_num"}>
                    {"05"}
                  </div>
                  <div className={"home-offers_group is-build"}>
                    {"Construir"}
                  </div>
                  <h3 className={"home-offers_name"}>
                    {"Diseño UX de producto"}
                  </h3>
                  <p className={"home-offers_desc"}>
                    {"Flujos, paneles de control y sistema de diseño: interfaces SaaS que tus usuarios entienden a la primera."}
                  </p>
                  <div className={"home-offers_price"}>
                    <div className={"home-offers_from"}>
                      {"desde"}
                    </div>
                    <div className={"home-offers_amount"}>
                      {"6 300 €"}
                    </div>
                    <div className={"home-offers_terms"}>
                      {"Sin IVA   ·   3 a 8 semanas"}
                    </div>
                  </div>
                  <div className={"home-offers_actions"}>
                    <a href={"/offres#services"} className={"home-offers_button is-ghost w-inline-block"}>
                      <div className={"home-button_text"}>
                        {"+ Añadir al proyecto"}
                      </div>
                      <div className={"home-button_line"}></div>
                      <img src={"/assets/6af47f8520b836dfebfa92f3_icon-arrow-white.svg"} loading={"lazy"} alt={"Flecha blanca hacia la esquina superior derecha."} className={"home-button_icon"} />
                    </a>
                    <a href={"/offres#services"} className={"home-offers_button is-light w-inline-block"}>
                      <div className={"home-button_text"}>
                        {"Descubrir"}
                      </div>
                      <div className={"home-button_line is-dark"}></div>
                      <img src={"/assets/6af47f85602df3af968fc5bb_icon-arrow-dark.svg"} loading={"lazy"} alt={"Flecha negra hacia la esquina superior derecha."} className={"home-button_icon"} />
                    </a>
                  </div>
                </div>
                <div className={"home-offers_bench"}>
                  <div className={"home-offers_spot"}></div>
                  <div className={"home-offers_dots"}></div>
                  <div className={"home-offers_visual"}>
                    <img src={"/assets/6af4a0e20c363bcac08550df_home-offre-ux.svg"} loading={"lazy"} alt={"Ilustración de diseño UX de producto"} className={"home-offers_visual-img"} />
                  </div>
                </div>
              </div>
            </article>
            <article data-offer={"studio"} className={"home-offers_plate"}>
              <div className={"home-offers_plate-inner"}>
                <div className={"home-offers_info"}>
                  <div className={"home-offers_num"}>
                    {"06"}
                  </div>
                  <div className={"home-offers_group is-run"}>
                    {"Crear continuamente"}
                  </div>
                  <h3 className={"home-offers_name"}>
                    {"Estudio de diseño"}
                  </h3>
                  <p className={"home-offers_desc"}>
                    {"Redes sociales y contenidos: publicaciones, carruseles, animaciones y boletines creados cada mes con tu identidad."}
                  </p>
                  <div className={"home-offers_price"}>
                    <div className={"home-offers_from"}>
                      {"desde"}
                    </div>
                    <div className={"home-offers_amount"}>
                      {"1 900 €"}
                    </div>
                    <div className={"home-offers_terms"}>
                      {"Sin IVA / mes   ·   25 h al mes"}
                    </div>
                  </div>
                  <div className={"home-offers_actions"}>
                    <a href={"/offres#services"} className={"home-offers_button is-ghost w-inline-block"}>
                      <div className={"home-button_text"}>
                        {"+ Añadir al proyecto"}
                      </div>
                      <div className={"home-button_line"}></div>
                      <img src={"/assets/6af47f8520b836dfebfa92f3_icon-arrow-white.svg"} loading={"lazy"} alt={"Flecha blanca hacia la esquina superior derecha."} className={"home-button_icon"} />
                    </a>
                    <a href={"/offres#services"} className={"home-offers_button is-light w-inline-block"}>
                      <div className={"home-button_text"}>
                        {"Descubrir"}
                      </div>
                      <div className={"home-button_line is-dark"}></div>
                      <img src={"/assets/6af47f85602df3af968fc5bb_icon-arrow-dark.svg"} loading={"lazy"} alt={"Flecha negra hacia la esquina superior derecha."} className={"home-button_icon"} />
                    </a>
                  </div>
                </div>
                <div className={"home-offers_bench"}>
                  <div className={"home-offers_spot"}></div>
                  <div className={"home-offers_dots"}></div>
                  <div className={"home-offers_visual is-wide"}>
                    <img src={"/assets/6af4a0e3918892839772e87c_home-offre-studio.svg"} loading={"lazy"} alt={"Ilustración de estudio de diseño"} className={"home-offers_visual-img"} />
                  </div>
                </div>
              </div>
            </article>
            <article data-offer={"oneday"} className={"home-offers_plate"}>
              <div className={"home-offers_plate-inner"}>
                <div className={"home-offers_info"}>
                  <div className={"home-offers_num"}>
                    {"07"}
                  </div>
                  <div className={"home-offers_group is-run"}>
                    {"Crear continuamente"}
                  </div>
                  <h3 className={"home-offers_name"}>
                    {"1 día"}
                  </h3>
                  <p className={"home-offers_desc"}>
                    {"Un día completo del equipo Askane dedicado a tus prioridades. Reserva tus días y nos adaptamos."}
                  </p>
                  <div className={"home-offers_price"}>
                    <div className={"home-offers_from"}>
                      {"desde"}
                    </div>
                    <div className={"home-offers_amount"}>
                      {"690 €"}
                    </div>
                    <div className={"home-offers_terms"}>
                      {"Sin IVA / día   ·   3 días mín. al mes"}
                    </div>
                  </div>
                  <div className={"home-offers_actions"}>
                    <a href={"/offres#services"} className={"home-offers_button is-ghost w-inline-block"}>
                      <div className={"home-button_text"}>
                        {"+ Añadir al proyecto"}
                      </div>
                      <div className={"home-button_line"}></div>
                      <img src={"/assets/6af47f8520b836dfebfa92f3_icon-arrow-white.svg"} loading={"lazy"} alt={"Flecha blanca hacia la esquina superior derecha."} className={"home-button_icon"} />
                    </a>
                    <a href={"/offres#services"} className={"home-offers_button is-light w-inline-block"}>
                      <div className={"home-button_text"}>
                        {"Descubrir"}
                      </div>
                      <div className={"home-button_line is-dark"}></div>
                      <img src={"/assets/6af47f85602df3af968fc5bb_icon-arrow-dark.svg"} loading={"lazy"} alt={"Flecha negra hacia la esquina superior derecha."} className={"home-button_icon"} />
                    </a>
                  </div>
                </div>
                <div className={"home-offers_bench"}>
                  <div className={"home-offers_spot"}></div>
                  <div className={"home-offers_dots"}></div>
                  <div className={"home-offers_visual"}>
                    <img src={"/assets/6af4a0e32974dd2aec76c3a9_home-offre-oneday.svg"} loading={"lazy"} alt={"Ilustración del servicio de 1 día"} className={"home-offers_visual-img"} />
                  </div>
                </div>
              </div>
            </article>
          </div>
          <div className={"home-offers_steps"}>
            <a href={"#offres"} className={"home-offers_step w-inline-block"}>
              <div className={"home-offers_step-bar"}>
                <div className={"home-offers_step-fill"}></div>
              </div>
              <div className={"home-offers_step-text"}>
                {"Página de aterrizaje"}
              </div>
            </a>
            <a href={"#offres"} className={"home-offers_step w-inline-block"}>
              <div className={"home-offers_step-bar"}>
                <div className={"home-offers_step-fill"}></div>
              </div>
              <div className={"home-offers_step-text"}>
                {"Animación"}
              </div>
            </a>
            <a href={"#offres"} className={"home-offers_step w-inline-block"}>
              <div className={"home-offers_step-bar"}>
                <div className={"home-offers_step-fill"}></div>
              </div>
              <div className={"home-offers_step-text"}>
                {"Identidad de marca"}
              </div>
            </a>
            <a href={"#offres"} className={"home-offers_step w-inline-block"}>
              <div className={"home-offers_step-bar"}>
                <div className={"home-offers_step-fill"}></div>
              </div>
              <div className={"home-offers_step-text"}>
                {"Sitio web"}
              </div>
            </a>
            <a href={"#offres"} className={"home-offers_step w-inline-block"}>
              <div className={"home-offers_step-bar"}>
                <div className={"home-offers_step-fill"}></div>
              </div>
              <div className={"home-offers_step-text"}>
                {"Diseño UX de producto"}
              </div>
            </a>
            <a href={"#offres"} className={"home-offers_step w-inline-block"}>
              <div className={"home-offers_step-bar"}>
                <div className={"home-offers_step-fill"}></div>
              </div>
              <div className={"home-offers_step-text"}>
                {"Estudio de diseño"}
              </div>
            </a>
            <a href={"#offres"} className={"home-offers_step w-inline-block"}>
              <div className={"home-offers_step-bar"}>
                <div className={"home-offers_step-fill"}></div>
              </div>
              <div className={"home-offers_step-text"}>
                {"1 día"}
              </div>
            </a>
          </div>
        </div>
      </div>
      <div className={"home-brief_wrap"}>
        <div data-home-brief={""} aria-hidden={"true"} className={"offres-mk_brief"}>
          <div className={"offres-mk_brief-left"}>
            <div className={"offres-mk_brief-title"}>
              {"Mi proyecto"}
            </div>
            <div data-brief-chips={""} className={"offres-mk_chips"}>
              <div data-brief-empty={""} className={"offres-mk_brief-empty"}>
                {"Añade uno o varios servicios"}
              </div>
            </div>
          </div>
          <div className={"offres-mk_brief-right"}>
            <div className={"offres-mk_total"}>
              <div className={"offres-mk_total-label"}>
                {"Estimación inicial"}
              </div>
              <div data-brief-total={""} className={"offres-mk_total-value"}>
                {"0"}
                {" "}
                {"€ sin IVA"}
              </div>
            </div>
            <a href={"#contact"} className={"offres-mk_brief-cta w-inline-block"}>
              <div>
                {"Lo hablamos en 15 minutos"}
              </div>
              <div className={"offres-mk_sep is-brief"}></div>
              <div className={"offres-mk_icon is-brief"}></div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
