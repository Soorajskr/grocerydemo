import { useState, useMemo } from 'react'
import { useCart } from '../context/CartContext'
import './ProductsSection.css'

const CATS = ['All', 'Vegetables', 'Fruits', 'Rice & Grains', 'Pulses & Lentils', 'Dairy & Eggs', 'Spices & Masala', 'Daily Essentials', 'Snacks', 'Beverages']

export default function ProductsSection({ products, settings }) {
  const [cat, setCat] = useState('All')
  const [search, setSearch] = useState('')
  const { addToCart, cart, updateQty } = useCart()

  const filtered = useMemo(() =>
    products.filter(p =>
      p.inStock !== false &&
      (cat === 'All' || p.category === cat) &&
      (search === '' || p.name.toLowerCase().includes(search.toLowerCase()))
    ), [products, cat, search])

  const getQty = (id) => cart.find(i => i.id === id)?.qty || 0

  return (
    <section id="products" className="sect-products">
      <div className="sw">
        <div className="reveal">
          <div className="ey">Our Products</div>
          <div className="sh">Fresh <span className="g">Groceries</span> at Best Prices</div>
          <p className="sp">All prices updated daily. Select items and order via WhatsApp in one tap.</p>
        </div>

        {/* Search */}
        <div className="prod-search reveal">
          <span className="psi">🔍</span>
          <input type="text" placeholder="Search products..." value={search} onChange={e => setSearch(e.target.value)} />
          {search && <button className="psc" onClick={() => setSearch('')}>✕</button>}
        </div>

        {/* Category tabs */}
        <div className="cat-tabs reveal">
          {CATS.map(c => (
            <button key={c} className={`ctab ${cat === c ? 'active' : ''}`} onClick={() => setCat(c)}>
              {c === 'All' ? '🛒 All' : c}
            </button>
          ))}
        </div>

        {/* Products count */}
        <div className="prod-count reveal">
          Showing <strong>{filtered.length}</strong> products {cat !== 'All' && `in ${cat}`}
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="no-products">No products found 😕</div>
        ) : (
          <div className="prod-grid">
            {filtered.map((p, i) => {
              const qty = getQty(p.id)
              return (
                <div key={p.id} className={`prod-card reveal d${(i % 4) + 1}`}>
                  {p.popular && <div className="pop-badge">🔥 Popular</div>}
                  <div className="pc-img">
                    <span className="pc-emoji">{p.image || '📦'}</span>
                  </div>
                  <div className="pc-body">
                    <div className="pc-cat">{p.category}</div>
                    <div className="pc-name">{p.name}</div>
                    {p.description && <div className="pc-desc">{p.description}</div>}
                    <div className="pc-bottom">
                      <div className="pc-price">
                        ₹{p.price}
                        <span className="pc-unit">/{p.unit}</span>
                      </div>
                      {qty === 0 ? (
                        <button className="add-btn" onClick={() => addToCart(p)}>
                          + Add
                        </button>
                      ) : (
                        <div className="qty-ctrl">
                          <button className="qb" onClick={() => updateQty(p.id, qty - 1)}>−</button>
                          <span className="qn">{qty}</span>
                          <button className="qb" onClick={() => updateQty(p.id, qty + 1)}>+</button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
