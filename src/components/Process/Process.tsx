import { processSteps } from "../../data/processSteps";
import "./Process.css";

export default function Process() {
  return (
    <section className="container" aria-labelledby="proceso-title">
      <div className="section-header">
        <div>
          <span className="section-kicker">Método Aurea</span>
          <h2 id="proceso-title">Compra con calma, datos y discreción.</h2>
        </div>
        <div className="section-actions">
          <a className="btn btn-outline" href="#contacto">
            Hablar con un asesor
          </a>
        </div>
      </div>
      <div className="process-grid">
        {processSteps.map((step) => (
          <article className="process-card glass" key={step.number}>
            <span className="process-number">{step.number}</span>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
