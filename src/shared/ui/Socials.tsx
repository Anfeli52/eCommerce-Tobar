import { STORE, whatsappUrl } from '../config'
import { Icon, type IconName } from './Icon'

const LINKS: { icon: IconName; label: string; href: string }[] = [
  { icon: 'instagram', label: 'Instagram', href: STORE.instagram },
  { icon: 'whatsapp', label: 'WhatsApp', href: whatsappUrl('¡Hola! Quiero más información.') },
]

export function Socials() {
  return (
    <ul className="socials">
      {LINKS.map((l) => (
        <li key={l.label}>
          <a href={l.href} target="_blank" rel="noreferrer" aria-label={l.label} title={l.label}>
            <Icon name={l.icon} />
          </a>
        </li>
      ))}
    </ul>
  )
}
