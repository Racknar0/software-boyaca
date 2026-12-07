<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Software Boyacá

## Aplicación

- Repositorio independiente en `G:/MultiVPS/SoftwareBoyaca/front`. Remoto `https://github.com/Racknar0/software-boyaca.git` y rama de despliegue `master`.
- Next.js App Router, React, JavaScript/JSX y SCSS. Conserva el español de Colombia en la interfaz, los metadatos, los textos de accesibilidad y los mensajes dinámicos.
- El catálogo usa `/offres`. El carrusel de ejemplos vive en `/#projets` y enlaza a las fichas `/projets/:slug`. `/projets` redirige de forma permanente a la sección de portada.
- Los recursos de uso público viven en `public/`. El material de referencia en `../askane-rea/` queda fuera del repositorio y del despliegue.
- La portada carga el monumento, la lente y los puntos desde recursos locales. Mantén la navegación con teclado y las alternativas para pantallas táctiles y para movimiento reducido.
- La sección `#contact` de la portada recibe los enlaces existentes a contacto. El botón abre el WhatsApp oficial con un mensaje inicial editable que la persona puede revisar y enviar allí. Centraliza el número y el mensaje en el código. Guarda credenciales y claves fuera de Git.

## Entorno local

Se puede abrir la web en `http://127.0.0.1:3100` desde la raíz del repositorio.

```powershell
npm ci
npm run dev -- --webpack --hostname 127.0.0.1 --port 3100
npm run lint
npm run build -- --webpack
```

La opción `--webpack` permite compilar en el entorno aislado de Windows si Turbopack falla al acceder a la unidad G:.

## Producción en MultiVPS

| Componente | Ubicación |
| --- | --- |
| VPS | `ssh losrones` (`vmi3208510`, `155.133.23.36:22822`), usuario `root` |
| Aplicación | `/srv/software-boyaca/front` |
| Node en el VPS | `/root/.nvm/versions/node/v24.14.1/bin` |
| PM2 | `software-boyaca-front`, configuración `/srv/software-boyaca/ecosystem.config.cjs` |
| Puerto interno | `127.0.0.1:3300` |
| Proxy compartido | Contenedor `nginx-proxy-manager`, en `/srv/proxy` |
| Configuración del sitio | `/srv/proxy/data/nginx/custom/software-boyaca.conf`, cargada desde `/srv/proxy/data/nginx/custom/http.conf` |
| URL canónica | `https://software-boyaca.com/`, con redirección desde WWW y desde HTTP |
| Registro y DNS | Hostinger registra el dominio. Cloudflare gestiona la zona. El registro A del dominio apunta al VPS y el CNAME de WWW apunta al dominio raíz. |
| Certificado en el VPS | Let's Encrypt para ambos nombres en `/srv/proxy/letsencrypt/live/software-boyaca.com/`. Renueva `software-boyaca-certbot.timer`. |

Mantén la aplicación en su ruta, puerto y proceso propios. Aplica cualquier cambio de Nginx al archivo del sitio y valida el contenedor con `docker exec nginx-proxy-manager nginx -t` antes de una recarga deliberada. El panel, cuando se necesita, se abre mediante el túnel SSH `ssh -N -L 8181:127.0.0.1:81 losrones`. Verifica la renovación con `systemctl status software-boyaca-certbot.timer`. Si hace falta ejecutar la comprobación manual, usa `systemctl start software-boyaca-certbot.service`.

Para el proxy de Cloudflare usa **Full (Strict)** cuando estén servidos los certificados de origen y de borde. Conserva los registros MX y TXT de la zona al cambiar registros web.

### Publicar una revisión

1. Pasa lint y build localmente. Confirma y publica los cambios en `origin/master`. Obtén el SHA completo de la revisión publicada con `git ls-remote origin refs/heads/master`.
2. Entra con `ssh losrones`. Verifica `hostname`, `pm2 describe software-boyaca-front` y el estado de `/srv/software-boyaca/front`. Comprueba que la carpeta activa esté limpia y registra su SHA para poder reconstruir esa revisión desde GitHub si hace falta.
3. Compila una copia nueva fuera de la carpeta activa. Sustituye el ejemplo de `sha` por el SHA publicado del paso 1.

```bash
set -e
export PATH=/root/.nvm/versions/node/v24.14.1/bin:$PATH
app=/srv/software-boyaca
sha=SHA_PUBLICADO
release="$(mktemp -d "$app/front-release.XXXXXX")"
git clone --branch master --single-branch https://github.com/Racknar0/software-boyaca.git "$release/front"
test "$(git -C "$release/front" rev-parse HEAD)" = "$sha"
cd "$release/front"
npm ci --include=dev --no-fund
npm run build
```

4. Cuando el build termine, mueve la carpeta activa a `front-previo` dentro del mismo directorio temporal de esta publicación y pon la nueva `front` en `/srv/software-boyaca/front`. Reinicia exclusivamente `pm2 restart software-boyaca-front`. Realiza una publicación a la vez.
5. Comprueba que el SHA activo sea el previsto y que respondan la portada, el catálogo y una ficha de soluciones. Verifica que `/projets` devuelva 308 con destino `/#projets` y que WWW redirija al dominio raíz. Después de verificar, guarda la lista de procesos con `pm2 save`.

```bash
git -C /srv/software-boyaca/front rev-parse HEAD
pm2 describe software-boyaca-front
curl --retry 8 --retry-connrefused -fsS -o /dev/null http://127.0.0.1:3300/
for route in / /offres /projets/comercio-e-inventario; do
  curl -fsS -o /dev/null "https://software-boyaca.com$route"
done
curl -sSI https://software-boyaca.com/projets
curl -sSI https://www.software-boyaca.com/
```

6. Con el sitio verificado, elimina el directorio temporal de esta publicación, incluida `front-previo`. Comprueba su ruta antes de borrarlo. Si la comprobación falla, mueve la versión fallida al directorio temporal, devuelve `front-previo` a `/srv/software-boyaca/front` y reinicia el mismo proceso. Elimina el directorio temporal al recuperar el servicio. Para volver a una versión después de cerrar una publicación, compila su SHA desde GitHub. Mantén la configuración de DNS, el proxy y la renovación del certificado al publicar código.

## Memoria

Lee `MEMORY.md` al iniciar trabajo en el repositorio. Registra allí decisiones duraderas, cambios reales en infraestructura y pendientes que afecten el siguiente despliegue.

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
