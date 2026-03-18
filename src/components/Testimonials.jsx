import './Testimonials.css'
const reviews = [
  { stars:5, text:'"Ordered at 7PM and delivery came in 45 minutes! Vegetables were super fresh — better than market. Will order every day!"', name:'Priya R.', loc:'Payyanur', avatar:'👩' },
  { stars:5, text:'"Love the WhatsApp ordering system. I select items on the website, tap Order and my full list goes directly. So easy!"', name:'Suresh K.', loc:'Anthoor', avatar:'👨' },
  { stars:5, text:'"Prices are better than the local market and quality is amazing. Free delivery above ₹300 is a great deal for daily orders."', name:'Meera T.', loc:'Payyanur', avatar:'👩' },
]
export default function Testimonials() {
  return (
    <section className="sect-test">
      <div className="sw">
        <div className="reveal" style={{ marginBottom: 48 }}>
          <div className="ey">Customer Reviews</div>
          <div className="sh">Happy Customers <span className="g">Every Day</span></div>
        </div>
        <div className="test-grid">
          {reviews.map((r, i) => (
            <div key={i} className={`tc reveal d${i + 1}`}>
              <div className="tc-stars">{'★'.repeat(r.stars)}</div>
              <div className="tc-text">{r.text}</div>
              <div className="tc-name">
                <div className="tc-av">{r.avatar}</div>
                <div><div className="tc-nm">{r.name}</div><div className="tc-loc">{r.loc}</div></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
