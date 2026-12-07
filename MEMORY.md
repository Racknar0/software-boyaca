# Decisiones de Software Boyacá

- Frontend independiente en `G:/MultiVPS/SoftwareBoyaca/front`. App Router, React, JavaScript y SCSS. Las referencias de la etapa inicial están en `../askane-rea/` y no son una dependencia de ejecución.
- Software Boyacá ofrece desarrollo web y móvil, software a la medida, integraciones, automatización, IA, infraestructura, datos y mantenimiento. El catálogo usa `/offres`. Las soluciones se exploran desde `/#projets` y tienen fichas en `/projets/:slug`. La ruta `/projets` y los casos antiguos redirigen al carrusel.
- Los ejemplos de soluciones son escenarios ilustrativos. Los clientes confirmados por el usuario son Biozonos, Los Rones y STL-Gratis. Sus logos se sirven como archivos locales en `public/assets/clientes/`.
- El hero muestra una interpretación en marfil del Monumento a los Lanceros del Pantano de Vargas. `SiteRuntime` carga las partículas y la lente en dispositivos compatibles. La imagen estática sirve de alternativa.
- El contacto se realiza por WhatsApp. El botón abre un mensaje editable que la persona revisa y envía en WhatsApp. `#contact` es el destino de los enlaces existentes a contacto. Se retiraron el calendario, los enlaces y el contenido comercial de la referencia.
- Remoto `Racknar0/software-boyaca`, rama `master`. Producción en `ssh losrones`, `/srv/software-boyaca/front`, PM2 `software-boyaca-front` y puerto de loopback 3300. Nginx Proxy Manager termina TLS. Hostinger registra el dominio y la zona DNS se gestiona en Cloudflare. Consulta `AGENTS.md` para publicar y recuperar una versión.
- Vista de desarrollo en `127.0.0.1:3100`. Usar `--webpack` si Turbopack falla con el acceso a G: en el entorno aislado de Windows.
