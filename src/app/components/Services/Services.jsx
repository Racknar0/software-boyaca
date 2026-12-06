// Estructura JSX recuperada de la referencia; recursos locales y comportamiento en SiteRuntime.
export default function Services() {
  return (
    <section id={"offres"} className={"home-offers_component"}>
      <div className={"home-container-1"}>
        <div className={"home-offers_header"}>
          <h2 className={"home-offers_title"}>
            {"Choisissez vos services."}
            <span className={"home-offers_title-em"}>
              <strong className={"bold-text"}>
                {"Composez votre brief."}
              </strong>
            </span>
          </h2>
          <p className={"home-offers_lead"}>
            {"Chaque service a un prix de départ, un délai et un périmètre clairs. Ajoutez-en un ou plusieurs à votre brief, on en parle en 15 minutes."}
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
                    {"Lancer"}
                  </div>
                  <h3 className={"home-offers_name"}>
                    {"Landing page"}
                  </h3>
                  <p className={"home-offers_desc"}>
                    {"Une page qui convertit : structure, wording, design, intégration Webflow et mise en ligne."}
                  </p>
                  <div className={"home-offers_price"}>
                    <div className={"home-offers_from"}>
                      {"à partir de"}
                    </div>
                    <div className={"home-offers_amount"}>
                      {"1 900 €"}
                    </div>
                    <div className={"home-offers_terms"}>
                      {"HT   ·   2 jours"}
                    </div>
                  </div>
                  <div className={"home-offers_actions"}>
                    <a href={"/offres#services"} className={"home-offers_button is-ghost w-inline-block"}>
                      <div className={"home-button_text"}>
                        {"+ Ajouter au brief"}
                      </div>
                      <div className={"home-button_line"}></div>
                      <img src={"/assets/6af47f8520b836dfebfa92f3_icon-arrow-white.svg"} loading={"lazy"} alt={"Flèche blanche pointant vers le coin supérieur droit."} className={"home-button_icon"} />
                    </a>
                    <a href={"/offres#services"} className={"home-offers_button is-light w-inline-block"}>
                      <div className={"home-button_text"}>
                        {"Découvrir"}
                      </div>
                      <div className={"home-button_line is-dark"}></div>
                      <img src={"/assets/6af47f85602df3af968fc5bb_icon-arrow-dark.svg"} loading={"lazy"} alt={"Flèche noire pointant vers le coin supérieur droit."} className={"home-button_icon"} />
                    </a>
                  </div>
                </div>
                <div className={"home-offers_bench"}>
                  <div className={"home-offers_spot"}></div>
                  <div className={"home-offers_dots"}></div>
                  <div className={"home-offers_visual"}>
                    <img src={"/assets/6af4a0e173dfbc04e8d0e2da_home-offre-landing.svg"} loading={"lazy"} alt={"Illustration Landing page"} className={"home-offers_visual-img"} />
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
                    {"Lancer"}
                  </div>
                  <h3 className={"home-offers_name"}>
                    {"Motion design"}
                  </h3>
                  <div className={"home-offers_sub"}>
                    {"Launch product"}
                  </div>
                  <p className={"home-offers_desc"}>
                    {"La vidéo motion design qui explique votre produit en 30 secondes. Script, animation, son, déclinée en 16:9, 1:1 et 9:16."}
                  </p>
                  <div className={"home-offers_price"}>
                    <div className={"home-offers_from"}>
                      {"à partir de"}
                    </div>
                    <div className={"home-offers_amount"}>
                      {"3 200 €"}
                    </div>
                    <div className={"home-offers_terms"}>
                      {"HT   ·   6 jours"}
                    </div>
                  </div>
                  <div className={"home-offers_actions"}>
                    <a href={"/offres#services"} className={"home-offers_button is-ghost w-inline-block"}>
                      <div className={"home-button_text"}>
                        {"+ Ajouter au brief"}
                      </div>
                      <div className={"home-button_line"}></div>
                      <img src={"/assets/6af47f8520b836dfebfa92f3_icon-arrow-white.svg"} loading={"lazy"} alt={"Flèche blanche pointant vers le coin supérieur droit."} className={"home-button_icon"} />
                    </a>
                    <a href={"/offres#services"} className={"home-offers_button is-light w-inline-block"}>
                      <div className={"home-button_text"}>
                        {"Découvrir"}
                      </div>
                      <div className={"home-button_line is-dark"}></div>
                      <img src={"/assets/6af47f85602df3af968fc5bb_icon-arrow-dark.svg"} loading={"lazy"} alt={"Flèche noire pointant vers le coin supérieur droit."} className={"home-button_icon"} />
                    </a>
                  </div>
                </div>
                <div className={"home-offers_bench"}>
                  <div className={"home-offers_spot"}></div>
                  <div className={"home-offers_dots"}></div>
                  <div className={"home-offers_visual is-wide"}>
                    <img src={"/assets/6af4a0e138853ff0a13b8190_home-offre-launch.svg"} loading={"lazy"} alt={"Illustration Motion design"} className={"home-offers_visual-img"} />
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
                    {"Construire"}
                  </div>
                  <h3 className={"home-offers_name"}>
                    {"Branding"}
                  </h3>
                  <p className={"home-offers_desc"}>
                    {"Identité, logo, couleurs, typographies et charte. La base de tout le reste."}
                  </p>
                  <div className={"home-offers_price"}>
                    <div className={"home-offers_from"}>
                      {"à partir de"}
                    </div>
                    <div className={"home-offers_amount"}>
                      {"2 200 €"}
                    </div>
                    <div className={"home-offers_terms"}>
                      {"HT   ·   4 à 6 semaines"}
                    </div>
                  </div>
                  <div className={"home-offers_actions"}>
                    <a href={"/offres#services"} className={"home-offers_button is-ghost w-inline-block"}>
                      <div className={"home-button_text"}>
                        {"+ Ajouter au brief"}
                      </div>
                      <div className={"home-button_line"}></div>
                      <img src={"/assets/6af47f8520b836dfebfa92f3_icon-arrow-white.svg"} loading={"lazy"} alt={"Flèche blanche pointant vers le coin supérieur droit."} className={"home-button_icon"} />
                    </a>
                    <a href={"/offres#services"} className={"home-offers_button is-light w-inline-block"}>
                      <div className={"home-button_text"}>
                        {"Découvrir"}
                      </div>
                      <div className={"home-button_line is-dark"}></div>
                      <img src={"/assets/6af47f85602df3af968fc5bb_icon-arrow-dark.svg"} loading={"lazy"} alt={"Flèche noire pointant vers le coin supérieur droit."} className={"home-button_icon"} />
                    </a>
                  </div>
                </div>
                <div className={"home-offers_bench"}>
                  <div className={"home-offers_spot"}></div>
                  <div className={"home-offers_dots"}></div>
                  <div className={"home-offers_visual"}>
                    <img src={"/assets/6af4a0e233cd47a3f4d18b9b_home-offre-branding.svg"} loading={"lazy"} alt={"Illustration Branding"} className={"home-offers_visual-img"} />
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
                    {"Construire"}
                  </div>
                  <h3 className={"home-offers_name"}>
                    {"Website"}
                  </h3>
                  <p className={"home-offers_desc"}>
                    {"Site vitrine sur mesure sous Webflow : accueil et 4 pages, SEO, et vous restez autonome."}
                  </p>
                  <div className={"home-offers_price"}>
                    <div className={"home-offers_from"}>
                      {"à partir de"}
                    </div>
                    <div className={"home-offers_amount"}>
                      {"3 800 €"}
                    </div>
                    <div className={"home-offers_terms"}>
                      {"HT   ·   4 à 6 semaines"}
                    </div>
                  </div>
                  <div className={"home-offers_actions"}>
                    <a href={"/offres#services"} className={"home-offers_button is-ghost w-inline-block"}>
                      <div className={"home-button_text"}>
                        {"+ Ajouter au brief"}
                      </div>
                      <div className={"home-button_line"}></div>
                      <img src={"/assets/6af47f8520b836dfebfa92f3_icon-arrow-white.svg"} loading={"lazy"} alt={"Flèche blanche pointant vers le coin supérieur droit."} className={"home-button_icon"} />
                    </a>
                    <a href={"/offres#services"} className={"home-offers_button is-light w-inline-block"}>
                      <div className={"home-button_text"}>
                        {"Découvrir"}
                      </div>
                      <div className={"home-button_line is-dark"}></div>
                      <img src={"/assets/6af47f85602df3af968fc5bb_icon-arrow-dark.svg"} loading={"lazy"} alt={"Flèche noire pointant vers le coin supérieur droit."} className={"home-button_icon"} />
                    </a>
                  </div>
                </div>
                <div className={"home-offers_bench"}>
                  <div className={"home-offers_spot"}></div>
                  <div className={"home-offers_dots"}></div>
                  <div className={"home-offers_visual"}>
                    <img src={"/assets/6af4a0e2d9de25d88cdcab3e_home-offre-website.svg"} loading={"lazy"} alt={"Illustration Website"} className={"home-offers_visual-img"} />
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
                    {"Construire"}
                  </div>
                  <h3 className={"home-offers_name"}>
                    {"UX Product"}
                  </h3>
                  <p className={"home-offers_desc"}>
                    {"Parcours, dashboards et design system : des interfaces SaaS que vos utilisateurs comprennent du premier coup."}
                  </p>
                  <div className={"home-offers_price"}>
                    <div className={"home-offers_from"}>
                      {"à partir de"}
                    </div>
                    <div className={"home-offers_amount"}>
                      {"6 300 €"}
                    </div>
                    <div className={"home-offers_terms"}>
                      {"HT   ·   3 à 8 semaines"}
                    </div>
                  </div>
                  <div className={"home-offers_actions"}>
                    <a href={"/offres#services"} className={"home-offers_button is-ghost w-inline-block"}>
                      <div className={"home-button_text"}>
                        {"+ Ajouter au brief"}
                      </div>
                      <div className={"home-button_line"}></div>
                      <img src={"/assets/6af47f8520b836dfebfa92f3_icon-arrow-white.svg"} loading={"lazy"} alt={"Flèche blanche pointant vers le coin supérieur droit."} className={"home-button_icon"} />
                    </a>
                    <a href={"/offres#services"} className={"home-offers_button is-light w-inline-block"}>
                      <div className={"home-button_text"}>
                        {"Découvrir"}
                      </div>
                      <div className={"home-button_line is-dark"}></div>
                      <img src={"/assets/6af47f85602df3af968fc5bb_icon-arrow-dark.svg"} loading={"lazy"} alt={"Flèche noire pointant vers le coin supérieur droit."} className={"home-button_icon"} />
                    </a>
                  </div>
                </div>
                <div className={"home-offers_bench"}>
                  <div className={"home-offers_spot"}></div>
                  <div className={"home-offers_dots"}></div>
                  <div className={"home-offers_visual"}>
                    <img src={"/assets/6af4a0e20c363bcac08550df_home-offre-ux.svg"} loading={"lazy"} alt={"Illustration UX Product"} className={"home-offers_visual-img"} />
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
                    {"Produire en continu"}
                  </div>
                  <h3 className={"home-offers_name"}>
                    {"Studio design"}
                  </h3>
                  <p className={"home-offers_desc"}>
                    {"Social media et contenus : posts, carrousels, motion et newsletters, produits chaque mois à vos couleurs."}
                  </p>
                  <div className={"home-offers_price"}>
                    <div className={"home-offers_from"}>
                      {"à partir de"}
                    </div>
                    <div className={"home-offers_amount"}>
                      {"1 900 €"}
                    </div>
                    <div className={"home-offers_terms"}>
                      {"HT / mois   ·   25 h par mois"}
                    </div>
                  </div>
                  <div className={"home-offers_actions"}>
                    <a href={"/offres#services"} className={"home-offers_button is-ghost w-inline-block"}>
                      <div className={"home-button_text"}>
                        {"+ Ajouter au brief"}
                      </div>
                      <div className={"home-button_line"}></div>
                      <img src={"/assets/6af47f8520b836dfebfa92f3_icon-arrow-white.svg"} loading={"lazy"} alt={"Flèche blanche pointant vers le coin supérieur droit."} className={"home-button_icon"} />
                    </a>
                    <a href={"/offres#services"} className={"home-offers_button is-light w-inline-block"}>
                      <div className={"home-button_text"}>
                        {"Découvrir"}
                      </div>
                      <div className={"home-button_line is-dark"}></div>
                      <img src={"/assets/6af47f85602df3af968fc5bb_icon-arrow-dark.svg"} loading={"lazy"} alt={"Flèche noire pointant vers le coin supérieur droit."} className={"home-button_icon"} />
                    </a>
                  </div>
                </div>
                <div className={"home-offers_bench"}>
                  <div className={"home-offers_spot"}></div>
                  <div className={"home-offers_dots"}></div>
                  <div className={"home-offers_visual is-wide"}>
                    <img src={"/assets/6af4a0e3918892839772e87c_home-offre-studio.svg"} loading={"lazy"} alt={"Illustration Studio design"} className={"home-offers_visual-img"} />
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
                    {"Produire en continu"}
                  </div>
                  <h3 className={"home-offers_name"}>
                    {"1-day"}
                  </h3>
                  <p className={"home-offers_desc"}>
                    {"Une journée entière de l’équipe Askane sur vos priorités du moment. Vous réservez vos jours, on s’adapte."}
                  </p>
                  <div className={"home-offers_price"}>
                    <div className={"home-offers_from"}>
                      {"à partir de"}
                    </div>
                    <div className={"home-offers_amount"}>
                      {"690 €"}
                    </div>
                    <div className={"home-offers_terms"}>
                      {"HT / jour   ·   3 jours min. par mois"}
                    </div>
                  </div>
                  <div className={"home-offers_actions"}>
                    <a href={"/offres#services"} className={"home-offers_button is-ghost w-inline-block"}>
                      <div className={"home-button_text"}>
                        {"+ Ajouter au brief"}
                      </div>
                      <div className={"home-button_line"}></div>
                      <img src={"/assets/6af47f8520b836dfebfa92f3_icon-arrow-white.svg"} loading={"lazy"} alt={"Flèche blanche pointant vers le coin supérieur droit."} className={"home-button_icon"} />
                    </a>
                    <a href={"/offres#services"} className={"home-offers_button is-light w-inline-block"}>
                      <div className={"home-button_text"}>
                        {"Découvrir"}
                      </div>
                      <div className={"home-button_line is-dark"}></div>
                      <img src={"/assets/6af47f85602df3af968fc5bb_icon-arrow-dark.svg"} loading={"lazy"} alt={"Flèche noire pointant vers le coin supérieur droit."} className={"home-button_icon"} />
                    </a>
                  </div>
                </div>
                <div className={"home-offers_bench"}>
                  <div className={"home-offers_spot"}></div>
                  <div className={"home-offers_dots"}></div>
                  <div className={"home-offers_visual"}>
                    <img src={"/assets/6af4a0e32974dd2aec76c3a9_home-offre-oneday.svg"} loading={"lazy"} alt={"Illustration 1-day"} className={"home-offers_visual-img"} />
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
                {"Landing page"}
              </div>
            </a>
            <a href={"#offres"} className={"home-offers_step w-inline-block"}>
              <div className={"home-offers_step-bar"}>
                <div className={"home-offers_step-fill"}></div>
              </div>
              <div className={"home-offers_step-text"}>
                {"Motion design"}
              </div>
            </a>
            <a href={"#offres"} className={"home-offers_step w-inline-block"}>
              <div className={"home-offers_step-bar"}>
                <div className={"home-offers_step-fill"}></div>
              </div>
              <div className={"home-offers_step-text"}>
                {"Branding"}
              </div>
            </a>
            <a href={"#offres"} className={"home-offers_step w-inline-block"}>
              <div className={"home-offers_step-bar"}>
                <div className={"home-offers_step-fill"}></div>
              </div>
              <div className={"home-offers_step-text"}>
                {"Website"}
              </div>
            </a>
            <a href={"#offres"} className={"home-offers_step w-inline-block"}>
              <div className={"home-offers_step-bar"}>
                <div className={"home-offers_step-fill"}></div>
              </div>
              <div className={"home-offers_step-text"}>
                {"UX Product"}
              </div>
            </a>
            <a href={"#offres"} className={"home-offers_step w-inline-block"}>
              <div className={"home-offers_step-bar"}>
                <div className={"home-offers_step-fill"}></div>
              </div>
              <div className={"home-offers_step-text"}>
                {"Studio design"}
              </div>
            </a>
            <a href={"#offres"} className={"home-offers_step w-inline-block"}>
              <div className={"home-offers_step-bar"}>
                <div className={"home-offers_step-fill"}></div>
              </div>
              <div className={"home-offers_step-text"}>
                {"1-day"}
              </div>
            </a>
          </div>
        </div>
      </div>
      <div className={"home-brief_wrap"}>
        <div data-home-brief={""} aria-hidden={"true"} className={"offres-mk_brief"}>
          <div className={"offres-mk_brief-left"}>
            <div className={"offres-mk_brief-title"}>
              {"Mon brief"}
            </div>
            <div data-brief-chips={""} className={"offres-mk_chips"}>
              <div data-brief-empty={""} className={"offres-mk_brief-empty"}>
                {"Ajoutez un ou plusieurs services"}
              </div>
            </div>
          </div>
          <div className={"offres-mk_brief-right"}>
            <div className={"offres-mk_total"}>
              <div className={"offres-mk_total-label"}>
                {"Estimation de départ"}
              </div>
              <div data-brief-total={""} className={"offres-mk_total-value"}>
                {"0"}
                {" "}
                {"€ HT"}
              </div>
            </div>
            <a href={"#contact"} className={"offres-mk_brief-cta w-inline-block"}>
              <div>
                {"En parler en 15 minutes"}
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
