import './Categories.css'

const CATS = [
  { icon:'🥬', name:'Vegetables', color:'#2DC462', bg:'rgba(45,196,98,0.08)' },
  { icon:'🍎', name:'Fruits', color:'#E53935', bg:'rgba(229,57,53,0.08)' },
  { icon:'🌾', name:'Rice & Grains', color:'#F9A825', bg:'rgba(249,168,37,0.08)' },
  { icon:'🫘', name:'Pulses & Lentils', color:'#F5820A', bg:'rgba(245,130,10,0.08)' },
  { icon:'🥛', name:'Dairy & Eggs', color:'#1565C0', bg:'rgba(21,101,192,0.08)' },
  { icon:'🌶️', name:'Spices & Masala', color:'#E53935', bg:'rgba(229,57,53,0.08)' },
  { icon:'🍬', name:'Daily Essentials', color:'#6A1B9A', bg:'rgba(106,27,154,0.08)' },
  { icon:'🍪', name:'Snacks', color:'#F9A825', bg:'rgba(249,168,37,0.08)' },
]

export default function Categories({ products }) {
  const scroll = (cat) => {
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })
    setTimeout(() => {
      document.querySelectorAll('.ctab').forEach(b => {
        if (b.textContent.trim() === cat) b.click()
      })
    }, 500)
  }

  const getCount = (cat) => products.filter(p => p.category === cat && p.inStock !== false).length

  return (
    <section id="categories" className="sect-cats">
      <div className="sw">
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 48 }}>
          <div className="ey" style={{ justifyContent: 'center' }}>Shop by Category</div>
          <div className="sh" style={{ textAlign: 'center' }}>Everything Fresh <span className="g">Under One Roof</span></div>
        </div>
        <div className="cats-grid">
          {CATS.map((c, i) => (
            <div
              key={c.name}
              className={`cat-card reveal d${(i % 4) + 1}`}
              style={{ '--cc': c.color, '--cb': c.bg }}
              onClick={() => scroll(c.name)}
            >
              <div className="cat-icon-ring">
                <span className="cat-icon">{c.icon}</span>
              </div>
              <div className="cat-name">{c.name}</div>
              <div className="cat-count">{getCount(c.name)} items</div>
              <div className="cat-arrow">→</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
