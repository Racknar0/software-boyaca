// Estructura JSX recuperada de la referencia; recursos locales y comportamiento en SiteRuntime.
export default function ProjectList() {
  return (
    <section id={"liste"} className={"prj-list"}>
      <div className={"home-container"}>
        <h2 className={"prj-list_title"}>
          {"Todos los proyectos, en una lista"}
        </h2>
        <ul role={"list"} className={"prj-list_grid"}></ul>
      </div>
    </section>
  );
}
