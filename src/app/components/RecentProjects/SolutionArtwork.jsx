import "./SolutionArtwork.scss";

const bars = [33, 55, 46, 75, 65, 90, 78, 100];

function Lines({ widths = [87, 59, 70] }) {
  return (
    <span className="solution-artwork_lines">
      {widths.map((width, index) => <i key={index} style={{ width: `${width}%` }} />)}
    </span>
  );
}

function Bars() {
  return (
    <div className="solution-artwork_bars">
      {bars.map((height, index) => (
        <i key={height} style={{ "--bar-height": `${height}%`, "--bar-delay": `${index * 0.09}s` }} />
      ))}
    </div>
  );
}

function Entries({ labels }) {
  return labels.map((label) => (
    <div className="solution-artwork_entry" key={label}>
      <i />
      <span>{label}</span>
      <em />
    </div>
  ));
}

function Commerce() {
  return (
    <div className="solution-artwork_commerce">
      <div className="solution-artwork_banner">
        <div><Lines widths={[87, 66]} /><i className="solution-artwork_action" /></div>
        <span className="solution-artwork_product" />
      </div>
      <div className="solution-artwork_products">
        {["folio", "cube", "case"].map((item) => <div key={item}><i /><Lines widths={[70, 53]} /></div>)}
      </div>
    </div>
  );
}

function Fieldwork() {
  return (
    <>
      <div className="solution-artwork_map"><i /><i /><i /></div>
      <Entries labels={["Visita técnica", "Registro en campo"]} />
    </>
  );
}

function Operations() {
  return (
    <div className="solution-artwork_board">
      {["Solicitudes", "En revisión", "Entregas"].map((label) => (
        <div key={label}><strong>{label}</strong><span><Lines widths={[80, 54]} /></span><span><Lines widths={[67]} /></span></div>
      ))}
    </div>
  );
}

function Integrations() {
  return (
    <div className="solution-artwork_flow">
      <div className="solution-artwork_bus"><i /></div>
      {["Pedido", "Inventario", "Despacho"].map((label) => (
        <div className="solution-artwork_node" key={label}><i /><span>{label}</span></div>
      ))}
    </div>
  );
}

function Assistant() {
  return (
    <div className="solution-artwork_chat">
      <div className="solution-artwork_query"><Lines widths={[85]} /></div>
      <div className="solution-artwork_answer"><i /><Lines widths={[93, 65, 81]} /></div>
      <span className="solution-artwork_citation">Cita del documento</span>
    </div>
  );
}

function Infrastructure() {
  return (
    <div className="solution-artwork_rack">
      {["Aplicación", "Base de datos", "Respaldo"].map((label, index) => (
        <div key={label} style={{ "--rack-delay": `${index * 0.35}s` }}>
          <i /><span>{label}</span><b /><em />
        </div>
      ))}
    </div>
  );
}

function Analytics() {
  return (
    <div className="solution-artwork_report">
      <Bars />
      <div className="solution-artwork_report-legend"><span>Pedidos</span><span>Existencias</span></div>
    </div>
  );
}

function Modernization() {
  return (
    <div className="solution-artwork_upgrade">
      <Entries labels={["Pruebas", "Datos", "Publicación"]} />
      <div className="solution-artwork_meter"><i /></div>
    </div>
  );
}

const scenes = {
  web: { title: "Tienda", detail: "Inventario", status: "Pedidos al día", Scene: Commerce },
  movil: { title: "En campo", detail: "Ruta de trabajo", status: "Sincronización", Scene: Fieldwork },
  software: { title: "Gestión operativa", detail: "Flujo de trabajo", status: "Equipo conectado", Scene: Operations },
  integraciones: { title: "Automatización", detail: "Datos conectados", status: "Pedido sincronizado", Scene: Integrations },
  ia: { title: "Asistente interno", detail: "Documentos", status: "Respuesta con fuente", Scene: Assistant },
  infraestructura: { title: "Infraestructura", detail: "Estado de servicios", status: "Monitoreo activo", Scene: Infrastructure },
  datos: { title: "Tablero", detail: "Fuentes conectadas", status: "Reporte actualizado", Scene: Analytics },
  mantenimiento: { title: "Actualización", detail: "Nueva versión", status: "Validación completa", Scene: Modernization },
};

function moveScene(event) {
  if (event.pointerType !== "mouse") return;
  const artwork = event.currentTarget;
  const bounds = artwork.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - 0.5;
  const y = (event.clientY - bounds.top) / bounds.height - 0.5;
  artwork.style.setProperty("--art-shift-x", `${x * 15}px`);
  artwork.style.setProperty("--art-shift-y", `${y * 15}px`);
}

function resetScene(event) {
  event.currentTarget.style.removeProperty("--art-shift-x");
  event.currentTarget.style.removeProperty("--art-shift-y");
}

export default function SolutionArtwork({ kind, active }) {
  const { title, detail, status, Scene } = scenes[kind];

  return (
    <div
      aria-hidden="true"
      className="solution-artwork"
      data-kind={kind}
      data-active={active}
      onPointerMove={moveScene}
      onPointerLeave={resetScene}
      onPointerCancel={resetScene}
    >
      <div className="solution-artwork_stage">
        <div className="solution-artwork_depth" />
        <div className="solution-artwork_window">
          <div className="solution-artwork_title"><i /><span>{title}</span><b /></div>
          <div className="solution-artwork_content"><Scene /></div>
        </div>
        <div className="solution-artwork_detail">
          <strong>{detail}</strong>
          {kind === "datos" ? <Lines widths={[82, 56]} /> : <Bars />}
        </div>
        <div className="solution-artwork_status"><i /><span>{status}</span></div>
        <div className="solution-artwork_cursor" />
      </div>
    </div>
  );
}
