import { PlayIcon } from "../ui/Icons";
import { tourFeatures } from "../../data/tourFeatures";
import "./Tour.css";

export default function Tour() {
  return (
    <section className="container" id="tour" aria-labelledby="tour-title">
      <div className="tour-wrap glass">
        <div className="tour-preview" aria-label="Vista previa del tour virtual">
          <img
            src="https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=1300&q=82"
            alt="Vista de sala premium para tour virtual de propiedad"
          />
          <div className="tour-overlay" aria-hidden="true" />
          <span className="tour-badge">Tour virtual 360</span>
          <a
            className="play-button"
            href="#contacto"
            aria-label="Solicitar reproducción del tour virtual privado"
          >
            <PlayIcon aria-hidden />
          </a>
          <div className="tour-caption">
            <div>
              <strong>Camina la propiedad antes de visitarla.</strong>
              <span>Recorridos guiados, mediciones y puntos de interés.</span>
            </div>
            <span>Vista previa 02:18</span>
          </div>
        </div>

        <div className="tour-content">
          <span className="section-kicker">Experiencia inmersiva</span>
          <h2 id="tour-title">Decide con claridad desde cualquier lugar.</h2>
          <p>
            Nuestro equipo prepara recorridos virtuales con narrativa, contexto
            de barrio y detalles técnicos para filtrar opciones sin perder
            tiempo.
          </p>
          <div className="tour-features">
            {tourFeatures.map((feature) => (
              <div className="feature-row" key={feature.id}>
                <span className="icon" aria-hidden="true">
                  {feature.icon}
                </span>
                <div>
                  <strong>{feature.title}</strong>
                  <span>{feature.description}</span>
                </div>
              </div>
            ))}
          </div>
          <a className="btn btn-primary" href="#contacto">
            Solicitar tour privado
          </a>
        </div>
      </div>
    </section>
  );
}
