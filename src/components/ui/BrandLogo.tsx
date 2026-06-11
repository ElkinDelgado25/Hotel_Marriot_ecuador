import { HouseIcon, HouseIconMinimal } from "./Icons";
import "./BrandLogo.css";

type BrandLogoProps = {
  variant?: "default" | "footer";
};

export default function BrandLogo({ variant = "default" }: BrandLogoProps) {
  return (
    <a className="brand" href="#top" aria-label="Aurea Estates inicio">
      <span className="brand-mark" aria-hidden="true">
        {variant === "footer" ? <HouseIconMinimal /> : <HouseIcon />}
      </span>
      Aurea Estates
    </a>
  );
}
