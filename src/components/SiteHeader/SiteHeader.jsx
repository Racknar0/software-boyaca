"use client";

import { useRef, useState } from "react";
import { whatsappUrl } from "@/app/site-metadata";
import SiteBrand from "../SiteBrand/SiteBrand";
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
        <SiteBrand current={active === "home"} />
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
          <a className="sb-header_contact" href={whatsappUrl} target="_blank" rel="noopener noreferrer" onClick={() => setExpanded(false)}>
            Hablemos <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
