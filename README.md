# Askane Front

Reconstrucción en Next.js de la referencia [Askane](https://www.askane.agency/), organizada como proyecto independiente.

Interfaz en español: contenido, metadatos, navegación, accesibilidad, formularios y textos de las animaciones. Se conservan las marcas y las capturas originales de los casos de estudio; las rutas técnicas mantienen sus nombres para conservar los enlaces.

## Desarrollo local

Se requiere Node.js 20.19+, 22.13+ o 24+ para las herramientas instaladas; se recomienda Node.js 22 LTS. El entorno de creación utiliza Node.js 22.22.2.

```sh
npm ci
npm run dev
```

Next.js indica la dirección local al arrancar. Para elegir otro puerto, usar `npm run dev -- --port 3100`.

## Validación y ejecución

```sh
npm run lint
npm run build
npm start
```

El proyecto utiliza App Router, JavaScript/JSX y SCSS. Las versiones exactas de Next.js, React y las herramientas están fijadas en `package.json` y `package-lock.json`.

## Referencia y recursos

La investigación con REA y las capturas de comparación se guardan en `../askane-rea/`. Esa carpeta es temporal y puede eliminarse sin afectar al sitio. Los recursos necesarios para ejecutar la réplica deben estar dentro de `public/` o `src/`.

La réplica contiene 16 rutas: inicio, proyectos, ofertas, menciones legales y 12 casos de estudio. El HTML se ha convertido en componentes JSX de servidor por sección; no se consulta la página original para renderizar. Los estilos, fuentes, imágenes y módulos de animación se sirven desde el propio proyecto.

```text
src/app/                       Rutas App Router y componentes de cada vista
src/app/projets/[slug]/         Casos de estudio estáticos
src/components/                Cabecera, pie y frontera de animación compartidos
src/styles/reference/          CSS original conservado y localizado
src/styles/globals.scss         Ajustes SCSS propios
public/assets/                 Fuentes, imágenes e ilustraciones
public/runtime/                Módulos visuales locales auditados
```

`SiteRuntime` inicializa los efectos después de la hidratación. La navegación conserva enlaces HTML normales para reiniciar los efectos por documento; no depende del runtime de Webflow, jQuery ni Finsweet. El brief persiste en el almacenamiento local del navegador.

El showreel y algunos casos mantienen sus vídeos de Vimeo; la reserva mantiene Calendly, que se carga al solicitarla. El formulario de contacto conserva el diseño y la validación, pero su envío queda pendiente de conectar a un servicio propio. Actualmente muestra el aviso de envío no disponible y conserva los campos; no envía datos al formulario de la web de referencia.

## Comprobaciones de esta versión

- `npm run lint` y `npm run build`.
- Las 16 rutas válidas responden 200 y los casos desconocidos devuelven 404.
- Comparaciones con REA a 1440 × 1000 y 390 × 844, más navegación móvil, filtros de proyectos, brief y acordeón de preguntas frecuentes.
- Recursos locales, anclas y ausencia de dependencias de ejecución hacia la carpeta de análisis.

Los efectos animados cambian de fase entre capturas; su posición instantánea no representa una diferencia de diseño. Los vídeos externos conservan la disponibilidad del proveedor original.

## Git y despliegue

Repositorio Git local independiente, rama `master`, sin remoto asignado. Todavía no hay un dominio, VPS ni procedimiento de producción configurados para esta web. No usa los despliegues de Gosalvi ni de los otros proyectos del workspace.

Las reglas de implementación y despliegue están en [AGENTS.md](./AGENTS.md).
