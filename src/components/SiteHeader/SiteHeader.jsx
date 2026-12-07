"use client";

import { useRef, useState } from "react";
import "./SiteHeader.scss";

const navigation = [
  { id: "offers", href: "/offres", label: "Servicios" },
  { id: "projects", href: "/projets", label: "Soluciones" },
  { id: "method", href: "/#metodo", label: "Cómo trabajamos" },
];

export default function SiteHeader({ active = "home" }) {
  const [expanded, setExpanded] = useState(false);
  const menuButton = useRef(null);

  function handleEscape(event) {
    if (event.key !== "Escape" || !expanded) return;
    setExpanded(false);
    menuButton.current?.focus();
  }

  return (
    <header className="sb-header" id="inicio" onKeyDown={handleEscape}>
      <div className="sb-header_inner">
        <a className="sb-brand" href="/" aria-current={active === "home" ? "page" : undefined}>
          <span className="sb-brand_mark" aria-hidden="true"><span /></span>
          <span>Software <strong>Boyacá</strong></span>
        </a>
        <button
          ref={menuButton}
          type="button"
          className="sb-header_toggle"
          aria-controls="sb-menu"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "Cerrar" : "Menú"}
          <span aria-hidden="true">{expanded ? "×" : "☰"}</span>
        </button>
        <nav className="sb-header_nav" id="sb-menu" aria-label="Navegación principal" data-open={expanded}>
          {navigation.map(({ id, href, label }) => (
            <a
              key={id}
              href={href}
              aria-current={active === id ? "page" : undefined}
              onClick={() => setExpanded(false)}
            >
              {label}
            </a>
          ))}
          <a className="sb-header_contact" href="/#contact" onClick={() => setExpanded(false)}>
            Hablemos <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
