import { whatsappUrl } from "@/app/site-metadata";
import "./Contact.scss";

export default function Contact() {
  return (
    <section className="sb-contact" id="contact" aria-labelledby="contact-title">
      <div className="sb-shell sb-contact_content">
        <h2 id="contact-title">Hablemos de tu <em>proyecto.</em></h2>
        <p>Cuéntanos qué necesitas construir o mejorar. Atendemos empresas de Duitama, Sogamoso, Tunja y otros municipios de Boyacá.</p>
        <a className="sb-button sb-button--primary" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
          Escríbenos por WhatsApp <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}
