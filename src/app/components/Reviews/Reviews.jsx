// Estructura JSX recuperada de la referencia; recursos locales y comportamiento en SiteRuntime.
export default function Reviews() {
  return (
    <section id={"temoignages"} className={"home-reviews_component"}>
      <div className={"home-container"}>
        <h2 className={"home-reviews_title"}>
          {"Nos clients vous le diront "}
          <span className={"home-reviews_title-em"}>
            {"mieux que nous"}
            {" "}
            {"!"}
          </span>
        </h2>
        <div className={"home-reviews_grid"}>
          <article className={"home-reviews_card is-wide"}>
            <div className={"home-reviews_visual"}>
              <img src={"/assets/6af4c8c33f34dee0a8f5efba_temoignage-sifflet.avif"} loading={"lazy"} sizes={"(max-width: 1200px) 100vw, 1200px"} srcSet={"/assets/6af4c8c33f34dee0a8f5efba_temoignage-sifflet-p-500.avif 500w, /assets/6af4c8c33f34dee0a8f5efba_temoignage-sifflet-p-800.avif 800w, /assets/6af4c8c33f34dee0a8f5efba_temoignage-sifflet-p-1080.avif 1080w, /assets/6af4c8c33f34dee0a8f5efba_temoignage-sifflet.avif 1200w"} alt={"Interface utilisateur de Sentinel montrant une détection d'anomalie dans les commandes quotidiennes avec des alertes pour changement de distribution, métriques, fraîcheur des données, changement de schéma, et une surveillance automatique des valeurs nulles et dérives de corrélation dans une table de données."} className={"home-reviews_visual-img"} />
              <div className={"home-reviews_fade"}></div>
            </div>
            <div className={"home-reviews_card-inner is-wide"}>
              <p className={"home-reviews_quote is-wide"}>
                {"«"}
                {" "}
                {"Je ne peux que recommander Askane si vous cherchez un partenaire de confiance."}
                {" "}
                {"»"}
              </p>
              <div className={"home-reviews_who"}>
                <div className={"home-reviews_name"}>
                  {"Lindsay King"}
                </div>
                <div className={"home-reviews_role"}>
                  {"Head of Integrated Marketing "}
                  {"&"}
                  {" Brand Strategy, Sifflet Data"}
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
                {"I really appreciated their reactivity, their creativity, and the human side throughout the work process."}
                {" "}
                {"»"}
              </p>
              <div className={"home-reviews_who"}>
                <div className={"home-reviews_name"}>
                  {"Benoît Duhamel"}
                </div>
                <div className={"home-reviews_role"}>
                  {"CEO "}
                  {"&"}
                  {" Founder, S"}
                </div>
              </div>
            </div>
          </article>
          <article className={"home-reviews_card"}>
            <div className={"home-reviews_card-inner"}>
              <p className={"home-reviews_quote"}>
                {"«"}
                {" "}
                {"The website looks absolutely fire, and I’d work with you again with my eyes closed."}
                {" "}
                {"»"}
              </p>
              <div className={"home-reviews_who"}>
                <div className={"home-reviews_name"}>
                  {"Isabelle Lejeune"}
                </div>
                <div className={"home-reviews_role"}>
                  {"CMO, Joko"}
                </div>
              </div>
              <img src={"/assets/6af4c8c4caf991bd0b1d6699_temoignage-logo-joko.avif"} loading={"lazy"} alt={"Joko"} className={"home-reviews_logo"} />
            </div>
          </article>
          <article className={"home-reviews_card is-wide"}>
            <div className={"home-reviews_visual"}>
              <img src={"/assets/6af65b1e85943eaa9628aa2a_4%20%C2%B7%202_1.avif"} loading={"lazy"} sizes={"(max-width: 3200px) 100vw, 3200px"} srcSet={"/assets/6af65b1e85943eaa9628aa2a_4%20%C2%B7%202_1-p-500.png 500w, /assets/6af65b1e85943eaa9628aa2a_4%20%C2%B7%202_1-p-800.png 800w, /assets/6af65b1e85943eaa9628aa2a_4%20%C2%B7%202_1.avif 3200w"} alt={"Capture d'écran d'une interface web Smart Property affichant une galerie média avec onglets de filtres par tags comme images, vidéos, marketing et communication. La zone centrale montre des vignettes de médias avec options comme éditer, dupliquer, désactiver, télécharger. À droite, un panneau de résumé et de contrôle permet de configurer les jours et heures, la température, la date de début et fin, et la météo, avec des curseurs et cases à cocher en français."} className={"home-reviews_visual-img"} />
              <div className={"home-reviews_fade"}></div>
            </div>
            <div className={"home-reviews_card-inner is-wide"}>
              <p className={"home-reviews_quote is-wide"}>
                {"La meilleure des agences ! De la bonne humeur au produit fini et ce depuis 5 ans."}
              </p>
              <div className={"home-reviews_who"}>
                <div className={"home-reviews_name"}>
                  {"Oussama Abbou"}
                </div>
                <div className={"home-reviews_role"}>
                  {"CEO & Founder, SmartProspective"}
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
