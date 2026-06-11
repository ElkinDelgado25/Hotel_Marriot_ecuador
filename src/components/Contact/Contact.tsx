import { MailIcon, ShieldCheckIcon } from "../ui/Icons";
import ContactForm from "./ContactForm";
import "./Contact.css";

export default function Contact() {
  return (
    <section
      className="container"
      id="contacto"
      aria-labelledby="contacto-title"
    >
      <div className="contact-shell">
        <div className="contact-info">
          <div>
            <span className="section-kicker">Contacto privado</span>
            <h2 id="contacto-title">Recibe una selección a tu medida.</h2>
            <p>
              Comparte tus prioridades y un asesor senior preparará una
              selección con propiedades verificadas, valores reales de mercado
              y próximo paso recomendado.
            </p>
          </div>
          <div className="contact-points">
            <div className="contact-point">
              <span className="icon" aria-hidden="true">
                <MailIcon />
              </span>
              <span>Respuesta en menos de 24 horas hábiles.</span>
            </div>
            <div className="contact-point">
              <span className="icon" aria-hidden="true">
                <ShieldCheckIcon />
              </span>
              <span>Información tratada con absoluta confidencialidad.</span>
            </div>
          </div>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}
