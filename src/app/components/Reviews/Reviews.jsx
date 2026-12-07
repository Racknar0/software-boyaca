import "./Reviews.scss";

const questions = [
  {
    title: "¿Qué debería traer a la primera conversación?",
    answer: "Cuéntanos qué proceso quieres mejorar, quién lo realiza y qué herramientas usa hoy. Un ejemplo de un día normal de trabajo, una captura o un archivo de muestra nos ayuda a entender el contexto.",
  },
  {
    title: "¿Pueden trabajar con el software que ya usamos?",
    answer: "Sí. Revisamos la documentación y los accesos disponibles para decidir si conviene integrar, modernizar por partes o reemplazar un módulo. Si la plataforma tiene una API, podemos evaluar el intercambio de datos con las demás herramientas.",
  },
  {
    title: "¿Y si todavía estamos definiendo la idea?",
    answer: "Podemos empezar con un prototipo del flujo principal. Tu equipo lo prueba y con esa retroalimentación definimos qué necesita la primera versión y qué puede esperar.",
  },
  {
    title: "¿Cómo se manejan los datos si el proyecto usa IA?",
    answer: "Primero acordamos qué información necesita la herramienta, quién puede consultarla y dónde se procesa. Para tareas sensibles, también definimos cuándo una persona debe revisar el resultado.",
  },
];

export default function ProjectQuestions() {
  return (
    <section id="preguntas" className="sb-questions" aria-labelledby="preguntas-titulo">
      <div className="sb-questions-inner">
        <div className="sb-questions-intro">
          <h2 id="preguntas-titulo">Antes de empezar</h2>
          <p>Ya sea que tengas una idea por definir o un sistema en uso, podemos ayudarte a decidir el siguiente paso.</p>
          <a href="#contact">Conversemos sobre tu proyecto <span aria-hidden="true">↗</span></a>
        </div>
        <div className="sb-questions-list">
          {questions.map((question) => (
            <details key={question.title}>
              <summary>{question.title}<span aria-hidden="true"></span></summary>
              <p>{question.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
