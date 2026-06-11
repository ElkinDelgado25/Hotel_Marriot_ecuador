import BrandLogo from "../ui/BrandLogo";
import "./Header.css";

const navLinks = [
  { href: "#propiedades", label: "Propiedades" },
  { href: "#tour", label: "Tour virtual" },
  { href: "#agentes", label: "Agentes" },
  { href: "#contacto", label: "Contacto" },
];

export default function Header() {
  return (
    <header className="site-header container" aria-label="Navegación principal">
      <nav className="nav">
        <BrandLogo />
        <div className="nav-links" aria-label="Secciones">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>
        <a className="btn btn-primary" href="#contacto">
          Agendar visita
        </a>
      </nav>
    </header>
  );
}
