import { solutions } from "../../solutions";
import "./ProjectList.scss";

export default function ProjectList({ compact = false }) {
  return (
    <ul className={compact ? "solution-grid solution-grid--compact" : "solution-grid"} role="list">
      {solutions.map(({ slug, category, title, summary, flow }) => (
        <li key={slug}>
          <a href={`/projets/${slug}`} className="solution-card">
            <p className="solution-card_category">{category}</p>
            <h3>{title}</h3>
            <p className="solution-card_summary">{summary}</p>
            {!compact && (
              <ul className="solution-card_flow" aria-label="Flujo propuesto" role="list">
                {flow.map(([step]) => <li key={step}>{step}</li>)}
              </ul>
            )}
            <span className="solution-card_arrow" aria-hidden="true">↗</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
