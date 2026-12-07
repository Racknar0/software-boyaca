import "./Method.scss";

const phases = [
  {
    title: "Definimos el alcance",
    description: "Identificamos qué debe resolver el software y qué va primero.",
    deliverable: "Alcance y plan de entregas.",
  },
  {
    title: "Diseñamos y desarrollamos",
    description: "Desarrollamos por etapas para que tu equipo pruebe los avances.",
    deliverable: "Versión para pruebas.",
  },
  {
    title: "Publicamos y te acompañamos",
    description: "Validamos los flujos clave, publicamos y acordamos el soporte.",
    deliverable: "Solución en producción y documentación.",
  },
];

export default function Method() {
  return (
    <section id="metodo" className="sb-method" aria-labelledby="metodo-titulo">
      <div className="sb-method-inner">
        <header className="sb-method-header">
          <h2 id="metodo-titulo">Así trabajamos</h2>
          <p>Tu equipo participa desde la definición hasta la entrega.</p>
        </header>
        <ol className="sb-method-steps" role="list">
          {phases.map((phase, index) => (
            <li key={phase.title} className="sb-method-step">
              <span aria-hidden="true" className="sb-method-step-number">{index + 1}</span>
              <div className="sb-method-step-content">
                <h3>{phase.title}</h3>
                <p>{phase.description}</p>
              </div>
              <p className="sb-method-deliverable"><strong>Qué recibes</strong> {phase.deliverable}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
