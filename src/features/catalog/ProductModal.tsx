import { useState } from 'react'
import { MAX_QTY, formatPrice } from '../../shared/config'
import { Dialog } from '../../shared/ui/Dialog'
import { Icon } from '../../shared/ui/Icon'
import type { Product } from './products'

interface Props {
  product: Product
  onClose: () => void
  onAdd: (size: string, qty: number) => void
}

export function ProductModal({ product, onClose, onAdd }: Props) {
  const [size, setSize] = useState(product.sizes.length === 1 ? product.sizes[0] : '')
  const [qty, setQty] = useState(1)
  const [error, setError] = useState(false)

  const add = () => {
    if (!size) return setError(true)
    onAdd(size, qty)
  }

  return (
    <Dialog className="modal" label={product.name} onClose={onClose}>
      <div className="modal-body">
        <img src={product.image} alt={product.name} />
        <div className="modal-info">
          <p className="card-cat">{product.category}</p>
          <h2>{product.name}</h2>
          <p className="price big">
            {formatPrice(product.price)}
            {product.oldPrice && <s>{formatPrice(product.oldPrice)}</s>}
          </p>
          <p className="muted">{product.description}</p>

          <p className="label">Talla</p>
          <div className="chips" role="group" aria-label="Talla">
            {product.sizes.map((s) => (
              <button key={s} className="chip" aria-pressed={size === s} onClick={() => { setSize(s); setError(false) }}>{s}</button>
            ))}
          </div>
          {error && <p className="error" role="alert">Selecciona una talla.</p>}

          <div className="modal-actions">
            <div className="qty">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Restar">−</button>
              <span>{qty}</span>
              <button onClick={() => setQty((q) => Math.min(MAX_QTY, q + 1))} aria-label="Sumar">+</button>
            </div>
            <button className="btn grow" onClick={add}>Añadir al carrito</button>
          </div>
        </div>
      </div>
      <button className="icon-btn close" onClick={onClose} aria-label="Cerrar">
        <Icon name="close" />
      </button>
    </Dialog>
  )
}
