import type { Property } from "../../data/properties";

type PropertyCardProps = {
  property: Property;
};

export default function PropertyCard({ property }: PropertyCardProps) {
  return (
    <article className="property-card glass">
      <div className="property-media">
        <img src={property.image} alt={property.imageAlt} />
        <span className="property-badge">{property.badge}</span>
      </div>
      <div className="property-content">
        <div className="property-top">
          <div>
            <h3>{property.title}</h3>
            <div className="property-location">{property.location}</div>
          </div>
          <div className="property-price">{property.price}</div>
        </div>
        <ul className="specs" aria-label="Caracteristicas">
          {property.specs.map((spec) => (
            <li key={spec}>{spec}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
