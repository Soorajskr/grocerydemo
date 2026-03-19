import { useState, useMemo } from 'react'
import { useCart } from '../context/CartContext'
import './ProductsSection.css'

const CATS = ['All','Vegetables','Fruits','Rice & Grains','Pulses & Lentils','Dairy & Eggs','Spices & Masala','Daily Essentials','Snacks','Beverages']

// Weight options defined locally — no import needed
function getWeightOpts(unit) {
  const u = (unit || '').toLowerCase()
  if (u === 'kg')    return ['½ kg','1 kg','1½ kg','2 kg','3 kg','5 kg']
  if (u === 'g')     return ['100 g','200 g','250 g','500 g']
  if (u === 'litre') return ['250 ml','500 ml','1 litre','2 litre']
  if (u === '500ml') return ['500 ml','1 litre','2 litre']
  if (u === 'dozen') return ['½ dozen','1 dozen','2 dozen']
  if (u === 'piece' || u === 'pcs') return ['1','2','3','4','5']
  if (u === 'bunch') return ['1 bunch','2 bunches','3 bunches']
  if (u === 'pack')  return ['1 pack','2 packs','3 packs']
  if (u === 'loaf')  return ['1 loaf','2 loaves']
  if (u === '100g')  return ['100 g','200 g','500 g']
  if (u === '200g')  return ['200 g','400 g','500 g']
  if (u === '250g')  return ['250 g','500 g','1 kg']
  if (u === '500g')  return ['500 g','1 kg','2 kg']
  return ['1','2','3','4','5']
}

function getMultiplier(sel, unit) {
  const u  = (unit || '').toLowerCase()
  const sw = (sel || '').toLowerCase()
  if (u === 'kg') {
    if (sw.includes('½')) return 0.5
    const m = sw.match(/(\d+)/); return m ? parseInt(m[1]) : 1
  }
  if (u === 'dozen') {
    if (sw.includes('½')) return 0.5
    const m = sw.match(/(\d+)/); return m ? parseInt(m[1]) : 1
  }
  if (u === 'litre' || u === '500ml') {
    if (sw.includes('ml')) {
      const m = sw.match(/(\d+)/); const base = u === '500ml' ? 500 : 1000
      return m ? parseInt(m[1]) / base : 1
    }
    const m = sw.match(/(\d+)/); return m ? parseInt(m[1]) : 1
  }
  const m = sw.match(/(\d+)/); return m ? parseInt(m[1]) : 1
}

function ProductCard({ p }) {
  const { addToCart, cart, updateCount } = useCart()
  const options = getWeightOpts(p.unit)
  const [sel, setSel] = useState(options[1] || options[0] || '1')

  const multiplier = getMultiplier(sel, p.unit)
  const linePrice  = Math.round(p.price * multiplier)
  const cartKey    = `${p.id}::${sel}`
  const cartItem   = cart.find(i => i.cartKey === cartKey)
  const count      = cartItem ? cartItem.count : 0

  return (
    <div className="prod-card">
      {p.popular && <div className="pop-badge">🔥 Popular</div>}
      <div className="pc-img">
        <span className="pc-emoji">{p.image || '📦'}</span>
      </div>
      <div className="pc-body">
        <div className="pc-cat">{p.category}</div>
        <div className="pc-name">{p.name}</div>
        {p.description && <div className="pc-desc">{p.description}</div>}
        <div className="pc-base-price">₹{p.price}<span className="pc-unit">/{p.unit}</span></div>

        {/* Weight selector */}
        <div className="weight-selector">
          <div className="ws-label">Select quantity:</div>
          <div className="ws-options">
            {options.map(w => (
              <button
                key={w}
                className={sel === w ? 'ws-opt active' : 'ws-opt'}
                onClick={() => setSel(w)}
              >{w}</button>
            ))}
          </div>
        </div>

        {/* Price for selected qty */}
        <div className="pc-calc-price">
          <span className="cp-label">Price for {sel}:</span>
          <span className="cp-val">₹{linePrice}</span>
        </div>

        {/* Add / counter */}
        <div className="pc-bottom">
          {count === 0 ? (
            <button className="add-btn" onClick={() => addToCart(p, sel)}>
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

export default function ProductsSection({ products }) {
  const [cat, setCat]       = useState('All')
  const [search, setSearch] = useState('')

  const filtered = useMemo(() =>
    products.filter(p =>
      p.inStock !== false &&
      (cat === 'All' || p.category === cat) &&
      (search === '' || p.name.toLowerCase().includes(search.toLowerCase()))
    ),
  [products, cat, search])

  return (
    <section id="products" className="sect-products">
      <div className="sw">
        <div className="reveal">
          <div className="ey">Our Products</div>
          <div className="sh">Fresh <span className="g">Groceries</span> at Best Prices</div>
          <p className="sp">Select your quantity — ½ kg, 1 kg, 2 kg and more. Add to cart and order via WhatsApp.</p>
        </div>

        <div className="prod-search reveal">
          <span className="psi">🔍</span>
          <input type="text" placeholder="Search products..." value={search} onChange={e => setSearch(e.target.value)} />
          {search && <button className="psc" onClick={() => setSearch('')}>✕</button>}
        </div>

        <div className="cat-tabs reveal">
          {CATS.map(c => (
            <button key={c} className={cat === c ? 'ctab active' : 'ctab'} onClick={() => setCat(c)}>
              {c === 'All' ? '🛒 All' : c}
            </button>
          ))}
        </div>

        <div className="prod-count reveal">
          Showing <strong>{filtered.length}</strong> products{cat !== 'All' ? ` in ${cat}` : ''}
        </div>

        {filtered.length === 0 ? (
          <div className="no-products">No products found 😕</div>
        ) : (
          <div className="prod-grid">
            {filtered.map(p => (
              <ProductCard key={p.id} p={p} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
