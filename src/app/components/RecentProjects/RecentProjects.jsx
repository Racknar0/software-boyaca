// Estructura JSX recuperada de la referencia; recursos locales y comportamiento en SiteRuntime.
export default function RecentProjects() {
  return (
    <section id={"projets"} className={"home-projects_component"}>
      <div className={"home-container"}>
        <div className={"home-projects_header"}>
          <h2 className={"home-projects_title"}>
            {"Nos projets"}
            <span className={"home-projects_title-em"}>
              {"récents."}
            </span>
          </h2>
          <div className={"home-projects_aside"}>
            <div className={"home-projects_eye"}>
              <div className={"home-projects_iris"}>
                <div className={"home-projects_pupil"}></div>
                <div className={"home-projects_glint"}></div>
              </div>
            </div>
            <p className={"home-projects_lead"}>
              {"Une sélection. Survolez une ligne : la lentille montre le projet, en couleur."}
            </p>
          </div>
        </div>
        <div className={"w-dyn-list"}>
          <div role={"list"} className={"home-projects_list w-dyn-items"}>
            <div role={"listitem"} className={"w-dyn-item"}>
              <a data-slug={"joko"} href={"/projets/joko"} className={"home-projects_row w-inline-block"}>
                <div className={"home-projects_num"}></div>
                <h3 className={"home-projects_name"}>
                  {"Joko"}
                </h3>
                <p className={"home-projects_desc"}>
                  {"Refonte intégrale et déploiement d’un écosystème web hybride pour JOKO."}
                </p>
                <p className={"home-projects_tags"}>
                  {"UX UI Design · Webflow"}
                </p>
                <p className={"home-projects_year"}>
                  {"2025"}
                </p>
                <img src={"/assets/6af48ae2f78105971e4a03e7_icon-arrow-white-20.svg"} loading={"lazy"} alt={"Flèche blanche pointant vers le coin supérieur droit."} className={"home-projects_arrow"} />
                <img src={"/assets/6af652efe740039368542b5f_Vignette%20%C2%B7%20Joko.png"} loading={"lazy"} alt={"Joko"} sizes={"100vw"} srcSet={"/assets/6af652efe740039368542b5f_Vignette%20%C2%B7%20Joko-p-500.png 500w, /assets/6af652efe740039368542b5f_Vignette%20%C2%B7%20Joko-p-800.png 800w, /assets/6af652efe740039368542b5f_Vignette%20%C2%B7%20Joko-p-1080.png 1080w, /assets/6af652efe740039368542b5f_Vignette%20%C2%B7%20Joko.png 1500w"} className={"home-projects_img"} />
              </a>
            </div>
            <div role={"listitem"} className={"w-dyn-item"}>
              <a data-slug={"tomorro"} href={"/projets/tomorro"} className={"home-projects_row w-inline-block"}>
                <div className={"home-projects_num"}></div>
                <h3 className={"home-projects_name"}>
                  {"Tomorro"}
                </h3>
                <p className={"home-projects_desc"}>
                  {"Créer une vidéo en motion design reprenant 3 fonctionnalités primordiales de l'outil TOMORRO"}
                </p>
                <p className={"home-projects_tags"}>
                  {"UX UI Design · Motion design"}
                </p>
                <p className={"home-projects_year"}>
                  {"2026"}
                </p>
                <img src={"/assets/6af48ae2f78105971e4a03e7_icon-arrow-white-20.svg"} loading={"lazy"} alt={"Flèche blanche pointant vers le coin supérieur droit."} className={"home-projects_arrow"} />
                <img src={"/assets/6af652a3c880c46a21dec6f9_Vignette%20%C2%B7%20Tomorro.png"} loading={"lazy"} alt={"Tomorro"} sizes={"100vw"} srcSet={"/assets/6af652a3c880c46a21dec6f9_Vignette%20%C2%B7%20Tomorro-p-500.png 500w, /assets/6af652a3c880c46a21dec6f9_Vignette%20%C2%B7%20Tomorro-p-800.png 800w, /assets/6af652a3c880c46a21dec6f9_Vignette%20%C2%B7%20Tomorro-p-1080.png 1080w, /assets/6af652a3c880c46a21dec6f9_Vignette%20%C2%B7%20Tomorro-p-1600.png 1600w, /assets/6af652a3c880c46a21dec6f9_Vignette%20%C2%B7%20Tomorro.png 2000w"} className={"home-projects_img"} />
              </a>
            </div>
            <div role={"listitem"} className={"w-dyn-item"}>
              <a data-slug={"sifflet-data"} href={"/projets/sifflet-data"} className={"home-projects_row w-inline-block"}>
                <div className={"home-projects_num"}></div>
                <h3 className={"home-projects_name"}>
                  {"Sifflet Data"}
                </h3>
                <p className={"home-projects_desc"}>
                  {"Refonte et accompagnement sur l’ensemble des supports de communication de Sifflet Data."}
                </p>
                <p className={"home-projects_tags"}>
                  {"UX UI Design · Branding · Motion design"}
                </p>
                <p className={"home-projects_year"}>
                  {"2025"}
                </p>
                <img src={"/assets/6af48ae2f78105971e4a03e7_icon-arrow-white-20.svg"} loading={"lazy"} alt={"Flèche blanche pointant vers le coin supérieur droit."} className={"home-projects_arrow"} />
                <img src={"/assets/6af65302a3755de6bf874d24_Vignette%20%C2%B7%20Sifflet%20Data.png"} loading={"lazy"} alt={"Sifflet Data"} sizes={"100vw"} srcSet={"/assets/6af65302a3755de6bf874d24_Vignette%20%C2%B7%20Sifflet%20Data-p-500.png 500w, /assets/6af65302a3755de6bf874d24_Vignette%20%C2%B7%20Sifflet%20Data-p-800.png 800w, /assets/6af65302a3755de6bf874d24_Vignette%20%C2%B7%20Sifflet%20Data-p-1080.png 1080w, /assets/6af65302a3755de6bf874d24_Vignette%20%C2%B7%20Sifflet%20Data.png 1500w"} className={"home-projects_img"} />
              </a>
            </div>
            <div role={"listitem"} className={"w-dyn-item"}>
              <a data-slug={"gigi"} href={"/projets/gigi"} className={"home-projects_row w-inline-block"}>
                <div className={"home-projects_num"}></div>
                <h3 className={"home-projects_name"}>
                  {"Gigi"}
                </h3>
                <p className={"home-projects_desc"}>
                  {"Propulser l'outil Gigi au sommet de la désirabilité."}
                </p>
                <p className={"home-projects_tags"}>
                  {"Motion design · UX UI"}
                </p>
                <p className={"home-projects_year"}>
                  {"2025"}
                </p>
                <img src={"/assets/6af48ae2f78105971e4a03e7_icon-arrow-white-20.svg"} loading={"lazy"} alt={"Flèche blanche pointant vers le coin supérieur droit."} className={"home-projects_arrow"} />
                <img src={"/assets/6af652df6471d30e22388d2b_Vignette%20%C2%B7%20Gigi.png"} loading={"lazy"} alt={"Gigi"} sizes={"100vw"} srcSet={"/assets/6af652df6471d30e22388d2b_Vignette%20%C2%B7%20Gigi-p-500.png 500w, /assets/6af652df6471d30e22388d2b_Vignette%20%C2%B7%20Gigi-p-800.png 800w, /assets/6af652df6471d30e22388d2b_Vignette%20%C2%B7%20Gigi-p-1080.png 1080w, /assets/6af652df6471d30e22388d2b_Vignette%20%C2%B7%20Gigi.png 1500w"} className={"home-projects_img"} />
              </a>
            </div>
            <div role={"listitem"} className={"w-dyn-item"}>
              <a data-slug={"cyruss"} href={"/projets/cyruss"} className={"home-projects_row w-inline-block"}>
                <div className={"home-projects_num"}></div>
                <h3 className={"home-projects_name"}>
                  {"Cyruss"}
                </h3>
                <p className={"home-projects_desc"}>
                  {"Transformer le parcours locatif, souvent perçu comme un parcours du combattant, en une expérience fluide, sécurisée et intelligente"}
                </p>
                <p className={"home-projects_tags"}>
                  {"UX UI Design · Branding"}
                </p>
                <p className={"home-projects_year"}>
                  {"2025"}
                </p>
                <img src={"/assets/6af48ae2f78105971e4a03e7_icon-arrow-white-20.svg"} loading={"lazy"} alt={"Flèche blanche pointant vers le coin supérieur droit."} className={"home-projects_arrow"} />
                <img src={"/assets/6af652d0f160151baa3d5fc9_Vignette%20%C2%B7%20Cyruss.png"} loading={"lazy"} alt={"Cyruss"} sizes={"100vw"} srcSet={"/assets/6af652d0f160151baa3d5fc9_Vignette%20%C2%B7%20Cyruss-p-500.png 500w, /assets/6af652d0f160151baa3d5fc9_Vignette%20%C2%B7%20Cyruss-p-800.png 800w, /assets/6af652d0f160151baa3d5fc9_Vignette%20%C2%B7%20Cyruss-p-1080.png 1080w, /assets/6af652d0f160151baa3d5fc9_Vignette%20%C2%B7%20Cyruss.png 1500w"} className={"home-projects_img"} />
              </a>
            </div>
            <div role={"listitem"} className={"w-dyn-item"}>
              <a data-slug={"supply"} href={"/projets/supply"} className={"home-projects_row w-inline-block"}>
                <div className={"home-projects_num"}></div>
                <h3 className={"home-projects_name"}>
                  {"SupplyOS"}
                </h3>
                <p className={"home-projects_desc"}>
                  {"Créer un cockpit unifié pour le commerce de demain."}
                </p>
                <p className={"home-projects_tags"}>
                  {"UX UI Design · Webflow"}
                </p>
                <p className={"home-projects_year"}>
                  {"2023 - 2026"}
                </p>
                <img src={"/assets/6af48ae2f78105971e4a03e7_icon-arrow-white-20.svg"} loading={"lazy"} alt={"Flèche blanche pointant vers le coin supérieur droit."} className={"home-projects_arrow"} />
                <img src={"/assets/6af65320a3755de6bf87503b_Vignette%20%C2%B7%20SupplyOS.png"} loading={"lazy"} alt={"SupplyOS"} sizes={"100vw"} srcSet={"/assets/6af65320a3755de6bf87503b_Vignette%20%C2%B7%20SupplyOS-p-500.png 500w, /assets/6af65320a3755de6bf87503b_Vignette%20%C2%B7%20SupplyOS-p-800.png 800w, /assets/6af65320a3755de6bf87503b_Vignette%20%C2%B7%20SupplyOS-p-1080.png 1080w, /assets/6af65320a3755de6bf87503b_Vignette%20%C2%B7%20SupplyOS.png 1500w"} className={"home-projects_img"} />
              </a>
            </div>
            <div role={"listitem"} className={"w-dyn-item"}>
              <a data-slug={"ileo"} href={"/projets/ileo"} className={"home-projects_row w-inline-block"}>
                <div className={"home-projects_num"}></div>
                <h3 className={"home-projects_name"}>
                  {"iLeo"}
                </h3>
                <p className={"home-projects_desc"}>
                  {"Redéfinir les standards du SIRH par le design et l'innovation web."}
                </p>
                <p className={"home-projects_tags"}>
                  {"Website"}
                </p>
                <p className={"home-projects_year"}>
                  {"2024"}
                </p>
                <img src={"/assets/6af48ae2f78105971e4a03e7_icon-arrow-white-20.svg"} loading={"lazy"} alt={"Flèche blanche pointant vers le coin supérieur droit."} className={"home-projects_arrow"} />
                <img src={"/assets/6af6531145c25a72767d8971_Vignette%20%C2%B7%20iLeo.png"} loading={"lazy"} alt={"iLeo"} sizes={"100vw"} srcSet={"/assets/6af6531145c25a72767d8971_Vignette%20%C2%B7%20iLeo-p-500.png 500w, /assets/6af6531145c25a72767d8971_Vignette%20%C2%B7%20iLeo-p-800.png 800w, /assets/6af6531145c25a72767d8971_Vignette%20%C2%B7%20iLeo-p-1080.png 1080w, /assets/6af6531145c25a72767d8971_Vignette%20%C2%B7%20iLeo.png 1500w"} className={"home-projects_img"} />
              </a>
            </div>
          </div>
        </div>
        <div className={"home-projects_footer"}>
          <p className={"home-projects_more"}>
            {"Le reste du portfolio vous attend sur la page Projets."}
          </p>
          <a href={"/projets"} className={"home-button is-light w-inline-block"}>
            <div className={"home-button_text"}>
              {"Voir tous les projets"}
            </div>
            <div className={"home-button_line is-dark"}></div>
            <img src={"/assets/6af47f85602df3af968fc5bb_icon-arrow-dark.svg"} loading={"lazy"} alt={"Flèche noire pointant vers le coin supérieur droit."} className={"home-button_icon"} />
          </a>
        </div>
      </div>
      <div className={"home-projects_lens"}>
        <div className={"home-projects_lens-img"}></div>
        <div className={"home-projects_lens-shade"}></div>
      </div>
    </section>
  );
}
