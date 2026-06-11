import { properties } from "../../data/properties";
import PropertyCard from "./PropertyCard";
import "./Properties.css";

export default function Properties() {
  return (
    <section
      className="container"
      id="propiedades"
      aria-labelledby="propiedades-title"
    >
      <div className="section-header">
        <div>
          <span className="section-kicker">Selección premium</span>
          <h2 id="propiedades-title">Propiedades destacadas</h2>
        </div>
        <p>
          Residencias seleccionadas por ubicación, arquitectura, seguridad y
          potencial de valorización.
        </p>
      </div>

      <div className="listings-grid">
        {properties.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
    </section>
  );
}
