"use client";

import { useRef, useState } from "react";
import { services } from "@/app/offres/services";
import "./Contact.scss";

export default function Contact() {
  const [summary, setSummary] = useState("");
  const [copyStatus, setCopyStatus] = useState("");
  const summaryField = useRef(null);

  function prepareProject(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const selectedServices = fields.getAll("services");
    const company = fields.get("company").trim();
    const description = fields.get("description").trim();
    if (!description) {
      const field = event.currentTarget.elements.description;
      field.setCustomValidity("Describe brevemente qué necesitas.");
      field.reportValidity();
      return;
    }

    const lines = ["Proyecto para Software Boyacá"];
    if (company) lines.push(`Empresa: ${company}`);
    lines.push(`Servicios: ${selectedServices.join(", ") || "Por definir"}`, "", description);
    setSummary(lines.join("\n"));
    setCopyStatus("");
  }

  function handleEdit(event) {
    if (event.target.name === "description") event.target.setCustomValidity("");
    if (summary) setSummary("");
    if (copyStatus) setCopyStatus("");
  }

  async function copyProject() {
    try {
      await navigator.clipboard.writeText(summary);
      setCopyStatus("Resumen copiado.");
    } catch {
      summaryField.current?.focus();
      summaryField.current?.select();
      setCopyStatus("El resumen está seleccionado para copiarlo.");
    }
  }

  return (
    <section className="sb-contact" id="contact" aria-labelledby="contact-title">
      <div className="sb-shell sb-contact_layout">
        <div className="sb-contact_intro">
          <h2 id="contact-title">Hablemos de tu <em>proyecto.</em></h2>
          <p>Atendemos empresas de Duitama, Sogamoso, Tunja y otros municipios de Boyacá. Prepara un resumen de lo que quieres construir, automatizar o mejorar.</p>
          <ol>
            <li>Describe el proceso actual y dónde se atasca.</li>
            <li>Menciona las herramientas que ya usas y deben seguir conectadas.</li>
            <li>Indica qué necesita funcionar en la primera versión.</li>
          </ol>
        </div>
        <div className="sb-contact_card">
          <form method="post" onSubmit={prepareProject} onChange={handleEdit}>
            <fieldset>
              <legend>¿Qué necesitas?</legend>
              <div className="sb-contact_options">
                {services.map(({ id, title }) => (
                  <label key={id} className="sb-contact_option">
                    <input type="checkbox" name="services" value={title} />
                    <span>{title}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="sb-contact_field">
              Empresa <span>(opcional)</span>
              <input name="company" type="text" autoComplete="organization" maxLength={120} />
            </label>
            <label className="sb-contact_field">
              ¿Qué quieres resolver?
              <textarea
                name="description"
                maxLength={2500}
                placeholder="Ej. Queremos que los pedidos de la tienda actualicen el inventario automáticamente."
                rows={4}
                required
              />
            </label>
            <button className="sb-button sb-button--primary" type="submit">
              Preparar resumen <span aria-hidden="true">↗</span>
            </button>
            <p className="sb-contact_help">El resumen se genera en tu navegador para que puedas copiarlo. Los datos de este formulario no se envían.</p>
          </form>

          {summary && (
            <div className="sb-contact_summary">
              <label className="sb-contact_field">
                Resumen del proyecto
                <textarea ref={summaryField} value={summary} readOnly rows={7} />
              </label>
              <button className="sb-button" type="button" onClick={copyProject}>Copiar resumen</button>
              <p className="sb-contact_help" role="status" aria-live="polite">
                {copyStatus || "Tu resumen está listo."}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
