"use client";

import { useEffect, useRef, useState } from "react";
import { solutions } from "@/app/projets/solutions";
import SolutionArtwork from "./SolutionArtwork";
import "./RecentProjects.scss";

const presentation = {
  "comercio-e-inventario": { art: "web", label: "Tienda" },
  "operacion-en-campo": { art: "movil", label: "Trabajo en campo" },
  "gestion-operativa": { art: "software", label: "Gestión operativa" },
  "pedidos-automatizados": { art: "integraciones", label: "Pedidos" },
  "asistente-documental": { art: "ia", label: "Asistente IA" },
  "migracion-a-la-nube": { art: "infraestructura", label: "Nube" },
  "tablero-de-gestion": { art: "datos", label: "Analítica" },
  "modernizacion-de-software": { art: "mantenimiento", label: "Modernización" },
};

const desktopMotion = "(min-width: 960px) and (min-height: 665px) and (prefers-reduced-motion: no-preference)";
const lastIndex = solutions.length - 1;

function slideIndex(offset, track) {
  const stride = slideOffset(track.children[1]) || 1;
  return Math.min(lastIndex, Math.max(0, Math.round(offset / stride)));
}

function slideOffset(slide) {
  return slide ? slide.offsetLeft - slide.parentElement.firstElementChild.offsetLeft : 0;
}

export default function RecentProjects() {
  const viewportRef = useRef(null);
  const journeyRef = useRef(null);
  const motion = useRef(null);
  const currentIndex = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const viewport = viewportRef.current;
    const journey = journeyRef.current;
    if (!viewport || !journey) return;

    if (!journey || !viewport) return;
    const stage = journey.firstElementChild;
    const track = viewport.firstElementChild;
    const media = window.matchMedia(desktopMotion);
    let frame = 0;

    function renderPosition() {
      frame = 0;
      if (!motion.current) return;

      const { inset, distance, maxOffset } = motion.current;
      const progress = Math.max(0, Math.min(1, (inset - journey.getBoundingClientRect().top) / distance));
      const offset = progress * maxOffset;
      track.style.setProperty("--journey-x", `${-offset}px`);
      const index = slideIndex(offset, track);
      if (index !== currentIndex.current) {
        currentIndex.current = index;
        setActiveIndex(index);
      }
    }

    function schedulePosition() {
      if (motion.current && !frame) frame = window.requestAnimationFrame(renderPosition);
    }

    function measure() {
      const maxOffset = slideOffset(track.lastElementChild);
      if (!media.matches || maxOffset < 1) {
        if (!motion.current) return;
        motion.current = null;
        delete journey.dataset.scrollDriven;
        track.style.removeProperty("--journey-x");
        viewport.scrollLeft = slideOffset(track.children[currentIndex.current]);
        return;
      }

      if (!motion.current) viewport.scrollLeft = 0;
      journey.dataset.scrollDriven = "true";
      const stageHeight = stage.offsetHeight;
      const inset = Math.max(28, Math.round((window.innerHeight - stageHeight) / 2));
      const distance = Math.round(maxOffset * 0.84);
      journey.style.setProperty("--journey-stage-height", `${stageHeight}px`);
      journey.style.setProperty("--journey-sticky-top", `${inset}px`);
      journey.style.setProperty("--journey-distance", `${distance}px`);
      motion.current = { inset, distance, maxOffset };
      schedulePosition();
    }

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(stage);
    resizeObserver.observe(viewport);
    media.addEventListener("change", measure);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", schedulePosition, { passive: true });
    measure();

    return () => {
      window.cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      media.removeEventListener("change", measure);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", schedulePosition);
      delete journey.dataset.scrollDriven;
      track.style.removeProperty("--journey-x");
      motion.current = null;
    };
  }, []);

  function goTo(index, instant = false) {
    const viewport = viewportRef.current;
    const slide = viewport?.firstElementChild.children[index];
    if (!slide) return;

    const behavior = instant || window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
    if (motion.current) {
      const { inset, distance, maxOffset } = motion.current;
      const start = window.scrollY + journeyRef.current.getBoundingClientRect().top - inset;
      const top = start + distance * Math.min(1, slideOffset(slide) / maxOffset);
      window.scrollTo({ top, behavior });
    } else {
      viewport.scrollTo({ left: slideOffset(slide), behavior });
    }
  }

  function updateActive(event) {
    if (motion.current) return;
    const { scrollLeft, firstElementChild: track } = event.currentTarget;
    const index = slideIndex(scrollLeft, track);
    if (index !== currentIndex.current) {
      currentIndex.current = index;
      setActiveIndex(index);
    }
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
      </div>

      <div className="home-solutions_journey" ref={journeyRef}>
        <div className="home-solutions_stage">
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
                  <a
                    className="home-solutions_card"
                    href={`/projets/${slug}`}
                    onFocus={(event) => {
                      if (motion.current && index !== currentIndex.current && event.currentTarget.matches(":focus-visible")) {
                        goTo(index, true);
                      }
                    }}
                  >
                    <div className="home-solutions_copy">
                      <p className="home-solutions_category">{category}</p>
                      <h3>{title}</h3>
                      <p className="home-solutions_summary">{summary}</p>
                      <span className="home-solutions_card-link" aria-hidden="true">
                        Ver solución <span>↗</span>
                      </span>
                    </div>
                    <div className="home-solutions_art">
                      <SolutionArtwork kind={presentation[slug].art} active={index === activeIndex} />
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="sb-shell home-solutions_nav">
            <div className="home-solutions_steps" role="group" aria-label="Elegir una solución">
              {solutions.map(({ slug, title }, index) => (
                <button
                  type="button"
                  key={slug}
                  aria-label={title}
                  aria-current={index === activeIndex ? "step" : undefined}
                  data-progressed={index < activeIndex}
                  aria-controls="soluciones-carrusel"
                  onClick={() => goTo(index)}
                >
                  <span aria-hidden="true">{presentation[slug].label}</span>
                </button>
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
        </div>
      </div>

      <div className="sb-shell">
        <a className="sb-button home-solutions_link" href="/projets">
          Explorar las soluciones <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}
