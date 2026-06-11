import "./SocialProof.css";

const metrics = [
  { value: "320+", label: "Familias asesoradas" },
  { value: "42", label: "Aliados bancarios y legales" },
  { value: "72h", label: "Para selección privada" },
];

export default function SocialProof() {
  return (
    <section className="container social-proof" aria-labelledby="confianza-title">
      <div className="proof-panel glass">
        <span className="section-kicker">Confianza verificable</span>
        <h2 id="confianza-title">Elegancia con respaldo legal y financiero.</h2>
        <p>
          Cada propiedad incluye revisión documental, análisis de plusvalía y
          acompañamiento de especialistas para proteger tu inversión de
          principio a fin.
        </p>
        <div className="metrics-grid">
          {metrics.map((m) => (
            <div className="metric" key={m.label}>
              <strong>{m.value}</strong>
              <span>{m.label}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="quote-card">
        <blockquote>
          "Nos mostraron solo propiedades que cumplían con nuestro estándar.
          La compra fue clara, discreta y sin sorpresas."
        </blockquote>
        <footer>
          <span>Familia Rivas, Cumbayá</span>
          <span>Operación cerrada en 28 días</span>
        </footer>
      </div>
    </section>
  );
}
