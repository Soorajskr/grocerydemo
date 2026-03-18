import { useState, useMemo } from 'react'
import { useCart, getWeightOptions, getPriceMultiplier } from '../context/CartContext'
import './ProductsSection.css'

const CATS = ['All', 'Vegetables', 'Fruits', 'Rice & Grains', 'Pulses & Lentils', 'Dairy & Eggs', 'Spices & Masala', 'Daily Essentials', 'Snacks', 'Beverages']

// Per-product weight + count selector
function ProductCard({ p, index }) {
  const { addToCart, cart, updateCount, removeFromCart } = useCart()
  const weightOptions = getWeightOptions(p.unit)
  const [selWeight, setSelWeight] = useState(weightOptions[1] || weightOptions[0])
  const [showOptions, setShowOptions] = useState(false)

  const multiplier = getPriceMultiplier(selWeight, p.unit)
  const linePrice = Math.round(p.price * multiplier)
  const cartKey = `${p.id}::${selWeight}`
  const cartItem = cart.find(i => i.cartKey === cartKey)
  const count = cartItem?.count || 0

  return (
    <div className={`prod-card reveal d${(index % 4) + 1}`}>
      {p.popular && <div className="pop-badge">🔥 Popular</div>}

      <div className="pc-img">
        <span className="pc-emoji">{p.image || '📦'}</span>
      </div>

      <div className="pc-body">
        <div className="pc-cat">{p.category}</div>
        <div className="pc-name">{p.name}</div>
        {p.description && <div className="pc-desc">{p.description}</div>}

        {/* Base price */}
        <div className="pc-base-price">
          ₹{p.price}<span className="pc-unit">/{p.unit}</span>
        </div>

        {/* Weight / Quantity Selector */}
        <div className="weight-selector">
          <div className="ws-label">Select quantity:</div>
          <div className="ws-options">
            {weightOptions.map(w => (
              <button
                key={w}
                className={`ws-opt ${selWeight === w ? 'active' : ''}`}
                onClick={() => { setSelWeight(w); setShowOptions(false) }}
              >
                {w}
              </button>
            ))}
          </div>
        </div>

        {/* Calculated price for selected weight */}
        <div className="pc-calc-price">
          <span className="cp-label">Price for {selWeight}:</span>
          <span className="cp-val">₹{linePrice}</span>
        </div>

        {/* Add / Count control */}
        <div className="pc-bottom">
          {count === 0 ? (
            <button className="add-btn" onClick={() => addToCart(p, selWeight)}>
              + Add to Cart
            </button>
          ) : (
            <div className="qty-ctrl-wrap">
              <div className="qty-ctrl">
                <button className="qb" onClick={() => updateCount(cartKey, count - 1)}>−</button>
                <span className="qn">{count}</span>
                <button className="qb" onClick={() => updateCount(cartKey, count + 1)}>+</button>
              </div>
              <span className="qty-total">₹{linePrice * count}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default function ProductsSection({ products, settings }) {
  const [cat, setCat] = useState('All')
  const [search, setSearch] = useState('')

  const filtered = useMemo(() =>
    products.filter(p =>
      p.inStock !== false &&
      (cat === 'All' || p.category === cat) &&
      (search === '' || p.name.toLowerCase().includes(search.toLowerCase()))
    ), [products, cat, search])

  return (
    <section id="products" className="sect-products">
      <div className="sw">
        <div className="reveal">
          <div className="ey">Our Products</div>
          <div className="sh">Fresh <span className="g">Groceries</span> at Best Prices</div>
          <p className="sp">Select your quantity — ½kg, 1kg, 2kg and more. Add multiple items and order via WhatsApp in one tap.</p>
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

        <div className="prod-count reveal">
          Showing <strong>{filtered.length}</strong> products {cat !== 'All' && `in ${cat}`}
        </div>

        {filtered.length === 0 ? (
          <div className="no-products">No products found 😕</div>
        ) : (
          <div className="prod-grid">
            {filtered.map((p, i) => <ProductCard key={p.id} p={p} index={i} />)}
          </div>
        )}
      </div>
    </section>
  )
}
