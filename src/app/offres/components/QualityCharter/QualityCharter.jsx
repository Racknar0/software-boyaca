const deliverables = [
  {
    title: "Alcance y prioridades",
    description: "Acordamos qué problema resolver, quién usará el sistema, qué se conecta y qué queda para una siguiente etapa.",
  },
  {
    title: "Prototipo y desarrollo",
    description: "Validamos las pantallas clave y compartimos avances para que tu equipo pueda probar los flujos antes de la entrega.",
  },
  {
    title: "Pruebas y puesta en marcha",
    description: "Revisamos los recorridos principales, los permisos y el comportamiento en los dispositivos acordados. Coordinamos el despliegue.",
  },
  {
    title: "Documentación y continuidad",
    description: "Entregamos la documentación del proyecto y acordamos qué soporte, mantenimiento o mejoras necesita la operación.",
  },
];

export default function QualityCharter() {
  return (
    <section className="sb-offers-section sb-offers-section--delivery" id="charte" aria-labelledby="entrega-titulo">
      <div className="sb-shell sb-offers-delivery">
        <div className="sb-offers-intro">
          <h2 id="entrega-titulo">Del alcance a la puesta en marcha</h2>
          <p>Si apenas estás definiendo la idea, podemos empezar con diseño UX/UI y un prototipo para probar el flujo con tu equipo.</p>
          <a className="sb-offers-text-link" href="/#metodo">Conoce nuestra forma de trabajar <span aria-hidden="true">↗</span></a>
        </div>
        <ol className="sb-offers-delivery__list">
          {deliverables.map(({ title, description }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
