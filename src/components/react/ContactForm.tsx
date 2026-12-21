import { useState, type SubmitEvent } from 'react';

export interface ContactLabels {
  name: string; email: string; type: string; message: string; send: string; sent: string; subject: string;
  types: string[];
}

interface Props {
  email: string;
  labels: ContactLabels;
}

// Formulario sin backend: compone un correo con los datos.
// Cuando tengas un endpoint (Formspree, API propia, etc.) sustituye handleSubmit por un fetch.
export default function ContactForm({ email, labels: l }: Props) {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = `${l.subject} — ${data.get('nombre')}`;
    const body = `${l.name}: ${data.get('nombre')}\n${l.email}: ${data.get('email')}\n${l.type}: ${data.get('tipo')}\n\n${data.get('mensaje')}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <label>
        <span>{l.name}</span>
        <input name="nombre" required autoComplete="name" />
      </label>
      <label>
        <span>{l.email}</span>
        <input name="email" type="email" required autoComplete="email" />
      </label>
      <label>
        <span>{l.type}</span>
        <select name="tipo" defaultValue={l.types[1]}>
          {l.types.map((o) => <option key={o}>{o}</option>)}
        </select>
      </label>
      <label className="form__full">
        <span>{l.message}</span>
        <textarea name="mensaje" rows={4} required />
      </label>
      <button type="submit" className="btn">{l.send}</button>
      {sent && <p className="form__note" role="status">{l.sent}</p>}
    </form>
  );
}
