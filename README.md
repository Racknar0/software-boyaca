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

El catálogo mantiene la ruta `/offres` y las soluciones mantienen `/projets`. Los casos anteriores redirigen al portafolio. Los ejemplos explican posibles proyectos y las marcas de clientes aparecen en la portada.

El formulario genera un resumen local que se puede copiar. Está pendiente definir el canal que recibirá las solicitudes. La web se publica en [software-boyaca.com](https://software-boyaca.com/). El procedimiento de publicación en MultiVPS está en [AGENTS.md](./AGENTS.md).

La investigación visual previa está en `../askane-rea/`. El sitio usa sus recursos activos desde `public/` y `src/`. Las directrices del repositorio están en [AGENTS.md](./AGENTS.md).
