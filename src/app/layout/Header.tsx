import { useState } from 'react'
import { useCart } from '../../features/cart'
import { CATEGORIES, type Category } from '../../features/catalog'
import { SHIPPING, STORE, formatPrice } from '../../shared/config'
import { Icon } from '../../shared/ui/Icon'

interface Props {
  query: string
  onQuery: (value: string) => void
  onCategory: (category: Category) => void
  onOpenCart: () => void
}

export function Header({ query, onQuery, onCategory, onOpenCart }: Props) {
  const { count } = useCart()
  const [menuOpen, setMenuOpen] = useState(false)
  const close = () => setMenuOpen(false)

  return (
    <>
      <p className="announce">
        Envío gratis desde {formatPrice(SHIPPING.freeFrom)} · Usa <strong>TOBAR10</strong> y obtén 10% off
      </p>
      <header className="header">
        <button className="icon-btn menu-btn" onClick={() => setMenuOpen((v) => !v)} aria-expanded={menuOpen} aria-label="Menú">
          <Icon name={menuOpen ? 'close' : 'menu'} />
        </button>
        <a href="#inicio" className="logo">
          {STORE.name}<span>SPORT</span>
        </a>
        <nav className={menuOpen ? 'nav open' : 'nav'}>
          {CATEGORIES.map((c) => (
            <a key={c} href="#tienda" onClick={() => { onCategory(c); close() }}>{c}</a>
          ))}
          <a href="#contacto" onClick={close}>Contacto</a>
        </nav>
        <form
          className="search"
          role="search"
          onSubmit={(e) => {
            e.preventDefault()
            document.getElementById('tienda')?.scrollIntoView()
          }}
        >
          <Icon name="search" size={18} />
          <input type="search" value={query} onChange={(e) => onQuery(e.target.value)} placeholder="Buscar productos" aria-label="Buscar productos" />
        </form>
        <button className="icon-btn cart-btn" onClick={onOpenCart} aria-label={`Abrir carrito, ${count} productos`}>
          <Icon name="bag" />
          {count > 0 && <span key={count} className="count">{count}</span>}
        </button>
      </header>
    </>
  )
}
