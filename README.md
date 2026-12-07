# Software Boyacá

Frontend en Next.js para la empresa de desarrollo de software. La portada reúne servicios, ejemplos de soluciones, clientes, metodología y soporte. Incluye páginas de catálogo, portafolio y privacidad.

## Vista local

```sh
npm ci
npm run dev -- --hostname 127.0.0.1 --port 3100
```

En Windows con la unidad G: dentro del entorno de Codex, agregar `--webpack` al comando de desarrollo si Turbopack no puede acceder a la ruta.

## Validación

```sh
npm run lint
npm run build
npm start
```

El catálogo está en `/offres`. El carrusel `/#projets` muestra ejemplos y enlaza a sus fichas en `/projets/:slug`. Los casos anteriores y `/projets` redirigen al carrusel. Las marcas de clientes aparecen en la portada.

El contacto abre WhatsApp con un mensaje inicial editable. La web se publica en [software-boyaca.com](https://software-boyaca.com/). El procedimiento de publicación en MultiVPS está en [AGENTS.md](./AGENTS.md).

La investigación visual previa está en `../askane-rea/`. El sitio usa sus recursos activos desde `public/` y `src/`. Las directrices del repositorio están en [AGENTS.md](./AGENTS.md).
