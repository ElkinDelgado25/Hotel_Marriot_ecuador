export type Property = {
  id: string;
  title: string;
  location: string;
  price: string;
  badge: string;
  image: string;
  imageAlt: string;
  specs: string[];
};

export const properties: Property[] = [
  {
    id: "penthouse-brisa",
    title: "Penthouse Brisa del Parque",
    location: "González Suárez, Quito",
    price: "USD 620.000",
    badge: "Lista para entrega",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80",
    imageAlt:
      "Interior luminoso de penthouse con mobiliario contemporaneo",
    specs: ["312 m²", "3 suites", "Terraza 80 m²", "4 parqueos"],
  },
  {
    id: "villa-costa-serena",
    title: "Villa Costa Serena",
    location: "Samborondón, Guayas",
    price: "USD 890.000",
    badge: "Exclusiva privada",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Casa moderna con piscina y jardin iluminado",
    specs: ["520 m²", "5 dormitorios", "Piscina", "Muelle privado"],
  },
  {
    id: "departamento-reserva",
    title: "Departamento Reserva",
    location: "Cumbayá, Quito",
    price: "USD 410.000",
    badge: "Alta plusvalía",
    image:
      "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?auto=format&fit=crop&w=900&q=80",
    imageAlt:
      "Cocina premium abierta con isla de marmol y lamparas decorativas",
    specs: ["198 m²", "2 suites", "Domótica", "Bodega"],
  },
];
