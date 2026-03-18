import { useState } from 'react'
import { useCart } from '../context/CartContext'
import './Navbar.css'

export default function Navbar({ settings, products }) {
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [results, setResults] = useState([])
  const { totalItems, setCartOpen, addToCart } = useCart()
  const PHONE = settings.phone || '9742481884'

  const handleSearch = (v) => {
    setSearch(v)
    if (v.length > 1) setResults(products.filter(p => p.name.toLowerCase().includes(v.toLowerCase()) || p.category?.toLowerCase().includes(v.toLowerCase())).slice(0, 6))
    else setResults([])
  }

  const scroll = (id) => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); setOpen(false) }

  return (
    <>
      {/* Topbar */}
      <div className="topbar">
        <div className="tb-l">
          <span>📞 {PHONE.replace(/(\d{5})(\d{5})/, '$1 $2')}</span>
          <span>🕐 {settings.hours || '7AM–10PM'}</span>
          <span>🚀 Delivery in {settings.deliveryTime || '1-2 Hours'}</span>
        </div>
        <div className="tb-r">
          <span className="tb-free">🎉 Free delivery above ₹{settings.freeDeliveryAbove || 300}</span>
        </div>
      </div>

      <nav id="main-nav">
        <a className="nav-brand" href="#">
          <div className="nav-logo">🛒</div>
          <div>
            <div className="nav-name">{settings.shopName || 'FreshMart'}</div>
            <div className="nav-sub">Fresh & Fast Delivery</div>
          </div>
        </a>

        {/* Search */}
        <div className="nav-search-wrap">
          <div className="nav-search">
            <span className="si">🔍</span>
            <input type="text" placeholder="Search vegetables, fruits, groceries..." value={search} onChange={e => handleSearch(e.target.value)} onBlur={() => setTimeout(() => setResults([]), 200)} />
          </div>
          {results.length > 0 && (
            <div className="search-drop">
              {results.map(p => (
                <div key={p.id} className="sr-item" onMouseDown={() => { addToCart(p); setSearch(''); setResults([]) }}>
                  <span>{p.image}</span>
                  <div>
                    <div className="sr-name">{p.name}</div>
                    <div className="sr-cat">{p.category}</div>
                  </div>
                  <div className="sr-price">₹{p.price}/{p.unit}</div>
                  <div className="sr-add">+ Add</div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="nav-links">
          <button onClick={() => scroll('categories')}>Shop</button>
          <button onClick={() => scroll('products')}>Products</button>
          <button onClick={() => scroll('contact')}>Contact</button>
        </div>

        <button className="cart-btn" onClick={() => setCartOpen(true)}>
          🛒 Cart {totalItems > 0 && <span className="cart-count">{totalItems}</span>}
        </button>

        <a className="nav-cta" href={`https://wa.me/91${PHONE}?text=Hi, I want to order groceries`} target="_blank" rel="noreferrer">💬 Order Now</a>
        <button className="ham" onClick={() => setOpen(!open)}><span /><span /><span /></button>
      </nav>

      {open && (
        <div className="mob-menu">
          <button onClick={() => scroll('categories')}>🛒 Shop</button>
          <button onClick={() => scroll('products')}>📦 Products</button>
          <button onClick={() => scroll('contact')}>📍 Contact</button>
          <button onClick={() => { setCartOpen(true); setOpen(false) }}>🛒 My Cart ({totalItems})</button>
          <a href={`tel:+91${PHONE}`} style={{ color: 'var(--green)' }}>📞 {PHONE.replace(/(\d{5})(\d{5})/, '$1 $2')}</a>
        </div>
      )}
    </>
  )
}
