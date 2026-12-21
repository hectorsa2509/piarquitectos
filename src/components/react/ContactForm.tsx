import { useEffect, useRef } from 'react';
import { useForm, ValidationError } from '@formspree/react';

export interface ContactLabels {
  name: string;
  email: string;
  type: string;
  message: string;
  send: string;
  sending: string;
  sent: string;
  error: string;
  subject: string;
  types: string[];
}

interface Props {
  /** ID del formulario en Formspree (https://formspree.io/f/<id>) */
  formId: string;
  /** Correo de respaldo que se muestra si el envío falla */
  email: string;
  labels: ContactLabels;
  lang: string;
}

// Formulario de contacto conectado a Formspree: funciona en un sitio 100 % estático (GitHub Pages).
// Los mensajes llegan al correo configurado en la cuenta de Formspree.
export default function ContactForm({ formId, email, labels: l, lang }: Props) {
  const [state, handleSubmit] = useForm<{ name: string; email: string; project_type: string; message: string }>(formId, {
    data: { _subject: `${l.subject} — PI Arquitectos`, _language: lang },
  });
  const statusRef = useRef<HTMLParagraphElement>(null);

  // Al enviar con éxito, llevamos el foco al mensaje para que lectores de pantalla lo anuncien
  useEffect(() => {
    if (state.succeeded) statusRef.current?.focus();
  }, [state.succeeded]);

  if (state.succeeded) {
    return (
      <p ref={statusRef} className="form__success" role="status" tabIndex={-1}>
        {l.sent}
      </p>
    );
  }

  const formErrors = state.errors?.getFormErrors() ?? [];
  const fieldHasError = (f: 'name' | 'email' | 'message') => (state.errors?.getFieldErrors(f).length ?? 0) > 0;

  return (
    <form className="form" onSubmit={handleSubmit} noValidate={false}>
      <label>
        <span>{l.name}</span>
        <input name="name" required autoComplete="name" aria-invalid={fieldHasError('name') || undefined} aria-describedby="err-name" />
        <ValidationError id="err-name" className="form__error" field="name" errors={state.errors} />
      </label>
      <label>
        <span>{l.email}</span>
        <input name="email" type="email" required autoComplete="email" aria-invalid={fieldHasError('email') || undefined} aria-describedby="err-email" />
        <ValidationError id="err-email" className="form__error" field="email" errors={state.errors} />
      </label>
      <label>
        <span>{l.type}</span>
        <select name="project_type" defaultValue={l.types[1]}>
          {l.types.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </label>
      <label className="form__full">
        <span>{l.message}</span>
        <textarea name="message" rows={4} required aria-invalid={fieldHasError('message') || undefined} aria-describedby="err-message" />
        <ValidationError id="err-message" className="form__error" field="message" errors={state.errors} />
      </label>

      {/* Trampa anti-spam: los humanos no la ven; si un bot la rellena, Formspree descarta el envío */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="form__hp" />

      <button type="submit" className="btn" disabled={state.submitting} aria-busy={state.submitting}>
        {state.submitting ? l.sending : l.send}
      </button>

      {formErrors.length > 0 && (
        <p className="form__error form__full" role="alert">
          {l.error.replace('{email}', email)}
        </p>
      )}
    </form>
  );
}
