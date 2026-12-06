// Estructura JSX recuperada de la referencia; recursos locales y comportamiento en SiteRuntime.
export default function ProjectPreview() {
  return (
    <aside role={"dialog"} aria-hidden={"true"} aria-labelledby={"prj-peek-title"} aria-modal={"true"} className={"prj-peek"}>
      <div className={"prj-peek_top"}>
        <p className={"prj-peek_pos"}>
          <span className={"prj-peek_n"}>
            {"01"}
          </span>
          {"de "}
          <span className={"prj-peek_t"}>
            {"12"}
          </span>
        </p>
        <div aria-label={"Cerrar vista previa"} className={"prj-peek_x"}>
          <img src={"/assets/6af50c4740665ef1496ddd33_prj-icon-close.svg"} loading={"lazy"} alt={""} className={"prj-peek_x-icon"} />
        </div>
      </div>
      <div className={"prj-peek_frame"}>
        <img src={"/assets/6af50b55e3b849250a3f980d_catalogue-tomorro.avif"} loading={"lazy"} sizes={"(max-width: 1500px) 100vw, 1500px"} srcSet={"/assets/6af50b55e3b849250a3f980d_catalogue-tomorro-p-500.avif 500w, /assets/6af50b55e3b849250a3f980d_catalogue-tomorro-p-800.avif 800w, /assets/6af50b55e3b849250a3f980d_catalogue-tomorro-p-1080.avif 1080w, /assets/6af50b55e3b849250a3f980d_catalogue-tomorro.avif 1500w"} alt={""} className={"prj-peek_img"} />
      </div>
      <h2 id={"prj-peek-title"} className={"prj-peek_name"}>
        {"Proyecto"}
      </h2>
      <div className={"prj-peek_meta"}>
        <div data-peek={"sector"} className={"prj-peek_row"}>
          <div className={"prj-peek_k"}>
            {"Sector"}
          </div>
          <div className={"prj-peek_v"}>
            {"—"}
          </div>
        </div>
        <div data-peek={"svc"} className={"prj-peek_row"}>
          <div className={"prj-peek_k"}>
            {"Especialidades"}
          </div>
          <div className={"prj-peek_v"}>
            {"—"}
          </div>
        </div>
        <div data-peek={"year"} className={"prj-peek_row"}>
          <div className={"prj-peek_k"}>
            {"Año"}
          </div>
          <div className={"prj-peek_v"}>
            {"—"}
          </div>
        </div>
        <div data-peek={"country"} className={"prj-peek_row"}>
          <div className={"prj-peek_k"}>
            {"Mercado"}
          </div>
          <div className={"prj-peek_v"}>
            {"—"}
          </div>
        </div>
      </div>
      <p className={"prj-peek_did"}>
        {"—"}
      </p>
      <div className={"prj-peek_stat"}>
        <div className={"prj-peek_stat-n"}>
          {"—"}
        </div>
        <div className={"prj-peek_stat-t"}>
          {"—"}
        </div>
      </div>
      <div className={"prj-peek_act"}>
        <a href={"#"} className={"home-button is-gradient prj-peek_go w-inline-block"}>
          <div className={"home-button_text"}>
            {"Ver el caso de estudio"}
          </div>
          <div className={"home-button_line"}></div>
          <img src={"/assets/6af47f8520b836dfebfa92f3_icon-arrow-white.svg"} loading={"lazy"} alt={"Flecha blanca que apunta a la esquina superior derecha."} className={"home-button_icon"} />
        </a>
        <div role={"button"} tabIndex={"0"} className={"prj-peek_next"}>
          {"Proyecto siguiente"}
          <img src={"/assets/6af50c47f21c659010b6e44e_prj-icon-next.svg"} loading={"lazy"} alt={""} className={"prj-peek_next-icon"} />
        </div>
      </div>
    </aside>
  );
}
