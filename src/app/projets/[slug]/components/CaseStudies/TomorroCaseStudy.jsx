// Estructura JSX recuperada de la referencia; recursos locales y comportamiento en SiteRuntime.
export default function TomorroCaseStudy() {
  return (
    <main id={"projet"} className={"pv1"}>
      <section className={"pv1-hero"}>
        <div className={"home-container"}>
          <a href={"/projets"} className={"pv1-back w-inline-block"}>
            <img src={"/assets/6af4e88827313a861ddc6130_home-icon-arrow-left.svg"} loading={"lazy"} alt={"Flèche blanche pointant vers la gauche sur un fond sombre."} className={"pv1-back_icon"} />
            <div>
              {"Tous les projets"}
            </div>
          </a>
          <div className={"pv1-hero_head"}>
            <h1 className={"pv1-hero_title"}>
              {"Tomorro"}
            </h1>
            <div className={"pv1-hero_side"}>
              <p className={"pv1-hero_lead"}>
                {"Créer une vidéo en motion design reprenant 3 fonctionnalités primordiales de l'outil TOMORRO"}
              </p>
              <div className={"pv1-hero_cta"}>
                <a rel={"noopener"} target={"_blank"} href={"https://www.tomorro.com/"} className={"home-button is-light w-inline-block"}>
                  <div className={"home-button_text"}>
                    {"Voir le site en ligne"}
                  </div>
                  <img src={"/assets/6af47f85602df3af968fc5bb_icon-arrow-dark.svg"} loading={"lazy"} alt={"Flèche noire pointant vers le coin supérieur droit."} className={"home-button_icon"} />
                </a>
              </div>
            </div>
          </div>
          <div className={"pv1-meta"}>
            <div className={"pv1-meta_item"}>
              <div className={"pv1-meta_label"}>
                {"Client"}
              </div>
              <div className={"pv1-meta_value"}>
                {"Tomorro"}
              </div>
            </div>
            <div className={"pv1-meta_item"}>
              <div className={"pv1-meta_label"}>
                {"Année"}
              </div>
              <div className={"pv1-meta_value"}>
                {"2026"}
              </div>
            </div>
            <div className={"pv1-meta_item"}>
              <div className={"pv1-meta_label"}>
                {"Pays"}
              </div>
              <div className={"pv1-meta_value"}>
                {"France"}
              </div>
            </div>
            <div className={"pv1-meta_item"}>
              <div className={"pv1-meta_label"}>
                {"Industrie"}
              </div>
              <div className={"pv1-meta_value"}>
                {"Legaltech"}
              </div>
            </div>
            <div className={"pv1-meta_item is-wide"}>
              <div className={"pv1-meta_label"}>
                {"Expertises"}
              </div>
              <div className={"pv1-meta_list w-dyn-list"}>
                <div role={"list"} className={"pv1-meta_items w-dyn-items"}>
                  <div role={"listitem"} className={"pv1-meta_tag w-dyn-item"}>
                    <div className={"pv1-meta_value"}>
                      {"Motion Design"}
                    </div>
                  </div>
                  <div role={"listitem"} className={"pv1-meta_tag w-dyn-item"}>
                    <div className={"pv1-meta_value"}>
                      {"Figma Design"}
                    </div>
                  </div>
                  <div role={"listitem"} className={"pv1-meta_tag w-dyn-item"}>
                    <div className={"pv1-meta_value"}>
                      {"SaaS App"}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <figure className={"pv1-hero_media"}>
            <div className={"pv1-frame is-hero"}>
              <img src={"/assets/6af60d6694fe039f30490a59_6af60cf5dab923e55b6a4530_cms-tomorro.avif"} loading={"eager"} fetchPriority={"high"} alt={""} className={"pv1-frame_img"} />
              <img loading={"eager"} fetchPriority={"high"} alt={""} className={"pv1-frame_img w-dyn-bind-empty"} />
              <img src={"/assets/6af60d6694fe039f30490a5c_6af60cf9c1361b3200bb2cff_cms-catalogue-tomorro.avif"} loading={"eager"} fetchPriority={"high"} alt={"Tomorro"} className={"pv1-frame_img"} />
            </div>
            <figcaption className={"pv1-cap pv1-cap"}>
              <div className={"pv1-cap_label"}>
                {"Le film"}
              </div>
              <div className={"pv1-cap_detail"}></div>
            </figcaption>
          </figure>
          <div className={"pv1-data pv1-hero_vimeo"}>
            {"1204842482"}
          </div>
        </div>
      </section>
      <section className={"pv1-story"}>
        <div className={"home-container"}>
          <div className={"pv1-row is-context"}>
            <div className={"pv1-side"}>
              <div className={"pv1-num"}></div>
              <div className={"pv1-label"}>
                {"Le contexte"}
              </div>
            </div>
            <div className={"pv1-main"}>
              <p className={"pv1-context"}>
                {"Tomorro est une legaltech française qui réinvente la gestion des contrats grâce à l'intelligence artificielle. Sa plateforme CLM (Contract Lifecycle Management) et son assistant IA Oro automatisent la création, la négociation, la signature et le suivi des contrats. Certifiée ISO 27001 et conforme au RGPD, Tomorro accélère les processus contractuels de plus de 2 000 entreprises comme Qonto, Nestlé ou Vinci."}
              </p>
            </div>
          </div>
        </div>
        <div className={"pv1-flow"}>
          <div data-type={"Chapitre"} data-slot={"defi"} className={"pv1-block"}>
            <div className={"home-container pv1-block_in"}>
              <div className={"pv1-row"}>
                <div className={"pv1-side"}>
                  <div className={"pv1-num"}></div>
                  <div className={"pv1-label"}>
                    {"Le défi"}
                  </div>
                </div>
                <div className={"pv1-main"}>
                  <div className={"pv1-rt w-richtext"}>
                    <h2>
                      {"Le brief : Trois fonctionnalités, %%un seul film.%%"}
                    </h2>
                    <p>
                      {"Tomorro voulait montrer ce que son IA change concrètement dans la vie d’un contrat, sans transformer la démo en tutoriel. Le brief : raconter en motion design trois fonctionnalités clés de la plateforme, dans l’univers vert de la marque."}
                    </p>
                    <ul>
                      <li>
                        <strong>
                          {"Revue par l’IA"}
                        </strong>
                        {" : Oro repère les clauses à risque, classe ses recommandations et propose une reformulation."}
                      </li>
                      <li>
                        <strong>
                          {"Analyse des modèles"}
                        </strong>
                        {" : Oro lit le document et suggère automatiquement les champs à remplir."}
                      </li>
                      <li>
                        <strong>
                          {"Assistant Oro"}
                        </strong>
                        {" : une question posée en langage naturel, une réponse en quelques secondes."}
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div data-type={"Visuels"} data-slot={"v1"} className={"pv1-block"}>
            <div className={"home-container pv1-block_in"}>
              <figure className={"pv1-media"}>
                <div className={"pv1-cells"}>
                  <div className={"pv1-cell is-1"}>
                    <div className={"pv1-frame"}>
                      <img alt={""} loading={"lazy"} className={"pv1-frame_img w-dyn-bind-empty"} />
                    </div>
                    <div className={"pv1-cap"}>
                      <div className={"pv1-cap_label"}>
                        {"Oro, l’assistant IA – Extrait du film"}
                      </div>
                      <div className={"pv1-cap_detail"}></div>
                    </div>
                  </div>
                  <div className={"pv1-cell is-2"}>
                    <div className={"pv1-frame"}>
                      <img alt={""} loading={"lazy"} className={"pv1-frame_img w-dyn-bind-empty"} />
                    </div>
                    <div className={"pv1-cap"}>
                      <div className={"pv1-cap_label"}>
                        {"La revue par l’IA – Extrait du film"}
                      </div>
                      <div className={"pv1-cap_detail"}></div>
                    </div>
                  </div>
                </div>
              </figure>
            </div>
          </div>
          <div data-type={"Vidéo"} data-slot={"d1"} data-loop={"1"} data-format={"Large"} className={"pv1-block"}>
            <div className={"home-container pv1-block_in"}>
              <figure className={"pv1-media"}>
                <div className={"pv1-cells"}>
                  <div className={"pv1-cell is-1"}>
                    <div className={"pv1-frame"}></div>
                    <div className={"pv1-cap"}>
                      <div className={"pv1-cap_label w-dyn-bind-empty"}></div>
                      <div className={"pv1-cap_detail"}></div>
                    </div>
                  </div>
                </div>
              </figure>
              <div className={"pv1-data pv1-block_vimeo w-dyn-bind-empty"}></div>
            </div>
          </div>
          <div data-type={"Chapitre"} data-slot={"reponse"} className={"pv1-block"}>
            <div className={"home-container pv1-block_in"}>
              <div className={"pv1-row"}>
                <div className={"pv1-side"}>
                  <div className={"pv1-num"}></div>
                  <div className={"pv1-label"}>
                    {"Notre réponse"}
                  </div>
                </div>
                <div className={"pv1-main"}>
                  <div className={"pv1-rt w-dyn-bind-empty w-richtext"}></div>
                </div>
              </div>
            </div>
          </div>
          <div data-type={"Visuels"} data-slot={"v2"} className={"pv1-block"}>
            <div className={"home-container pv1-block_in"}>
              <figure className={"pv1-media"}>
                <div className={"pv1-cells"}>
                  <div className={"pv1-cell is-1"}>
                    <div className={"pv1-frame"}>
                      <img alt={""} loading={"lazy"} className={"pv1-frame_img w-dyn-bind-empty"} />
                    </div>
                    <div className={"pv1-cap"}>
                      <div className={"pv1-cap_label w-dyn-bind-empty"}></div>
                      <div className={"pv1-cap_detail"}></div>
                    </div>
                  </div>
                  <div className={"pv1-cell is-2"}>
                    <div className={"pv1-frame"}>
                      <img alt={""} loading={"lazy"} className={"pv1-frame_img w-dyn-bind-empty"} />
                    </div>
                    <div className={"pv1-cap"}>
                      <div className={"pv1-cap_label w-dyn-bind-empty"}></div>
                      <div className={"pv1-cap_detail"}></div>
                    </div>
                  </div>
                </div>
              </figure>
            </div>
          </div>
          <div data-type={"Vidéo"} data-slot={"d2"} data-loop={"0"} data-format={"Bord à bord"} className={"pv1-block"}>
            <div className={"home-container pv1-block_in"}>
              <figure className={"pv1-media"}>
                <div className={"pv1-cells"}>
                  <div className={"pv1-cell is-1"}>
                    <div className={"pv1-frame"}></div>
                    <div className={"pv1-cap"}>
                      <div className={"pv1-cap_label w-dyn-bind-empty"}></div>
                      <div className={"pv1-cap_detail"}></div>
                    </div>
                  </div>
                </div>
              </figure>
              <div className={"pv1-data pv1-block_vimeo w-dyn-bind-empty"}></div>
            </div>
          </div>
          <div data-type={"Chiffres clés"} data-slot={"chiffres"} className={"pv1-block"}>
            <div className={"home-container pv1-block_in"}>
              <div className={"pv1-row"}>
                <div className={"pv1-side"}>
                  <div className={"pv1-num"}></div>
                  <div className={"pv1-label"}>
                    {"Le résultat"}
                  </div>
                </div>
                <div className={"pv1-main"}>
                  <div className={"pv1-figs"}>
                    <div className={"pv1-fig"}>
                      <div className={"pv1-fig_n w-dyn-bind-empty"}></div>
                      <p className={"pv1-fig_t w-dyn-bind-empty"}></p>
                    </div>
                    <div className={"pv1-fig"}>
                      <div className={"pv1-fig_n w-dyn-bind-empty"}></div>
                      <p className={"pv1-fig_t w-dyn-bind-empty"}></p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div data-type={"Visuels"} data-slot={"v3"} className={"pv1-block"}>
            <div className={"home-container pv1-block_in"}>
              <figure className={"pv1-media"}>
                <div className={"pv1-cells"}>
                  <div className={"pv1-cell is-1"}>
                    <div className={"pv1-frame"}>
                      <img alt={""} loading={"lazy"} className={"pv1-frame_img w-dyn-bind-empty"} />
                    </div>
                    <div className={"pv1-cap"}>
                      <div className={"pv1-cap_label w-dyn-bind-empty"}></div>
                      <div className={"pv1-cap_detail"}></div>
                    </div>
                  </div>
                  <div className={"pv1-cell is-2"}>
                    <div className={"pv1-frame"}>
                      <img alt={""} loading={"lazy"} className={"pv1-frame_img w-dyn-bind-empty"} />
                    </div>
                    <div className={"pv1-cap"}>
                      <div className={"pv1-cap_label w-dyn-bind-empty"}></div>
                      <div className={"pv1-cap_detail"}></div>
                    </div>
                  </div>
                  <div className={"pv1-cell is-3"}>
                    <div className={"pv1-frame"}>
                      <img alt={""} loading={"lazy"} className={"pv1-frame_img w-dyn-bind-empty"} />
                    </div>
                  </div>
                </div>
              </figure>
            </div>
          </div>
          <div data-type={"Vidéo"} data-slot={"d3"} data-loop={"1"} data-format={"Large"} className={"pv1-block"}>
            <div className={"home-container pv1-block_in"}>
              <figure className={"pv1-media"}>
                <div className={"pv1-cells"}>
                  <div className={"pv1-cell is-1"}>
                    <div className={"pv1-frame"}></div>
                    <div className={"pv1-cap"}>
                      <div className={"pv1-cap_label w-dyn-bind-empty"}></div>
                      <div className={"pv1-cap_detail"}></div>
                    </div>
                  </div>
                </div>
              </figure>
              <div className={"pv1-data pv1-block_vimeo w-dyn-bind-empty"}></div>
            </div>
          </div>
          <div data-type={"Citation"} data-slot={"citation"} className={"pv1-block"}>
            <div className={"home-container pv1-block_in"}>
              <div className={"pv1-quote"}>
                <p className={"pv1-quote_extrait w-dyn-bind-empty"}></p>
                <p className={"pv1-quote_text w-dyn-bind-empty"}></p>
                <div className={"pv1-quote_who"}>
                  <img alt={""} loading={"lazy"} className={"pv1-quote_avatar w-dyn-bind-empty"} />
                  <div className={"pv1-quote_id"}>
                    <div className={"pv1-quote_name w-dyn-bind-empty"}></div>
                    <div className={"pv1-quote_role"}>
                      <div className={"pv1-quote_poste w-dyn-bind-empty"}></div>
                      <div className={"pv1-quote_sep"}>
                        {"·"}
                      </div>
                      <div className={"pv1-quote_ent w-dyn-bind-empty"}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className={"pv1-team"}>
        <div className={"home-container"}>
          <div className={"pv1-team_grid"}>
            <div className={"pv1-team_col"}>
              <div className={"pv1-team_name"}>
                {"Hugo"}
              </div>
              <div className={"pv1-team_role"}>
                {"Fondateur "}
                {"&"}
                {" directeur de création"}
              </div>
              <div className={"pv1-team_list w-richtext"}>
                <ul>
                  <li>
                    {"Motion design"}
                  </li>
                  <li>
                    {"UX UI design"}
                  </li>
                </ul>
              </div>
            </div>
            <div className={"pv1-team_col"}>
              <div className={"pv1-team_name"}>
                {"William"}
              </div>
              <div className={"pv1-team_role"}>
                {"Designer "}
                {"&"}
                {" expert Webflow"}
              </div>
              <div className={"pv1-team_list w-dyn-bind-empty w-richtext"}></div>
            </div>
            <div className={"pv1-team_col is-tools"}>
              <div className={"pv1-team_name"}>
                {"Les outils"}
              </div>
              <div className={"pv1-team_role pv1-tools_count"}></div>
              <div className={"pv1-tools w-dyn-list"}>
                <div role={"list"} className={"pv1-tools_list w-dyn-items"}>
                  <div role={"listitem"} className={"pv1-tools_item w-dyn-item"}>
                    <div>
                      {"Figma"}
                    </div>
                  </div>
                  <div role={"listitem"} className={"pv1-tools_item w-dyn-item"}>
                    <div>
                      {"Premiere Pro"}
                    </div>
                  </div>
                  <div role={"listitem"} className={"pv1-tools_item w-dyn-item"}>
                    <div>
                      {"Photoshop"}
                    </div>
                  </div>
                  <div role={"listitem"} className={"pv1-tools_item w-dyn-item"}>
                    <div>
                      {"After Effect"}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id={"suivant"} className={"pv1-next"}>
        <div className={"home-container pv1-next_in"}>
          <div className={"pv1-next_wrap w-dyn-list"}>
            <div role={"list"} className={"pv1-next_list w-dyn-items"}>
              <div role={"listitem"} className={"pv1-next_item w-dyn-item"}>
                <a data-slug={"gigi"} href={"/projets/gigi"} className={"pv1-next_card w-inline-block"}>
                  <div className={"pv1-next_txt"}>
                    <div className={"pv1-next_kicker"}>
                      {"Projet suivant"}
                    </div>
                    <div className={"pv1-next_name"}>
                      {"Gigi"}
                    </div>
                    <p className={"pv1-next_lead"}>
                      {"Propulser l'outil Gigi au sommet de la désirabilité."}
                    </p>
                    <div className={"pv1-next_cta"}>
                      <div className={"home-button is-light"}>
                        <div className={"home-button_text"}>
                          {"Voir le projet"}
                        </div>
                        <img src={"/assets/6af47f85602df3af968fc5bb_icon-arrow-dark.svg"} loading={"lazy"} alt={"Flèche noire pointant vers le coin supérieur droit."} className={"home-button_icon"} />
                      </div>
                    </div>
                    <div className={"pv1-data pv1-next_ordre"}>
                      {"3"}
                    </div>
                  </div>
                  <div className={"pv1-next_visual"}>
                    <img src={"/assets/6af60d6794fe039f30490abc_6af60cb27f1b7a58d7f6bc8a_cms-gigi.avif"} loading={"lazy"} alt={""} className={"pv1-next_img"} />
                    <img src={"/assets/6af652df6471d30e22388d2b_Vignette%20%C2%B7%20Gigi.png"} loading={"lazy"} alt={""} sizes={"100vw"} srcSet={"/assets/6af652df6471d30e22388d2b_Vignette%20%C2%B7%20Gigi-p-500.png 500w, /assets/6af652df6471d30e22388d2b_Vignette%20%C2%B7%20Gigi-p-800.png 800w, /assets/6af652df6471d30e22388d2b_Vignette%20%C2%B7%20Gigi-p-1080.png 1080w, /assets/6af652df6471d30e22388d2b_Vignette%20%C2%B7%20Gigi.png 1500w"} className={"pv1-next_img"} />
                  </div>
                </a>
              </div>
              <div role={"listitem"} className={"pv1-next_item w-dyn-item"}>
                <a data-slug={"joko"} href={"/projets/joko"} className={"pv1-next_card w-inline-block"}>
                  <div className={"pv1-next_txt"}>
                    <div className={"pv1-next_kicker"}>
                      {"Projet suivant"}
                    </div>
                    <div className={"pv1-next_name"}>
                      {"Joko"}
                    </div>
                    <p className={"pv1-next_lead"}>
                      {"Refonte intégrale et déploiement d’un écosystème web hybride pour JOKO."}
                    </p>
                    <div className={"pv1-next_cta"}>
                      <div className={"home-button is-light"}>
                        <div className={"home-button_text"}>
                          {"Voir le projet"}
                        </div>
                        <img src={"/assets/6af47f85602df3af968fc5bb_icon-arrow-dark.svg"} loading={"lazy"} alt={"Flèche noire pointant vers le coin supérieur droit."} className={"home-button_icon"} />
                      </div>
                    </div>
                    <div className={"pv1-data pv1-next_ordre"}>
                      {"1"}
                    </div>
                  </div>
                  <div className={"pv1-next_visual"}>
                    <img src={"/assets/6af60d26f9bcfb476f254f43_6af60cb17b1cccce236a698f_cms-joko.avif"} loading={"lazy"} alt={""} className={"pv1-next_img"} />
                    <img src={"/assets/6af652efe740039368542b5f_Vignette%20%C2%B7%20Joko.png"} loading={"lazy"} alt={""} sizes={"100vw"} srcSet={"/assets/6af652efe740039368542b5f_Vignette%20%C2%B7%20Joko-p-500.png 500w, /assets/6af652efe740039368542b5f_Vignette%20%C2%B7%20Joko-p-800.png 800w, /assets/6af652efe740039368542b5f_Vignette%20%C2%B7%20Joko-p-1080.png 1080w, /assets/6af652efe740039368542b5f_Vignette%20%C2%B7%20Joko.png 1500w"} className={"pv1-next_img"} />
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
