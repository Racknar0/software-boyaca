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
              {"Reserva"}
            </div>
            <h2 className={"offres-rv_title"}>
              <span className={"offres-rv_line"}>
                <span className={"offres-rv_line-inner"}>
                  {"15 minutos."}
                </span>
              </span>
              <span className={"offres-rv_line"}>
                <span className={"offres-rv_line-inner"}>
                  {"Una estimación."}
                </span>
              </span>
              <span className={"offres-rv_line"}>
                <span className={"offres-rv_line-accent"}>
                  <span className={"offres-rv_accent"}>
                    <span className={"span-h2-script"}>
                      {"Sin"}
                    </span>
                  </span>
                  {"presiones."}
                </span>
              </span>
            </h2>
            <p className={"offres-rv_para"}>
              {"Elige un horario. Te llevas un precio y un plazo, aunque al final no trabajemos juntos."}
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
                  {"Llamada inicial, 15 minutos"}
                </div>
              </div>
            </div>
            <div className={"offres-rv_body"}>
              <div className={"offres-rv_cal"}>
                <div className={"offres-rv_month"}>
                  <div data-rv-month={""} className={"offres-rv_month-name"}>
                    {"Noviembre 2026"}
                  </div>
                  <div className={"offres-rv_nav"}>
                    <div data-rv-prev={""} aria-label={"Mes anterior"} tabIndex={"0"} role={"button"} className={"offres-rv_nav-btn"}>
                      {"‹"}
                    </div>
                    <div data-rv-next={""} aria-label={"Mes siguiente"} tabIndex={"0"} role={"button"} className={"offres-rv_nav-btn"}>
                      {"›"}
                    </div>
                  </div>
                </div>
                <div data-rv-grid={""} className={"offres-rv_grid"}></div>
              </div>
              <div className={"offres-rv_slots"}>
                <div data-rv-label={""} className={"offres-rv_day-label"}>
                  {"Elige un día"}
                </div>
                <p className={"offres-rv_hint"}>
                  {"Los horarios disponibles se abren en Calendly, directamente en el día elegido."}
                </p>
                <div data-rv-open={""} tabIndex={"0"} role={"button"} className={"offres-rv_open"}>
                  <div>
                    {"Ver horarios disponibles"}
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
