// Estructura JSX recuperada de la referencia; recursos locales y comportamiento en SiteRuntime.
export default function OffersProjects() {
  return (
    <section data-offres-pr={""} className={"offres-pr_section"}>
      <div data-end-in={""} className={"offres-pr_card"}>
        <div className={"offres-pr_text"}>
          <h2 className={"offres-pr_title"}>
            <span className={"offres-pr_line"}>
              {"Présentez-nous un client,"}
            </span>
            <span className={"offres-pr_line-accent"}>
              {"on vous reverse"}
              <span className={"offres-pr_accent"}>
                <span className={"span-h2-script"}>
                  {"10 %."}
                </span>
              </span>
            </span>
          </h2>
          <p className={"offres-pr_para"}>
            {"Pour chaque personne que vous nous présentez et qui devient cliente."}
          </p>
        </div>
        <a href={"#rdv"} className={"offres-pr_btn w-inline-block"}>
          <div>
            {"J’ai quelqu’un à présenter"}
          </div>
          <div className={"offres-cta_sep"}></div>
          <div className={"offres-cta_icon"}></div>
        </a>
      </div>
    </section>
  );
}
