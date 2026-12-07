import "./SolutionArtworkWorkflows.scss";

export function CommerceArtwork({ active }) {
  return (
    <div className="sb-workflow sb-workflow-commerce" data-active={active}>
      <div className="sb-workflow-storefront">
        <div className="sb-workflow-storefront-header"><span>Tienda en línea</span><i /></div>
        <div className="sb-workflow-storefront-awning" />
        <div className="sb-workflow-storefront-shelf">
          <i /><i /><i />
        </div>
      </div>
      <div className="sb-workflow-parcels">
        <span className="sb-workflow-parcel sb-workflow-parcel--back" />
        <span className="sb-workflow-parcel sb-workflow-parcel--top" />
        <span className="sb-workflow-parcel sb-workflow-parcel--front" />
        <span className="sb-workflow-packing">Listo para enviar</span>
      </div>
    </div>
  );
}

export function FieldArtwork({ active }) {
  return (
    <div className="sb-workflow sb-workflow-field" data-active={active}>
      <div className="sb-workflow-field-map">
        <div className="sb-workflow-field-route"><i /><i /><i /></div>
        <span className="sb-workflow-field-marker sb-workflow-field-marker--origin" />
        <span className="sb-workflow-field-marker sb-workflow-field-marker--destination" />
      </div>
      <div className="sb-workflow-field-phone">
        <div className="sb-workflow-field-speaker" />
        <strong>Visita técnica</strong>
        <div className="sb-workflow-field-checklist">
          <span>Ubicación</span>
          <span>Evidencia</span>
        </div>
        <span className="sb-workflow-field-offline">Guardado sin conexión</span>
      </div>
    </div>
  );
}

const lanes = [
  { title: "Recibido", task: "Solicitud nueva" },
  { title: "En curso", task: "Asignar responsable" },
  { title: "Listo", task: "Entrega validada" },
];

export function OperationsArtwork({ active }) {
  return (
    <div className="sb-workflow sb-workflow-operations" data-active={active}>
      <div className="sb-workflow-operations-board">
        {lanes.map(({ title, task }) => (
          <div className="sb-workflow-operations-lane" key={title}>
            <strong>{title}</strong>
            <div className="sb-workflow-operations-item">{task}</div>
          </div>
        ))}
        <div className="sb-workflow-operations-moving">Revisar solicitud</div>
      </div>
    </div>
  );
}

const workflowNodes = [
  { id: "order", label: "Pedido" },
  { id: "stock", label: "Inventario" },
  { id: "delivery", label: "Despacho" },
  { id: "invoice", label: "Factura" },
];

export function AutomationArtwork({ active }) {
  return (
    <div className="sb-workflow sb-workflow-automation" data-active={active}>
      <div className="sb-workflow-automation-rail"><i /></div>
      <div className="sb-workflow-automation-branch"><i /></div>
      {workflowNodes.map(({ id, label }) => (
        <div className={`sb-workflow-automation-node sb-workflow-automation-node--${id}`} key={id}>
          <i />
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}
