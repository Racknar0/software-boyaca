// Estructura JSX recuperada de la referencia; recursos locales y comportamiento en SiteRuntime.
export default function Team() {
  return (
    <section id={"equipe"} className={"home-team_component"}>
      <div className={"home-team_word"}>
        <img src={"/assets/6af4c8c307100e95649d5659_equipe-en-equipe.svg"} loading={"lazy"} alt={"En équipe"} className={"home-team_word-img"} />
        <img src={"/assets/6af4c8c307100e95649d5659_equipe-en-equipe.svg"} loading={"lazy"} alt={"Texte en italique noir disant « En équipe » sur fond clair."} className={"home-team_word-hi"} />
      </div>
      <div className={"home-team_photo"}>
        <img src={"/assets/6af4c8c307100e95649d566d_equipe-william-hugo.avif"} loading={"lazy"} sizes={"(max-width: 791px) 100vw, 791px"} srcSet={"/assets/6af4c8c307100e95649d566d_equipe-william-hugo-p-500.avif 500w, /assets/6af4c8c307100e95649d566d_equipe-william-hugo.avif 791w"} alt={"William et Hugo, l’équipe Askane"} className={"home-team_photo-img"} />
      </div>
      <div className={"home-team_member is-william"}>
        <h3 className={"home-team_name"}>
          {"William"}
        </h3>
        <p className={"home-team_role"}>
          {"Designer "}
          {"&"}
          {" "}
          <span className={"home-team_role-em"}>
            {"expert Webflow"}
          </span>
        </p>
        <p className={"home-team_text"}>
          {"Votre site atteindra de nouveaux sommets grâce à un site Webflow performant et méticuleusement préparé."}
        </p>
      </div>
      <div className={"home-team_member is-hugo"}>
        <h3 className={"home-team_name"}>
          {"Hugo"}
        </h3>
        <p className={"home-team_role is-hugo"}>
          {"Fondateur "}
          {"&"}
          {" "}
          <span className={"home-team_role-em"}>
            {"directeur de création"}
          </span>
        </p>
        <p className={"home-team_text is-hugo"}>
          {"Pour le design et les maquettes, c’est à lui que vous aurez affaire"}
          {" "}
          {"!"}
        </p>
      </div>
    </section>
  );
}
