// Estructura JSX recuperada de la referencia; recursos locales y comportamiento en SiteRuntime.
export default function OffersProjects() {
  return (
    <section data-offres-pr={""} className={"offres-pr_section"}>
      <div data-end-in={""} className={"offres-pr_card"}>
        <div className={"offres-pr_text"}>
          <h2 className={"offres-pr_title"}>
            <span className={"offres-pr_line"}>
              {"Recomiéndanos un cliente,"}
            </span>
            <span className={"offres-pr_line-accent"}>
              {"y te damos el"}
              <span className={"offres-pr_accent"}>
                <span className={"span-h2-script"}>
                  {"10 %."}
                </span>
              </span>
            </span>
          </h2>
          <p className={"offres-pr_para"}>
            {"Por cada persona que nos recomiendes y se convierta en cliente."}
          </p>
        </div>
        <a href={"#rdv"} className={"offres-pr_btn w-inline-block"}>
          <div>
            {"Quiero recomendar a alguien"}
          </div>
          <div className={"offres-cta_sep"}></div>
          <div className={"offres-cta_icon"}></div>
        </a>
      </div>
    </section>
  );
}
