import { Fragment } from "react";
import "./Manifesto.scss";

function FocusWords({ text, start, end }) {
  const words = text.trim().split(/\s+/);
  const step = (end - start) / Math.max(1, words.length - 1);

  return words.map((word, index) => (
    <Fragment key={`${index}-${word}`}>
      {index > 0 && " "}
      <span
        className="sb-positioning-word"
        style={{ "--focus-start": `${(start + index * step).toFixed(2)}%` }}
      >
        {word}
      </span>
    </Fragment>
  ));
}

export default function Manifesto() {
  return (
    <section className="sb-positioning" aria-labelledby="posicionamiento-titulo">
      <div className="sb-positioning-inner">
        <p className="sb-positioning-origin">
          <FocusWords text="Desarrollo de software desde Boyacá, Colombia" start={11} end={18} />
        </p>
        <h2 id="posicionamiento-titulo">
          <FocusWords text="Software que se adapta a" start={22} end={34} />{" "}
          <em><FocusWords text="cómo trabaja tu empresa." start={38} end={48} /></em>
        </h2>
        <p className="sb-positioning-detail">
          <FocusWords
            text="Creamos tiendas en línea y sistemas para gestionar pedidos, inventario y reportes. Conectamos tus herramientas y automatizamos tareas repetitivas."
            start={51}
            end={64}
          />
        </p>
      </div>
    </section>
  );
}
