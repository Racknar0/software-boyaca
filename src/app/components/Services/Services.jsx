"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { services } from "@/app/offres/services";
import "./Services.scss";

function serviceImage(id) {
  return `/assets/servicios/fotos/${id}.webp`;
}

function limitCenter(position, viewport, radius) {
  const margin = radius + 8;
  return Math.max(margin, Math.min(viewport - margin, position));
}

export default function Services() {
  const [preview, setPreview] = useState(null);
  const grid = useRef(null);
  const lens = useRef(null);
  const pointer = useRef({ active: false, frame: 0, lastFrame: 0 });

  const hidePreview = useCallback(() => {
    const motion = pointer.current;
    cancelAnimationFrame(motion.frame);
    motion.active = false;
    motion.frame = 0;
    motion.lastFrame = 0;

    if (lens.current) lens.current.dataset.visible = "false";
  }, []);

  useEffect(() => {
    function checkPointerAfterScroll() {
      if (!grid.current?.matches(":hover")) hidePreview();
    }

    window.addEventListener("scroll", checkPointerAfterScroll, { passive: true });
    window.addEventListener("resize", hidePreview);
    window.addEventListener("blur", hidePreview);

    return () => {
      window.removeEventListener("scroll", checkPointerAfterScroll);
      window.removeEventListener("resize", hidePreview);
      window.removeEventListener("blur", hidePreview);
      hidePreview();
    };
  }, [hidePreview]);

  function positionPreview(time) {
    const motion = pointer.current;
    const element = lens.current;
    motion.frame = 0;

    if (!motion.active) return;
    if (!element) {
      motion.frame = requestAnimationFrame(positionPreview);
      return;
    }

    const { clientWidth, clientHeight } = document.documentElement;
    const radius = element.offsetWidth / 2;
    const x = limitCenter(motion.targetX, clientWidth, radius);
    const y = limitCenter(motion.targetY, clientHeight, radius);
    const elapsed = motion.lastFrame ? Math.min(time - motion.lastFrame, 40) : 16;
    const ease = motion.instant || motion.fresh ? 1 : 1 - Math.exp(-elapsed / 90);
    motion.x += (x - motion.x) * ease;
    motion.y += (y - motion.y) * ease;
    motion.fresh = false;

    element.style.setProperty("--service-lens-x", `${motion.x}px`);
    element.style.setProperty("--service-lens-y", `${motion.y}px`);
    element.style.setProperty("--service-image-x", `${(motion.x - x) * 0.12}px`);
    element.style.setProperty("--service-image-y", `${(motion.y - y) * 0.12}px`);
    element.dataset.visible = "true";

    if (Math.hypot(motion.x - x, motion.y - y) > 0.4) {
      motion.lastFrame = time;
      motion.frame = requestAnimationFrame(positionPreview);
    } else {
      motion.lastFrame = 0;
    }
  }

  function showPreview(event) {
    if (event.pointerType === "touch" || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const motion = pointer.current;
    const id = event.currentTarget.dataset.service;

    if (!motion.active) {
      motion.fresh = true;
      motion.x = event.clientX;
      motion.y = event.clientY;
      motion.instant = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }

    if (motion.id !== id) {
      motion.id = id;
      setPreview(id);
    }

    motion.active = true;
    motion.targetX = event.clientX;
    motion.targetY = event.clientY;
    if (!motion.frame) motion.frame = requestAnimationFrame(positionPreview);
  }

  return (
    <section id="offres" className="sb-home-services" aria-labelledby="home-servicios-titulo">
      <div className="sb-shell">
        <div className="sb-home-services__header">
          <div>
            <p className="sb-home-services__label">Servicios</p>
            <h2 id="home-servicios-titulo">Desarrollo para cada parte de tu operación.</h2>
          </div>
          <p>Construye un producto nuevo, conecta las herramientas que ya usas o mejora el sistema que mueve tu negocio.</p>
        </div>
        <ul className="sb-home-services__grid" ref={grid} onPointerLeave={hidePreview} onPointerCancel={hidePreview}>
          {services.map(({ id, title, description }) => (
            <li key={id}>
              <a
                className="sb-home-services__card"
                href={`/offres#${id}`}
                aria-label={`Ver servicio: ${title}`}
                aria-describedby={`servicio-${id}-descripcion`}
                data-service={id}
                onPointerEnter={showPreview}
                onPointerMove={showPreview}
                onFocus={(event) => {
                  if (event.currentTarget.matches(":focus-visible")) hidePreview();
                }}
              >
                <div aria-hidden="true" className="sb-home-services__card-top">
                  <span className="sb-home-services__thumbnail">
                    <img src={serviceImage(id)} width="448" height="448" alt="" loading="lazy" decoding="async" />
                  </span>
                  <span className="sb-home-services__arrow">↗</span>
                </div>
                <h3>{title}</h3>
                <p id={`servicio-${id}-descripcion`}>{description}</p>
              </a>
            </li>
          ))}
        </ul>
        <a href="/offres" className="sb-home-services__all">Ver el catálogo de servicios <span aria-hidden="true">↗</span></a>
      </div>
      {preview && createPortal(
        <div className="sb-home-services__lens" aria-hidden="true" ref={lens}>
          <div className="sb-home-services__lens-frame">
            <img src={serviceImage(preview)} width="448" height="448" alt="" decoding="async" />
          </div>
        </div>,
        document.body,
      )}
    </section>
  );
}
