import { useState, type FormEvent } from 'react'
import { STORE, whatsappUrl } from '../../shared/config'
import { Icon } from '../../shared/ui/Icon'
import { Socials } from '../../shared/ui/Socials'

const EMPTY = { name: '', email: '', subject: 'Consulta de producto', message: '' }
type Fields = typeof EMPTY
type Errors = Partial<Record<keyof Fields, string>>

function validate({ name, email, message }: Fields): Errors {
  const errors: Errors = {}
  if (name.trim().length < 2) errors.name = 'Escribe tu nombre.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = 'Escribe un correo válido.'
  if (message.trim().length < 10) errors.message = 'Cuéntanos un poco más (mínimo 10 caracteres).'
  return errors
}

export function Contact() {
  const [fields, setFields] = useState(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState('')

  const field = (name: keyof Fields) => ({
    id: `c-${name}`,
    name,
    value: fields[name],
    'aria-invalid': Boolean(errors[name]),
    onChange: (e: { target: { value: string } }) => {
      setFields((f) => ({ ...f, [name]: e.target.value }))
      setErrors((x) => ({ ...x, [name]: undefined }))
      setStatus('')
    },
  })

  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const found = validate(fields)
    setErrors(found)
    if (Object.keys(found).length > 0) return

    const body = `${fields.message.trim()}\n\n${fields.name.trim()} · ${fields.email.trim()}`
    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null
    if (submitter?.value === 'email') {
      window.location.href = `mailto:${STORE.email}?subject=${encodeURIComponent(fields.subject)}&body=${encodeURIComponent(body)}`
      setStatus('Abrimos tu app de correo: pulsa “Enviar” allí para completar el mensaje.')
    } else {
      window.open(whatsappUrl(`*${fields.subject}*\n${body}`), '_blank', 'noopener')
      setStatus('Abrimos WhatsApp: pulsa “Enviar” allí para completar el mensaje.')
    }
  }

  return (
    <section className="section contact" id="contacto">
      <div>
        <h2>Hablemos</h2>
        <p className="muted">¿Dudas con una talla, un pedido o una compra para tu equipo? Escríbenos.</p>
        <ul className="contact-list">
          <li><Icon name="whatsapp" /><a href={whatsappUrl('¡Hola! Tengo una consulta.')} target="_blank" rel="noreferrer">Chatear por WhatsApp</a></li>
          <li><Icon name="mail" /><a href={`mailto:${STORE.email}`}>{STORE.email}</a></li>
        </ul>
        <Socials />
      </div>

      <form onSubmit={send} noValidate>
        <label htmlFor="c-name">Nombre</label>
        <input {...field('name')} autoComplete="name" />
        {errors.name && <p className="error">{errors.name}</p>}

        <label htmlFor="c-email">Correo</label>
        <input {...field('email')} type="email" autoComplete="email" />
        {errors.email && <p className="error">{errors.email}</p>}

        <label htmlFor="c-subject">Asunto</label>
        <select {...field('subject')}>
          <option>Consulta de producto</option>
          <option>Estado de mi pedido</option>
          <option>Cambios y devoluciones</option>
          <option>Compras para equipos</option>
        </select>

        <label htmlFor="c-message">Mensaje</label>
        <textarea {...field('message')} rows={5} />
        {errors.message && <p className="error">{errors.message}</p>}

        <div className="actions">
          <button className="btn" value="whatsapp"><Icon name="whatsapp" /> Enviar por WhatsApp</button>
          <button className="btn ghost" value="email"><Icon name="mail" /> Enviar por correo</button>
        </div>
        <p className="status" role="status">{status}</p>
      </form>
    </section>
  )
}
