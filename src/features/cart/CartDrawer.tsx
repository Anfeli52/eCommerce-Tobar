import { useState, type FormEvent } from 'react'
import { COUPONS, MAX_QTY, SHIPPING, formatPrice, whatsappUrl } from '../../shared/config'
import { Dialog } from '../../shared/ui/Dialog'
import { Icon } from '../../shared/ui/Icon'
import { useCart } from './cart'

export function CartDrawer({ onClose }: { onClose: () => void }) {
  const { items, count, subtotal, discount, shipping, total, coupon, dispatch } = useCart()
  const [code, setCode] = useState('')
  const [codeError, setCodeError] = useState(false)
  const missing = SHIPPING.freeFrom - subtotal

  const applyCoupon = (e: FormEvent) => {
    e.preventDefault()
    const normalized = code.trim().toUpperCase()
    if (!Object.hasOwn(COUPONS, normalized)) return setCodeError(true)
    dispatch({ type: 'coupon', code: normalized })
    setCode('')
    setCodeError(false)
  }

  const order = [
    '¡Hola! Quiero hacer este pedido:',
    ...items.map((i) => `• ${i.qty} x ${i.product.name} (talla ${i.size}) — ${formatPrice(i.qty * i.product.price)}`),
    `Subtotal: ${formatPrice(subtotal)}`,
    ...(coupon ? [`Descuento ${coupon}: -${formatPrice(discount)}`] : []),
    `Envío: ${shipping ? formatPrice(shipping) : 'Gratis'}`,
    `Total: ${formatPrice(total)}`,
  ].join('\n')

  return (
    <Dialog className="drawer" label="Carrito de compras" onClose={onClose}>
      <header className="drawer-head">
        <h2>Tu carrito ({count})</h2>
        <button className="icon-btn" onClick={onClose} aria-label="Cerrar carrito"><Icon name="close" /></button>
      </header>

      {items.length === 0 ? (
        <div className="empty">
          <Icon name="bag" size={48} />
          <p>Tu carrito está vacío.</p>
          <a className="btn" href="#tienda" onClick={onClose}>Ir a la tienda</a>
        </div>
      ) : (
        <>
          <div className="shipping">
            <p>{missing > 0 ? <>Te faltan <strong>{formatPrice(missing)}</strong> para el envío gratis</> : <strong>¡Tienes envío gratis!</strong>}</p>
            <progress value={Math.min(subtotal, SHIPPING.freeFrom)} max={SHIPPING.freeFrom} />
          </div>

          <ul className="lines">
            {items.map((i) => {
              const key = { id: i.id, size: i.size }
              return (
                <li key={`${i.id}-${i.size}`}>
                  <img src={i.product.image} alt="" />
                  <div>
                    <p className="card-name">{i.product.name}</p>
                    <p className="muted">Talla {i.size}</p>
                    <div className="qty small">
                      <button onClick={() => dispatch({ type: 'setQty', ...key, qty: i.qty - 1 })} disabled={i.qty <= 1} aria-label={`Restar ${i.product.name}`}>−</button>
                      <span>{i.qty}</span>
                      <button onClick={() => dispatch({ type: 'setQty', ...key, qty: i.qty + 1 })} disabled={i.qty >= MAX_QTY} aria-label={`Sumar ${i.product.name}`}>+</button>
                    </div>
                  </div>
                  <div className="line-end">
                    <strong>{formatPrice(i.qty * i.product.price)}</strong>
                    <button className="icon-btn" onClick={() => dispatch({ type: 'remove', ...key })} aria-label={`Eliminar ${i.product.name}`}>
                      <Icon name="trash" size={18} />
                    </button>
                  </div>
                </li>
              )
            })}
          </ul>

          <footer className="drawer-foot">
            {coupon ? (
              <p className="applied">
                Cupón <strong>{coupon}</strong> aplicado
                <button className="link" onClick={() => dispatch({ type: 'coupon', code: null })}>Quitar</button>
              </p>
            ) : (
              <form className="coupon" onSubmit={applyCoupon}>
                <input value={code} onChange={(e) => { setCode(e.target.value); setCodeError(false) }} placeholder="Código de descuento" aria-label="Código de descuento" />
                <button className="btn ghost">Aplicar</button>
              </form>
            )}
            {codeError && <p className="error" role="alert">Ese código no es válido.</p>}
            <dl>
              <div><dt>Subtotal</dt><dd>{formatPrice(subtotal)}</dd></div>
              {discount > 0 && <div><dt>Descuento</dt><dd>-{formatPrice(discount)}</dd></div>}
              <div><dt>Envío</dt><dd>{shipping ? formatPrice(shipping) : 'Gratis'}</dd></div>
              <div className="total"><dt>Total</dt><dd>{formatPrice(total)}</dd></div>
            </dl>
            <a className="btn block" href={whatsappUrl(order)} target="_blank" rel="noreferrer">
              <Icon name="whatsapp" /> Finalizar por WhatsApp
            </a>
            <button className="link" onClick={() => dispatch({ type: 'clear' })}>Vaciar carrito</button>
          </footer>
        </>
      )}
    </Dialog>
  )
}
