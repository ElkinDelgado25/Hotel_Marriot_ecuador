import { ArrowRightIcon } from "../ui/Icons";
import "./Hero.css";

const trustPills = [
  {
    title: "15 años",
    description: "Gestionando patrimonios inmobiliarios de alto valor.",
  },
  {
    title: "USD 220M",
    description: "En operaciones privadas acompañadas por nuestro equipo.",
  },
  {
    title: "4.9/5",
    description: "Calificación promedio de clientes compradores y propietarios.",
  },
];

export default function Hero() {
  return (
    <section className="hero container" id="top">
      <div>
        <span className="eyebrow">Bienes raíces premium en Ecuador</span>
        <h1>Propiedades que se sienten como legado.</h1>
        <p className="hero-copy">
          Curamos residencias excepcionales para compradores exigentes, con
          verificación legal, asesoría financiera y recorridos privados que
          hacen cada decisión más segura.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#propiedades">
            Ver propiedades
            <ArrowRightIcon aria-hidden />
          </a>
          <a className="btn btn-outline" href="#tour">
            Explorar tour 360
          </a>
        </div>

        <div className="trust-row" aria-label="Indicadores de confianza">
          {trustPills.map((pill) => (
            <div className="trust-pill" key={pill.title}>
              <strong>{pill.title}</strong>
              <span>{pill.description}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="hero-showcase" aria-label="Propiedad principal destacada">
        <article className="hero-card glass">
          <img
            src="https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1100&q=82"
            alt="Sala amplia de residencia premium con ventanales y vista urbana"
          />
          <div className="hero-card-content">
            <span className="price-tag">Desde USD 620.000</span>
            <h2>Penthouse Brisa del Parque</h2>
            <p>
              Quito, vista panorámica, terraza privada y acabados italianos.
            </p>
          </div>
        </article>

        <aside className="floating-proof" aria-label="Resultado de gestión">
          <strong>96%</strong>
          <span>
            de nuestras propiedades premium pasan por debida diligencia antes
            de publicarse.
          </span>
        </aside>

        <aside className="floating-search" aria-label="Búsqueda guiada">
          <strong>Búsqueda privada</strong>
          <span>
            Seleccionamos opciones según estilo de vida, retorno esperado y
            zona.
          </span>
          <div className="mini-fields" aria-hidden="true">
            <span className="mini-field">Quito</span>
            <span className="mini-field">Vista</span>
            <span className="mini-field">3 suites</span>
            <span className="mini-field">Lujo</span>
          </div>
        </aside>
      </div>
    </section>
  );
}
