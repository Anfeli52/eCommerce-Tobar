import { CATEGORIES, type Category } from './products'
import { Icon } from '../../shared/ui/Icon'

export function Categories({ onSelect }: { onSelect: (category: Category) => void }) {
  return (
    <section className="section" id="categorias">
      <h2>Elige tu juego</h2>
      <div className="categories">
        {CATEGORIES.map((c) => (
          <a key={c} href="#tienda" className="category" onClick={() => onSelect(c)}>
            <img src={`/img/cat-${c.toLowerCase()}.jpg`} alt="" loading="lazy" />
            <span>{c} <Icon name="arrow" /></span>
          </a>
        ))}
      </div>
    </section>
  )
}
