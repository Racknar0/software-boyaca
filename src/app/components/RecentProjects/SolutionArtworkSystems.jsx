import "./SolutionArtworkSystems.scss";

export function AssistantArtwork({ active }) {
  return (
    <div className="sb-system-scene sb-system-docs" data-active={active} aria-hidden="true">
      <div className="sb-system-docs_stage">
        <div className="sb-system-docs_sheets" />
        <div className="sb-system-docs_paper">
          <div className="sb-system-docs_title">
            <i />
            <strong>Manual operativo</strong>
          </div>
          <div className="sb-system-docs_lines"><i /><i /><i /></div>
          <div className="sb-system-docs_excerpt">
            <i />
            <span>Procedimiento de entrega</span>
          </div>
          <div className="sb-system-docs_lines"><i /><i /></div>
        </div>
        <div className="sb-system-docs_connection"><i /></div>
        <div className="sb-system-docs_answer">
          <strong>Respuesta con fuente</strong>
          <p>Consulta el procedimiento de entrega en el manual.</p>
          <span><i /> Manual operativo</span>
        </div>
      </div>
    </div>
  );
}

const rackUnits = ["Entrada", "Aplicación", "Datos", "Respaldo"];

function Rack({ label }) {
  return (
    <div className="sb-system-infra_rack">
      <div className="sb-system-infra_name">{label}</div>
      {rackUnits.map((unit, index) => (
        <div className="sb-system-infra_unit" key={unit} style={{ "--unit-index": index }}>
          <i />
          <span>{unit}</span>
          <b />
        </div>
      ))}
      <div className="sb-system-infra_vent" />
    </div>
  );
}

export function InfrastructureArtwork({ active }) {
  return (
    <div className="sb-system-scene sb-system-infra" data-active={active} aria-hidden="true">
      <div className="sb-system-infra_stage">
        <div className="sb-system-infra_floor" />
        <div className="sb-system-infra_cable"><i /></div>
        <Rack label="Servidor de aplicaciones" />
        <Rack label="Servidor de datos" />
      </div>
    </div>
  );
}

const graphPoints = [
  { x: "4%", y: "76%" },
  { x: "22%", y: "62%" },
  { x: "37%", y: "68%" },
  { x: "52%", y: "38%" },
  { x: "65%", y: "47%" },
  { x: "81%", y: "23%" },
  { x: "96%", y: "14%" },
];

export function AnalyticsArtwork({ active }) {
  return (
    <div className="sb-system-scene sb-system-analytics" data-active={active} aria-hidden="true">
      <div className="sb-system-analytics_stage">
        <div className="sb-system-analytics_key">
          <span><i /> Ventas</span>
          <span><i /> Existencias</span>
        </div>
        <div className="sb-system-analytics_plot">
          <div className="sb-system-analytics_trace">
            <i className="sb-system-analytics_area" />
            <i className="sb-system-analytics_stroke" />
            {graphPoints.map(({ x, y }, index) => (
              <i className="sb-system-analytics_point" key={x} style={{ "--x": x, "--y": y, "--point-index": index }} />
            ))}
          </div>
          <div className="sb-system-analytics_histogram"><i /><i /><i /><i /><i /><i /><i /></div>
        </div>
        <div className="sb-system-analytics_axis"><span>Ene</span><span>Feb</span><span>Mar</span><span>Abr</span></div>
      </div>
    </div>
  );
}

const releaseSteps = ["Cambios", "Pruebas", "Publicación"];

export function MaintenanceArtwork({ active }) {
  return (
    <div className="sb-system-scene sb-system-maintenance" data-active={active} aria-hidden="true">
      <div className="sb-system-maintenance_stage">
        <div className="sb-system-maintenance_editor">
          <header><i /><strong>Actualización de software</strong></header>
          <div className="sb-system-maintenance_diff">
            <div>
              <span>Versión actual</span>
              <i /><i />
              <em>− <i /></em>
              <i />
            </div>
            <div>
              <span>Nueva versión</span>
              <i /><i />
              <em>+ <i /></em>
              <i />
            </div>
          </div>
        </div>
        <ol className="sb-system-maintenance_release">
          {releaseSteps.map((step, index) => (
            <li key={step} style={{ "--release-index": index }}><i />{step}</li>
          ))}
        </ol>
      </div>
    </div>
  );
}
