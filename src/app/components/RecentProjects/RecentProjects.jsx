"use client";

import { useRef, useState } from "react";
import { solutions } from "@/app/projets/solutions";
import "./RecentProjects.scss";

const artBySolution = {
  "comercio-e-inventario": "web",
  "operacion-en-campo": "movil",
  "gestion-operativa": "software",
  "pedidos-automatizados": "integraciones",
  "asistente-documental": "ia",
  "migracion-a-la-nube": "infraestructura",
  "tablero-de-gestion": "datos",
  "modernizacion-de-software": "mantenimiento",
};

function moveArtwork(event) {
  if (event.pointerType !== "mouse") return;

  const artwork = event.currentTarget;
  const bounds = artwork.getBoundingClientRect();
  const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 28;
  const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 28;

  artwork.style.setProperty("--solution-image-x", `${x}px`);
  artwork.style.setProperty("--solution-image-y", `${y}px`);
}

function resetArtwork(event) {
  event.currentTarget.style.removeProperty("--solution-image-x");
  event.currentTarget.style.removeProperty("--solution-image-y");
}

export default function RecentProjects() {
  const viewportRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const lastIndex = solutions.length - 1;

  function goTo(index) {
    const viewport = viewportRef.current;
    const slide = viewport?.firstElementChild.children[index];
    if (!slide) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    viewport.scrollTo({ left: slide.offsetLeft, behavior: reducedMotion ? "instant" : "smooth" });
  }

  function updateActive(event) {
    const { scrollLeft, firstElementChild: track } = event.currentTarget;
    const stride = track.children[1]?.offsetLeft;
    if (stride) setActiveIndex(Math.min(lastIndex, Math.max(0, Math.round(scrollLeft / stride))));
  }

  function handleKeyboard(event) {
    if (event.target !== event.currentTarget) return;

    let index;
    switch (event.key) {
      case "ArrowLeft":
        index = Math.max(0, activeIndex - 1);
        break;
      case "ArrowRight":
        index = Math.min(lastIndex, activeIndex + 1);
        break;
      case "Home":
        index = 0;
        break;
      case "End":
        index = lastIndex;
        break;
      default:
        return;
    }

    event.preventDefault();
    goTo(index);
  }

  return (
    <section id="projets" className="home-solutions" aria-labelledby="home-solutions-title">
      <div className="sb-shell">
        <div className="home-solutions_header">
          <div>
            <p className="home-solutions_label">Portafolio de soluciones</p>
            <h2 id="home-solutions-title">¿Qué podemos desarrollar?</h2>
          </div>
          <p>Explora ejemplos de software para vender, organizar el trabajo y conectar los sistemas de tu empresa.</p>
        </div>

        <div
          id="soluciones-carrusel"
          className="home-solutions_viewport"
          role="region"
          aria-label="Carrusel de soluciones"
          tabIndex={0}
          ref={viewportRef}
          onScroll={updateActive}
          onKeyDown={handleKeyboard}
        >
          <ul className="home-solutions_track" role="list">
            {solutions.map(({ slug, category, title, summary }, index) => (
              <li className="home-solutions_slide" data-current={index === activeIndex} key={slug}>
                <a className="home-solutions_card" href={`/projets/${slug}`}>
                  <div className="home-solutions_copy">
                    <p className="home-solutions_category">{category}</p>
                    <h3>{title}</h3>
                    <p className="home-solutions_summary">{summary}</p>
                    <span className="home-solutions_card-link" aria-hidden="true">
                      Ver solución <span>↗</span>
                    </span>
                  </div>
                  <div
                    className="home-solutions_art"
                    onPointerMove={moveArtwork}
                    onPointerLeave={resetArtwork}
                    onPointerCancel={resetArtwork}
                    aria-hidden="true"
                  >
                    <img
                      alt=""
                      width="448"
                      height="448"
                      src={`/assets/servicios/${artBySolution[slug]}.webp`}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                    />
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="home-solutions_nav">
          <div className="home-solutions_steps" role="group" aria-label="Elegir una solución">
            {solutions.map(({ slug, title }, index) => (
              <button
                type="button"
                key={slug}
                aria-label={title}
                aria-current={index === activeIndex ? "step" : undefined}
                aria-controls="soluciones-carrusel"
                onClick={() => goTo(index)}
              />
            ))}
          </div>
          <div className="home-solutions_controls" role="group" aria-label="Navegación del carrusel">
            <button
              type="button"
              aria-label="Solución anterior"
              aria-controls="soluciones-carrusel"
              disabled={activeIndex === 0}
              onClick={() => goTo(activeIndex - 1)}
            >
              <span aria-hidden="true">←</span>
            </button>
            <p className="home-solutions_counter" aria-live="polite" aria-atomic="true">
              {activeIndex + 1} de {solutions.length}
            </p>
            <button
              type="button"
              aria-label="Solución siguiente"
              aria-controls="soluciones-carrusel"
              disabled={activeIndex === lastIndex}
              onClick={() => goTo(activeIndex + 1)}
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>

        <a className="sb-button home-solutions_link" href="/projets">
          Explorar las soluciones <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}
