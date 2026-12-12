import './layout/layout.css'
import { useState } from 'react'
import { CartDrawer, useCart } from '../features/cart'
import { Categories, ProductModal, Shop, type Filter, type Product } from '../features/catalog'
import { Contact } from '../features/contact'
import { Hero, PromoBanner } from '../features/home'
import { Footer } from './layout/Footer'
import { Header } from './layout/Header'

export default function App() {
  const { dispatch } = useCart()
  const [filter, setFilter] = useState<Filter>('Todo')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<Product | null>(null)
  const [cartOpen, setCartOpen] = useState(false)

  const selectCategory = (category: Filter) => {
    setFilter(category)
    setQuery('')
  }

  return (
    <>
      <Header query={query} onQuery={(v) => { setQuery(v); setFilter('Todo') }} onCategory={selectCategory} onOpenCart={() => setCartOpen(true)} />
      <main>
        <Hero />
        <Categories onSelect={selectCategory} />
        <Shop filter={filter} query={query} onFilter={setFilter} onReset={() => selectCategory('Todo')} onSelect={setSelected} />
        <PromoBanner onShop={() => selectCategory('Todo')} />
        <Contact />
      </main>
      <Footer />

      {selected && (
        <ProductModal
          product={selected}
          onClose={() => setSelected(null)}
          onAdd={(size, qty) => {
            dispatch({ type: 'add', id: selected.id, size, qty })
            setSelected(null)
            setCartOpen(true)
          }}
        />
      )}
      {cartOpen && <CartDrawer onClose={() => setCartOpen(false)} />}
    </>
  )
}
