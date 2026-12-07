"use client";

import Image from "next/image";
import { useState } from "react";
import "./ClientLogos.scss";

const logos = [
  { name: "Biozonos", src: "/assets/clientes/biozonos.png", width: 424, height: 190 },
  { name: "Los Rones", src: "/assets/clientes/los-rones.png", width: 3375, height: 3375 },
  { name: "STL-Gratis", src: "/assets/clientes/stl-gratis.png", width: 1672, height: 650 },
  { name: "Momcafé", src: "/assets/referencias/momcafe.png", width: 200, height: 193 },
  { name: "Peslac", src: "/assets/referencias/peslac.png", width: 192, height: 196 },
  { name: "Esencias del Jardín", src: "/assets/referencias/esencias-del-jardin.png", width: 325, height: 315, treatment: "silhouette" },
  { name: "Ovinos El Cayado", src: "/assets/referencias/el-cayado.png", width: 225, height: 195 },
  { name: "Cervecería Ciudad Perdida", src: "/assets/referencias/ciudad-perdida.png", width: 188, height: 167 },
  { name: "Impacta Comercializadora", src: "/assets/referencias/impacta.png", width: 269, height: 360, treatment: "silhouette" },
];

export default function ClientLogos() {
  const [paused, setPaused] = useState(false);

  return (
    <section id="clientes" className="sb-clients" aria-labelledby="clientes-titulo">
      <div className="sb-clients-inner">
        <div className="sb-clients-heading">
          <h2 id="clientes-titulo">Marcas</h2>
          <button
            type="button"
            className="sb-clients-control"
            aria-controls="clientes-cinta"
            aria-label={paused ? "Reanudar cinta de marcas" : "Pausar cinta de marcas"}
            onClick={() => setPaused((previous) => !previous)}
          >
            {paused ? "Reanudar" : "Pausar"}
          </button>
        </div>
        <div className="sb-clients-viewport" id="clientes-cinta">
          <div className="sb-clients-track" data-paused={paused}>
            {[false, true].map((duplicate) => (
              <ul
                key={duplicate ? "duplicate" : "brands"}
                className="sb-clients-sequence"
                role="list"
                aria-hidden={duplicate || undefined}
              >
                {logos.map(({ name, src, width, height, treatment }) => (
                  <li key={name}>
                    <Image
                      src={src}
                      alt={duplicate ? "" : name}
                      width={width}
                      height={height}
                      sizes="(max-width: 480px) 102px, 140px"
                      loading="eager"
                      data-treatment={treatment}
                    />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
