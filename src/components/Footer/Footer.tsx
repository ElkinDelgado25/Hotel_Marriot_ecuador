import BrandLogo from "../ui/BrandLogo";
import "./Footer.css";

const footerLinks = [
  { href: "#propiedades", label: "Propiedades" },
  { href: "#tour", label: "Tour virtual" },
  { href: "#contacto", label: "Contacto" },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner container">
        <BrandLogo variant="footer" />
        <span>Bienes raíces premium con asesoría confidencial.</span>
        <div className="footer-links">
          {footerLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
