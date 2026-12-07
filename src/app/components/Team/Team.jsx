import "./Team.scss";

const operatingStages = [
  {
    title: "Entorno de pruebas",
    text: "Valida los cambios con tu equipo antes de publicarlos.",
  },
  {
    title: "Puesta en producción",
    text: "Preparamos el despliegue y el procedimiento para volver a una versión estable.",
  },
  {
    title: "Monitoreo y respaldos",
    text: "Definimos qué vigilar, a quién alertar y cómo recuperar los datos.",
  },
];

export default function Operations() {
  return (
    <section id="operacion" className="sb-operations" aria-labelledby="operacion-titulo">
      <div className="sb-operations-inner">
        <div className="sb-operations-copy">
          <h2 id="operacion-titulo">Infraestructura para mantener tu software en marcha.</h2>
          <p>
            Podemos configurar tu plataforma en la nube o en un VPS, o migrarla desde
            un servidor existente. Acordamos cómo se publican las actualizaciones,
            qué accesos necesita tu equipo y qué se debe respaldar para recuperar
            el servicio si ocurre un fallo.
          </p>
          <a href="/offres#infraestructura" className="sb-operations-link">
            Ver infraestructura y soporte <span aria-hidden="true">↗</span>
          </a>
        </div>
        <ol className="sb-operations-stages" role="list" aria-label="Preparación y operación del software">
          {operatingStages.map((stage) => (
            <li key={stage.title}>
              <h3>{stage.title}</h3>
              <p>{stage.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
