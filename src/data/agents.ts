export type Agent = {
  id: string;
  name: string;
  role: string;
  bio: string;
  photo: string;
  photoAlt: string;
  meta: string[];
};

export const agents: Agent[] = [
  {
    id: "ana-beltran",
    name: "Ana Beltrán",
    role: "Residencias urbanas",
    bio: "Negociadora certificada, enfocada en penthouses, departamentos de lujo y compradores ejecutivos.",
    photo:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=700&q=80",
    photoAlt: "Retrato de Ana Beltrán, asesora inmobiliaria senior",
    meta: ["12 años", "Quito", "ES / EN"],
  },
  {
    id: "mateo-salazar",
    name: "Mateo Salazar",
    role: "Casas familiares",
    bio: "Experto en urbanizaciones privadas, colegios cercanos y evaluación de seguridad por zona.",
    photo:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=700&q=80",
    photoAlt:
      "Retrato de Mateo Salazar, asesor de propiedades familiares",
    meta: ["9 años", "Guayas", "4.9/5"],
  },
  {
    id: "lucia-andrade",
    name: "Lucía Andrade",
    role: "Inversión y renta",
    bio: "Analiza retorno, ocupación esperada y salida futura para clientes que buscan activos sólidos.",
    photo:
      "https://images.unsplash.com/photo-1534751516642-a1af1ef26a56?auto=format&fit=crop&w=700&q=80",
    photoAlt:
      "Retrato de Lucía Andrade, asesora de inversión inmobiliaria",
    meta: ["USD 48M", "Cumbayá", "ROI"],
  },
];
