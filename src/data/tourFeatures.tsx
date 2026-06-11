import type { ReactNode } from "react";
import {
  CompareIcon,
  MapPinIcon,
  CheckCircleIcon,
} from "../components/ui/Icons";

export type TourFeature = {
  id: string;
  icon: ReactNode;
  title: string;
  description: string;
};

export const tourFeatures: TourFeature[] = [
  {
    id: "comparativa",
    icon: <CompareIcon />,
    title: "Comparativa lado a lado",
    description:
      "Analiza distribución, iluminación y acabados entre propiedades favoritas.",
  },
  {
    id: "contexto",
    icon: <MapPinIcon />,
    title: "Contexto de zona",
    description:
      "Incluye seguridad, accesos, colegios cercanos y proyección de plusvalía.",
  },
  {
    id: "precalificacion",
    icon: <CheckCircleIcon />,
    title: "Precalificación confidencial",
    description:
      "Agenda visitas solo cuando la documentación y condiciones estén claras.",
  },
];
