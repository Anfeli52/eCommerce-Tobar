import { STORE, whatsappUrl } from '../../shared/config'
import { Icon } from '../../shared/ui/Icon'
import { Socials } from '../../shared/ui/Socials'

export function Footer() {
  return (
    <>
      <footer className="footer">
        <a href="#inicio" className="logo">{STORE.name}<span>SPORT</span></a>
        <Socials />
        <p className="muted">© {new Date().getFullYear()} {STORE.name} Sport · Fotos: Unsplash</p>
      </footer>
      <a className="float" href={whatsappUrl('¡Hola! Tengo una consulta.')} target="_blank" rel="noreferrer" aria-label="Escribir por WhatsApp">
        <Icon name="whatsapp" size={30} />
      </a>
    </>
  )
}
