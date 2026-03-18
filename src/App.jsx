import { useEffect, useState } from 'react'
import { subscribeProducts, subscribeSettings } from './firebase/config'
import { DEFAULT_PRODUCTS, DEFAULT_SETTINGS } from './firebase/seedData'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Ticker from './components/Ticker'
import Categories from './components/Categories'
import ProductsSection from './components/ProductsSection'
import CartDrawer from './components/CartDrawer'
import WhyUs from './components/WhyUs'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FloatingButtons from './components/FloatingButtons'
import ChatWidget from './components/ChatWidget'
import AdminPanel from './components/AdminPanel'

export default function App() {
  const [products, setProducts] = useState(DEFAULT_PRODUCTS.map((p, i) => ({ ...p, id: String(i) })))
  const [settings, setSettings] = useState(DEFAULT_SETTINGS)
  const [firebaseOk, setFirebaseOk] = useState(false)

  useEffect(() => {
    // Try to connect Firebase — fallback to defaults if not configured
    try {
      const unsubP = subscribeProducts(data => {
        if (data.length > 0) { setProducts(data); setFirebaseOk(true) }
      })
      const unsubS = subscribeSettings(data => {
        if (data) setSettings(s => ({ ...s, ...data }))
      })
      return () => { unsubP(); unsubS() }
    } catch (e) {
      console.log('Firebase not configured — using default data')
    }
  }, [])

  useEffect(() => {
    // Scroll progress
    const onScroll = () => {
      const pct = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100
      const p = document.getElementById('prog')
      if (p) p.style.width = pct + '%'
      document.getElementById('main-nav')?.classList.toggle('scrolled', window.scrollY > 40)
    }
    window.addEventListener('scroll', onScroll)

    // Reveal observer
    const ro = new IntersectionObserver(
      es => es.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.07 }
    )
    const observe = () => document.querySelectorAll('.reveal').forEach(el => ro.observe(el))
    observe(); setTimeout(observe, 600)

    // Counter animation
    const co = new IntersectionObserver(es => {
      es.forEach(e => {
        if (e.isIntersecting) {
          const el = e.target, target = parseInt(el.dataset.target), suffix = el.dataset.suffix || ''
          if (!target) return
          let st = null
          const step = ts => {
            if (!st) st = ts
            const prog = Math.min((ts - st) / 1800, 1)
            el.textContent = Math.floor((1 - Math.pow(1 - prog, 4)) * target) + suffix
            if (prog < 1) requestAnimationFrame(step); else el.textContent = target + suffix
          }
          requestAnimationFrame(step); co.unobserve(el)
        }
      })
    }, { threshold: 0.5 })
    setTimeout(() => document.querySelectorAll('[data-target]').forEach(el => co.observe(el)), 800)

    return () => { window.removeEventListener('scroll', onScroll); ro.disconnect(); co.disconnect() }
  }, [])

  const PHONE = settings.phone || '9742481884'

  return (
    <>
      <div id="prog" />
      <CartDrawer settings={settings} />
      <ChatWidget phone={PHONE} />
      <FloatingButtons phone={PHONE} />
      <Navbar settings={settings} products={products} />
      <Hero settings={settings} />
      <Ticker />
      <Categories products={products} />
      <ProductsSection products={products} settings={settings} />
      <WhyUs settings={settings} />
      <Testimonials />
      <Contact settings={settings} />
      <Footer settings={settings} />
      <AdminPanel settings={settings} products={products} firebaseOk={firebaseOk} />
    </>
  )
}
