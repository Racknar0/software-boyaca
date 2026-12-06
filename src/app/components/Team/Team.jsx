// Estructura JSX recuperada de la referencia; recursos locales y comportamiento en SiteRuntime.
export default function Team() {
  return (
    <section id={"equipe"} className={"home-team_component"}>
      <div className={"home-team_word"}>
        <img src={"/assets/6af4c8c307100e95649d5659_equipe-en-equipe.svg"} loading={"lazy"} alt={"En equipo"} className={"home-team_word-img"} />
        <img src={"/assets/6af4c8c307100e95649d5659_equipe-en-equipe.svg"} loading={"lazy"} alt={"Texto negro en cursiva que dice «En equipo» sobre fondo claro."} className={"home-team_word-hi"} />
      </div>
      <div className={"home-team_photo"}>
        <img src={"/assets/6af4c8c307100e95649d566d_equipe-william-hugo.avif"} loading={"lazy"} sizes={"(max-width: 791px) 100vw, 791px"} srcSet={"/assets/6af4c8c307100e95649d566d_equipe-william-hugo-p-500.avif 500w, /assets/6af4c8c307100e95649d566d_equipe-william-hugo.avif 791w"} alt={"William y Hugo, el equipo Askane"} className={"home-team_photo-img"} />
      </div>
      <div className={"home-team_member is-william"}>
        <h3 className={"home-team_name"}>
          {"William"}
        </h3>
        <p className={"home-team_role"}>
          {"Diseñador "}
          {"y"}
          {" "}
          <span className={"home-team_role-em"}>
            {"experto en Webflow"}
          </span>
        </p>
        <p className={"home-team_text"}>
          {"Tu web llegará más lejos con un sitio Webflow rápido y cuidado al detalle."}
        </p>
      </div>
      <div className={"home-team_member is-hugo"}>
        <h3 className={"home-team_name"}>
          {"Hugo"}
        </h3>
        <p className={"home-team_role is-hugo"}>
          {"Fundador "}
          {"y"}
          {" "}
          <span className={"home-team_role-em"}>
            {"director creativo"}
          </span>
        </p>
        <p className={"home-team_text is-hugo"}>
          {"Para el diseño y los prototipos, ¡él será tu contacto!"}
        </p>
      </div>
    </section>
  );
}
