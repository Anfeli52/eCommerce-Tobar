export function PromoBanner({ onShop }: { onShop: () => void }) {
  return (
    <section className="banner">
      <img src="/img/banner.jpg" alt="" loading="lazy" />
      <div>
        <p className="eyebrow">Oferta de temporada</p>
        <h2>10% off en todo</h2>
        <p>Escribe <strong>TOBAR10</strong> en tu carrito.</p>
        <a className="btn" href="#tienda" onClick={onShop}>Aprovechar</a>
      </div>
    </section>
  )
}
