const questions = [
  {
    title: "¿Qué tipos de tiendas y portales pueden desarrollar?",
    answer: "Podemos construir desde un catálogo administrable con pedidos hasta una tienda con flujo de compra, pagos y seguimiento. El alcance depende de tu operación y de los sistemas que ya utilizas.",
  },
  {
    title: "¿Una aplicación móvil puede funcionar sin conexión?",
    answer: "Sí, si el flujo se diseña para eso. La aplicación puede guardar ciertos registros en el dispositivo y sincronizarlos al recuperar conexión. Durante el diseño se define qué datos estarán disponibles sin señal.",
  },
  {
    title: "¿Puedo comenzar con un prototipo o una versión inicial?",
    answer: "Sí. Podemos diseñar y probar los recorridos principales o desarrollar una primera versión que resuelva una necesidad concreta antes de ampliar el alcance.",
  },
  {
    title: "¿Puedo contratar solo una integración o infraestructura?",
    answer: "Sí. Una conexión entre sistemas, un despliegue o una migración pueden tratarse como proyectos independientes.",
  },
  {
    title: "¿Qué se entrega al terminar el desarrollo?",
    answer: "La entrega se acuerda con el alcance. Puede incluir el código fuente, el acceso a los entornos definidos y la documentación técnica y operativa que tu equipo necesita para continuar.",
  },
  {
    title: "¿Cómo funciona el soporte después de publicar?",
    answer: "Acordamos qué se atiende, cómo reportar incidentes y cómo se priorizan las mejoras. El plan puede cubrir monitoreo, copias y pruebas de restauración según las necesidades del proyecto.",
  },
];

export default function OffersFaq() {
  return (
    <section className="sb-offers-section sb-offers-section--faq" id="faq" aria-labelledby="faq-titulo">
      <div className="sb-shell sb-offers-faq">
        <div className="sb-offers-intro">
          <h2 id="faq-titulo">Preguntas frecuentes</h2>
          <p>Lo que conviene saber antes de empezar un proyecto o actualizar un sistema.</p>
        </div>
        <div className="sb-offers-faq__list">
          {questions.map(({ title, answer }) => (
            <details key={title}>
              <summary>{title}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
