# Decisiones de la réplica

- Ubicación actual: `G:/MultiVPS/SoftwareBoyaca/front`; referencias temporales en la carpeta hermana `../askane-rea`. Trasladado desde STLHUB por petición del usuario.
- El hero sustituye el busto por una interpretación del Pantano de Vargas en marfil. La imagen está reflejada para apuntar hacia el interior desde la derecha; la lente y las partículas son efectos reales del runtime. Recurso final: `public/assets/pantano-vargas-marfil-inward.png`.

- Base de referencia: `https://www.askane.agency/`, observada el 6 de diciembre de 2026 mediante REA. Esta primera etapa conserva contenido y diseño; los cambios de marca quedan para después.
- Idioma del sitio: español por petición posterior del usuario. La traducción incluye JSX, metadatos, accesibilidad, SVG con texto editable y textos dinámicos del runtime; mantiene marcas, slugs y contenido gráfico de los casos de estudio. Fechas del calendario con configuración española.
- Proyecto independiente Next.js 16.5 / React 19.3.1, JavaScript y SCSS. Se recuperaron 16 rutas y se convirtió su estructura a componentes JSX de servidor.
- Los módulos WebGL/GSAP de la referencia se conservan localmente y se inicializan tras hidratar. `RuntimeScope` administra sus recursos y limpieza. Los enlaces normales reinician el documento para evitar mezclar mutaciones de los efectos con navegación SPA.
- No se carga Webflow Forms, jQuery ni Finsweet. Los recursos necesarios están en `public/`; `../askane-rea` solo contiene investigación y se puede eliminar.
- El envío del formulario de contacto está pendiente de un servicio propio. Vimeo y Calendly conservan los destinos de la referencia.
- Git local en `master`; aún sin remoto, dominio ni destino de producción. No heredar configuración de despliegue de los proyectos hermanos.
- En este entorno aislado de Windows, Turbopack no puede canonicalizar la unidad G: y el socket local está restringido. La compilación normal fuera del aislamiento funciona; para la revisión local se arrancó Webpack en `127.0.0.1:3100`. No es una limitación del proyecto ni cambia el despliegue futuro.
