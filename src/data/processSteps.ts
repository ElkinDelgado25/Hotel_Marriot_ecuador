export type ProcessStep = {
  number: string;
  title: string;
  description: string;
};

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Curaduría privada",
    description:
      "Entendemos tu estilo de vida, presupuesto y objetivos para crear una selección precisa.",
  },
  {
    number: "02",
    title: "Revisión integral",
    description:
      "Validamos documentos, condiciones de venta, entorno y datos de mercado antes de avanzar.",
  },
  {
    number: "03",
    title: "Cierre acompañado",
    description:
      "Coordinamos negociación, financiamiento, notaría y entrega para que el proceso sea transparente.",
  },
];
