import {
  AutomationArtwork,
  CommerceArtwork,
  FieldArtwork,
  OperationsArtwork,
} from "./SolutionArtworkWorkflows";
import {
  AnalyticsArtwork,
  AssistantArtwork,
  InfrastructureArtwork,
  MaintenanceArtwork,
} from "./SolutionArtworkSystems";
import "./SolutionArtwork.scss";

const scenes = {
  web: CommerceArtwork,
  movil: FieldArtwork,
  software: OperationsArtwork,
  integraciones: AutomationArtwork,
  ia: AssistantArtwork,
  infraestructura: InfrastructureArtwork,
  datos: AnalyticsArtwork,
  mantenimiento: MaintenanceArtwork,
};

function moveScene(event) {
  if (event.pointerType !== "mouse") return;

  const artwork = event.currentTarget;
  const bounds = artwork.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - 0.5;
  const y = (event.clientY - bounds.top) / bounds.height - 0.5;
  artwork.style.setProperty("--art-shift-x", `${x * 14}px`);
  artwork.style.setProperty("--art-shift-y", `${y * 14}px`);
}

function resetScene(event) {
  event.currentTarget.style.removeProperty("--art-shift-x");
  event.currentTarget.style.removeProperty("--art-shift-y");
}

export default function SolutionArtwork({ kind, active }) {
  const Scene = scenes[kind];
  if (!Scene) return null;

  return (
    <div
      className="solution-artwork"
      data-kind={kind}
      data-active={active}
      aria-hidden="true"
      onPointerMove={moveScene}
      onPointerLeave={resetScene}
      onPointerCancel={resetScene}
    >
      <div className="solution-artwork_stage">
        <Scene active={active} />
      </div>
    </div>
  );
}
