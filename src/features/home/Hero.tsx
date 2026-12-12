import { Icon, type IconName } from '../../shared/ui/Icon'

const PERKS: { icon: IconName; title: string; text: string }[] = [
  { icon: 'truck', title: 'Envío rápido', text: 'Entregas en 2 a 5 días hábiles.' },
  { icon: 'refresh', title: '30 días', text: 'Cambios de talla sin complicaciones.' },
  { icon: 'shield', title: 'Garantía', text: 'Productos originales y verificados.' },
  { icon: 'chat', title: 'Asesoría', text: 'Te ayudamos a elegir por WhatsApp.' },
]

export function Hero() {
  return (
    <>
      <section className="hero" id="inicio">
        <img src="/img/hero.jpg" alt="Atleta en la línea de salida de una pista" />
        <div className="hero-copy">
          <p className="eyebrow">Colección 2027</p>
          <h1>
            Supera<br />tus <em>límites</em>
          </h1>
          <p className="lead">Calzado, ropa y accesorios para quienes no negocian con la pereza.</p>
          <div className="actions">
            <a className="btn" href="#tienda">Comprar ahora <Icon name="arrow" size={18} /></a>
            <a className="btn ghost" href="#categorias">Ver categorías</a>
          </div>
        </div>
      </section>
      <ul className="perks">
        {PERKS.map((p) => (
          <li key={p.title}>
            <Icon name={p.icon} size={26} />
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </li>
        ))}
      </ul>
    </>
  )
}
