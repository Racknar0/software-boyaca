// Estructura JSX recuperada de la referencia; recursos locales y comportamiento en SiteRuntime.
export default function Booking() {
  return (
    <section id={"rdv"} data-offres-rv={""} className={"offres-rv_section"}>
      <div className={"offres-rv_container"}>
        <div className={"offres-rv_beam"}></div>
        <div className={"offres-rv_halo"}></div>
        <div data-end-in={""} className={"offres-rv_card"}>
          <div className={"offres-rv_text"}>
            <div className={"offres-rv_eyebrow"}>
              {"Réservation"}
            </div>
            <h2 className={"offres-rv_title"}>
              <span className={"offres-rv_line"}>
                <span className={"offres-rv_line-inner"}>
                  {"15 minutes."}
                </span>
              </span>
              <span className={"offres-rv_line"}>
                <span className={"offres-rv_line-inner"}>
                  {"Une estimation."}
                </span>
              </span>
              <span className={"offres-rv_line"}>
                <span className={"offres-rv_line-accent"}>
                  <span className={"offres-rv_accent"}>
                    <span className={"span-h2-script"}>
                      {"Zéro"}
                    </span>
                  </span>
                  {"pitch."}
                </span>
              </span>
            </h2>
            <p className={"offres-rv_para"}>
              {"Choisissez un créneau. Vous repartez avec un prix et un délai, même si on ne travaille pas ensemble."}
            </p>
          </div>
          <div data-rv-widget={""} data-calendly={"https://calendly.com/hugoaskane/30min?hide_event_type_details=1"} className={"offres-rv_widget"}>
            <div className={"offres-rv_head"}>
              <img src={"/assets/6aeb395cfb3f5c0b0c1ed405_offres-rdv-avatar.avif"} loading={"lazy"} alt={"Hugo, Askane"} className={"offres-rv_avatar"} />
              <div className={"offres-rv_who"}>
                <div className={"offres-rv_host"}>
                  {"Hugo · Askane"}
                </div>
                <div className={"offres-rv_event"}>
                  {"Appel découverte, 15 minutes"}
                </div>
              </div>
            </div>
            <div className={"offres-rv_body"}>
              <div className={"offres-rv_cal"}>
                <div className={"offres-rv_month"}>
                  <div data-rv-month={""} className={"offres-rv_month-name"}>
                    {"Novembre 2026"}
                  </div>
                  <div className={"offres-rv_nav"}>
                    <div data-rv-prev={""} aria-label={"Mois précédent"} tabIndex={"0"} role={"button"} className={"offres-rv_nav-btn"}>
                      {"‹"}
                    </div>
                    <div data-rv-next={""} aria-label={"Mois suivant"} tabIndex={"0"} role={"button"} className={"offres-rv_nav-btn"}>
                      {"›"}
                    </div>
                  </div>
                </div>
                <div data-rv-grid={""} className={"offres-rv_grid"}></div>
              </div>
              <div className={"offres-rv_slots"}>
                <div data-rv-label={""} className={"offres-rv_day-label"}>
                  {"Choisissez un jour"}
                </div>
                <p className={"offres-rv_hint"}>
                  {"Les créneaux disponibles en temps réel s’ouvrent dans Calendly, directement sur le jour choisi."}
                </p>
                <div data-rv-open={""} tabIndex={"0"} role={"button"} className={"offres-rv_open"}>
                  <div>
                    {"Voir les créneaux"}
                  </div>
                  <div></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
