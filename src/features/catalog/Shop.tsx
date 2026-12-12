import { useState } from 'react'
import { formatPrice } from '../../shared/config'
import { CATEGORIES, PRODUCTS, type Category, type Product } from './products'

export type Filter = Category | 'Todo'

const SORTS = {
  destacados: 'Destacados',
  menor: 'Precio: menor a mayor',
  mayor: 'Precio: mayor a menor',
}
type Sort = keyof typeof SORTS

const normalize = (text: string) => text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim()

interface Props {
  filter: Filter
  query: string
  onFilter: (filter: Filter) => void
  onReset: () => void
  onSelect: (product: Product) => void
}

export function Shop({ filter, query, onFilter, onReset, onSelect }: Props) {
  const [sort, setSort] = useState<Sort>('destacados')
  const term = normalize(query)
  const visible = PRODUCTS.filter(
    (p) => (filter === 'Todo' || p.category === filter) && normalize(`${p.name} ${p.category}`).includes(term),
  )
  if (sort !== 'destacados') visible.sort((a, b) => (sort === 'menor' ? a.price - b.price : b.price - a.price))

  return (
    <section className="section" id="tienda">
      <h2>La tienda</h2>
      <div className="toolbar">
        <div className="chips" role="group" aria-label="Filtrar por categoría">
          {(['Todo', ...CATEGORIES] as const).map((c) => (
            <button key={c} className="chip" aria-pressed={filter === c} onClick={() => onFilter(c)}>{c}</button>
          ))}
        </div>
        <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} aria-label="Ordenar productos">
          {Object.entries(SORTS).map(([value, label]) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
      </div>

      {visible.length === 0 ? (
        <div className="empty">
          <p>No encontramos productos para tu búsqueda.</p>
          <button className="btn" onClick={onReset}>Ver todo</button>
        </div>
      ) : (
        <ul className="grid">
          {visible.map((p) => (
            <li key={p.id}>
              <button className="card" onClick={() => onSelect(p)}>
                <span className="card-media">
                  <img src={p.image} alt="" loading="lazy" />
                  {p.badge && <span className="badge">{p.badge}</span>}
                  <span className="card-cta">Elegir talla</span>
                </span>
                <span className="card-cat">{p.category}</span>
                <span className="card-name">{p.name}</span>
                <span className="price">
                  {formatPrice(p.price)}
                  {p.oldPrice && <s>{formatPrice(p.oldPrice)}</s>}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
