import "./Method.scss";

const phases = [
  {
    title: "Entendemos tu operación",
    description: "Revisamos qué necesita tu equipo, cómo realiza el trabajo hoy y dónde se pierde tiempo. Priorizamos los flujos que conviene resolver primero y acordamos cómo validar el resultado.",
    deliverable: "Alcance, prioridades y plan de entregas.",
  },
  {
    title: "Diseñamos y desarrollamos",
    description: "Prototipamos los flujos principales cuando el proyecto lo requiere. Implementamos por etapas y te mostramos avances para que tu equipo pueda probarlos antes de la entrega final.",
    deliverable: "Demostraciones y una versión para pruebas.",
  },
  {
    title: "Publicamos y te acompañamos",
    description: "Verificamos los flujos críticos, preparamos la salida a producción y documentamos lo necesario para operar la solución. Acordamos el soporte posterior según el proyecto.",
    deliverable: "Solución en producción y documentación acordada.",
  },
];

export default function Method() {
  return (
    <section id="metodo" className="sb-method" aria-labelledby="metodo-titulo">
      <div className="sb-method-inner">
        <header className="sb-method-header">
          <h2 id="metodo-titulo">Así trabajamos</h2>
          <p>Tu equipo participa desde que definimos el alcance hasta que prueba la solución en su operación.</p>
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
