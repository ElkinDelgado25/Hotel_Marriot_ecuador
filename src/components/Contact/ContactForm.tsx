import { useState, type FormEvent, type ChangeEvent } from "react";

type ContactFormState = {
  nombre: string;
  correo: string;
  telefono: string;
  presupuesto: string;
  interes: string;
  mensaje: string;
};

const initialState: ContactFormState = {
  nombre: "",
  correo: "",
  telefono: "",
  presupuesto: "",
  interes: "",
  mensaje: "",
};

export default function ContactForm() {
  const [form, setForm] = useState<ContactFormState>(initialState);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // Aquí conectarías el envío real (API/email/CRM).
    setSubmitted(true);
    setForm(initialState);
  };

  return (
    <form className="form-card" onSubmit={handleSubmit} noValidate={false}>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="nombre">Nombre completo</label>
          <input
            id="nombre"
            name="nombre"
            type="text"
            placeholder="María Fernanda Pérez"
            autoComplete="name"
            required
            value={form.nombre}
            onChange={handleChange}
          />
        </div>
        <div className="field">
          <label htmlFor="correo">Correo electrónico</label>
          <input
            id="correo"
            name="correo"
            type="email"
            placeholder="maria@email.com"
            autoComplete="email"
            required
            value={form.correo}
            onChange={handleChange}
          />
        </div>
        <div className="field">
          <label htmlFor="telefono">Teléfono</label>
          <input
            id="telefono"
            name="telefono"
            type="tel"
            placeholder="+593 99 000 0000"
            autoComplete="tel"
            value={form.telefono}
            onChange={handleChange}
          />
        </div>
        <div className="field">
          <label htmlFor="presupuesto">Presupuesto estimado</label>
          <select
            id="presupuesto"
            name="presupuesto"
            required
            value={form.presupuesto}
            onChange={handleChange}
          >
            <option value="">Selecciona un rango</option>
            <option>USD 300.000 a 500.000</option>
            <option>USD 500.000 a 800.000</option>
            <option>USD 800.000 a 1.2M</option>
            <option>Más de USD 1.2M</option>
          </select>
        </div>
        <div className="field full">
          <label htmlFor="interes">Tipo de propiedad</label>
          <select
            id="interes"
            name="interes"
            required
            value={form.interes}
            onChange={handleChange}
          >
            <option value="">Qué estás buscando</option>
            <option>Penthouse o departamento premium</option>
            <option>Casa familiar en urbanización privada</option>
            <option>Villa de descanso</option>
            <option>Propiedad de inversión</option>
          </select>
        </div>
        <div className="field full">
          <label htmlFor="mensaje">Prioridades de búsqueda</label>
          <textarea
            id="mensaje"
            name="mensaje"
            placeholder="Ubicación ideal, número de habitaciones, fecha de compra y requisitos especiales."
            value={form.mensaje}
            onChange={handleChange}
          />
        </div>
      </div>
      <div className="form-footer">
        <p className="privacy-note">
          {submitted
            ? "¡Gracias! Recibimos tu solicitud y un asesor te contactará en menos de 24 horas hábiles."
            : "Tus datos se usan solo para preparar una asesoría personalizada y no se comparten con terceros."}
        </p>
        <button className="btn btn-primary" type="submit">
          Solicitar asesoría privada
        </button>
      </div>
    </form>
  );
}
