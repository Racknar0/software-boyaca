import "./LegalContent.scss";

export default function LegalContent() {
  return (
    <main className="sb-legal sb-shell">
      <h1>Acerca de este sitio y privacidad</h1>
      <section aria-labelledby="sitio">
        <h2 id="sitio">Acerca de Software Boyacá</h2>
        <p>Esta vista previa presenta servicios y ejemplos de soluciones de Software Boyacá. Las funciones, entregas, plazos y costos de cada proyecto se definen en una propuesta según su alcance.</p>
      </section>
      <section aria-labelledby="resumen">
        <h2 id="resumen">Resumen de tu proyecto</h2>
        <p>El formulario de la portada procesa tus respuestas en el navegador. Al pulsar <strong>Copiar resumen</strong>, el texto se guarda en el portapapeles de tu dispositivo. Esta vista previa no recibe el contenido del formulario ni crea reservas.</p>
        <p>Para describir una idea o un flujo de trabajo basta con información general. Evita incluir contraseñas, claves de acceso o información privada de otras personas.</p>
      </section>
      <section aria-labelledby="marcas">
        <h2 id="marcas">Marcas e imágenes</h2>
        <p>Los logos que aparecen en el sitio identifican a sus respectivos titulares. La imagen de la portada es una interpretación del Monumento a los Lanceros del Pantano de Vargas.</p>
      </section>
      <a className="sb-button" href="/">Volver al inicio <span aria-hidden="true">→</span></a>
    </main>
  );
}
