import { useCart } from '../context/CartContext'
import './Hero.css'

export default function Hero({ settings }) {
  const { setCartOpen } = useCart()
  const PHONE = settings.phone || '9742481884'
  const WA = `https://wa.me/91${PHONE}`

  return (
    <section className="hero">
      <div className="hero-bg">
        <div className="hero-orb h1" /><div className="hero-orb h2" /><div className="hero-orb h3" />
        <div className="hero-dots" />
      </div>

      {/* Floating food icons */}
      {['🍅','🥦','🍎','🥕','🥥','🍌','🧅','🫑'].map((e, i) => (
        <div key={i} className={`food-float ff${i + 1}`} style={{ animationDelay: `${i * 0.4}s` }}>{e}</div>
      ))}

      <div className="hero-inner sw">
        <div className="hero-left">
          {settings.offerBanner && (
            <div className="offer-strip">
              <span className="offer-badge">🎉 OFFER</span>
              {settings.offerTitle || 'Grand Opening — 10% Off First Order!'}
            </div>
          )}
          <h1>
            Fresh <span className="hg">Groceries</span><br />
            Delivered in <span className="ho">{settings.deliveryTime || '1–2 Hours'}</span>
          </h1>
          <p className="hero-desc">Fresh vegetables, fruits, rice, spices and 500+ daily essentials delivered to your door. Order via WhatsApp — call <a href={`tel:+91${PHONE}`} className="hero-ph">97424 81884</a>.</p>
          <div className="hero-btns">
            <button className="btn-p" onClick={() => { document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' }) }}>🛒 Shop Now</button>
            <a className="btn-wa" href={`${WA}?text=Hi, I want to order groceries`} target="_blank" rel="noreferrer">💬 WhatsApp Order</a>
          </div>
          <div className="hero-perks">
            <div className="hp"><span>🚀</span>{settings.deliveryTime || '1–2 Hour'} Delivery</div>
            <div className="hp"><span>✅</span>100% Fresh</div>
            <div className="hp"><span>💰</span>Best Prices</div>
            <div className="hp"><span>🆓</span>Free above ₹{settings.freeDeliveryAbove || 300}</div>
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-card">
            <div className="hc-h">
              <div className="hc-title">🛒 Today's Fresh Items</div>
              <div className="hc-live"><span className="ldot" />Fresh Stock</div>
            </div>
            <div className="fresh-items">
              {[
                { e:'🍅', n:'Tomato', p:'₹40/kg', t:'fresh' },
                { e:'🥦', n:'Vegetables', p:'From ₹20', t:'fresh' },
                { e:'🍎', n:'Fruits', p:'From ₹50', t:'seasonal' },
                { e:'🌾', n:'Rice & Dal', p:'From ₹45/kg', t:'stock' },
                { e:'🥛', n:'Dairy & Eggs', p:'From ₹28', t:'fresh' },
                { e:'🌶️', n:'Spices', p:'From ₹40', t:'stock' },
              ].map(item => (
                <div key={item.n} className="fi-row">
                  <span className="fi-icon">{item.e}</span>
                  <div><div className="fi-name">{item.n}</div><div className="fi-price">{item.p}</div></div>
                  <span className={`fi-tag ${item.t}`}>{item.t === 'fresh' ? '🟢 Fresh' : item.t === 'seasonal' ? '🟡 Season' : '🔵 Stock'}</span>
                </div>
              ))}
            </div>
            <button className="hc-btn" onClick={() => { setCartOpen(false); document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' }) }}>
              View All & Add to Cart →
            </button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="hero-stats sw">
        <div className="hs"><div className="hsn" data-target="500" data-suffix="+">0+</div><div className="hsl">Products</div></div>
        <div className="hs"><div className="hsn" data-target="1000" data-suffix="+">0+</div><div className="hsl">Customers</div></div>
        <div className="hs"><div className="hsn">Fresh</div><div className="hsl">Daily Stock</div></div>
        <div className="hs"><div className="hsn">₹0</div><div className="hsl">Delivery above ₹{settings.freeDeliveryAbove || 300}</div></div>
      </div>
    </section>
  )
}
