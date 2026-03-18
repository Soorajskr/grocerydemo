import { useState } from 'react'
import { login, logout, saveProduct, deleteProduct, saveSettings, onAuth } from '../firebase/config'
import { DEFAULT_PRODUCTS, DEFAULT_SETTINGS } from '../firebase/seedData'
import './AdminPanel.css'
import { useEffect } from 'react'

const PIN = '1234' // Change this in production

export default function AdminPanel({ settings, products, firebaseOk }) {
  const [show, setShow] = useState(false)
  const [pinBuf, setPinBuf] = useState('')
  const [authed, setAuthed] = useState(false)
  const [tab, setTab] = useState('products')
  const [editProduct, setEditProduct] = useState(null)
  const [editSettings, setEditSettings] = useState({ ...DEFAULT_SETTINGS, ...settings })
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')
  const [firebaseUser, setFirebaseUser] = useState(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  useEffect(() => { try { return onAuth(u => setFirebaseUser(u)) } catch (e) {} }, [])
  useEffect(() => { setEditSettings(s => ({ ...s, ...settings })) }, [settings])

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 3000) }

  const handlePin = (k) => {
    const next = pinBuf + k
    setPinBuf(next)
    if (next.length === 4) {
      if (next === PIN) { setAuthed(true); setPinBuf('') }
      else { showToast('Wrong PIN!'); setPinBuf('') }
    }
  }

  const handleSaveProduct = async () => {
    if (!editProduct?.name) { showToast('Enter product name'); return }
    setSaving(true)
    try {
      await saveProduct(editProduct.id || null, editProduct)
      showToast('✅ Product saved!')
      setEditProduct(null)
    } catch (e) { showToast('⚠️ Firebase not connected — changes are local only') }
    setSaving(false)
  }

  const handleDeleteProduct = async (id) => {
    if (!window.confirm('Delete this product?')) return
    try { await deleteProduct(id); showToast('✅ Product deleted!') }
    catch (e) { showToast('⚠️ Firebase not connected') }
  }

  const handleSaveSettings = async () => {
    setSaving(true)
    try { await saveSettings(editSettings); showToast('✅ Settings saved! Live for all users.') }
    catch (e) { showToast('⚠️ Firebase not connected — connect Firebase to save for all users') }
    setSaving(false)
  }

  const handleFirebaseLogin = async () => {
    try { await login(email, password); showToast('✅ Firebase connected!') }
    catch (e) { showToast('Login failed: ' + e.message) }
  }

  if (!show) return (
    <button className="admin-trigger" onClick={() => setShow(true)} title="Admin Panel">⚙️</button>
  )

  return (
    <div className="admin-overlay">
      <div className="admin-panel">
        {!authed ? (
          <div className="pin-screen">
            <button className="ap-close" onClick={() => { setShow(false); setPinBuf('') }}>✕</button>
            <div className="pin-icon">🔐</div>
            <div className="pin-title">Admin Access</div>
            <div className="pin-sub">Enter 4-digit PIN</div>
            <div className="pin-dots">
              {[0,1,2,3].map(i => <div key={i} className={`pd ${i < pinBuf.length ? 'filled' : ''}`} />)}
            </div>
            <div className="pin-pad">
              {[1,2,3,4,5,6,7,8,9,'←',0,'✕'].map((k, i) => (
                <button key={i} className="pk" onClick={() => {
                  if (k === '←') setPinBuf(p => p.slice(0,-1))
                  else if (k === '✕') { setPinBuf(''); setShow(false) }
                  else handlePin(String(k))
                }}>{k}</button>
              ))}
            </div>
            {toast && <div className="pin-err">{toast}</div>}
            <div className="pin-hint">Default PIN: 1234</div>
          </div>
        ) : (
          <>
            <div className="ap-head">
              <div className="ap-logo">🛒 FreshMart Admin</div>
              <div style={{display:'flex',gap:8}}>
                {!firebaseOk && <span className="fb-status local">⚠️ Local Mode</span>}
                {firebaseOk && <span className="fb-status live">🟢 Firebase Live</span>}
                <button className="ap-close" onClick={() => { setShow(false); setAuthed(false) }}>✕</button>
              </div>
            </div>

            <div className="ap-tabs">
              {['products','prices','settings','firebase'].map(t => (
                <button key={t} className={`ap-tab ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
                  {t === 'products' ? '📦 Products' : t === 'prices' ? '💰 Prices' : t === 'settings' ? '⚙️ Settings' : '🔥 Firebase'}
                </button>
              ))}
            </div>

            <div className="ap-body">
              {/* PRODUCTS TAB */}
              {tab === 'products' && (
                <div>
                  <div className="tab-header">
                    <div className="tab-title">Manage Products</div>
                    <button className="add-prod-btn" onClick={() => setEditProduct({ name:'', category:'Vegetables', price:0, unit:'kg', image:'📦', inStock:true, popular:false, description:'' })}>+ Add Product</button>
                  </div>
                  {editProduct && (
                    <div className="edit-card">
                      <div className="edit-title">{editProduct.id ? 'Edit Product' : 'New Product'}</div>
                      <div className="r2">
                        <div className="fg"><label>Name</label><input value={editProduct.name} onChange={e => setEditProduct(p => ({...p, name: e.target.value}))} placeholder="Product name" /></div>
                        <div className="fg"><label>Emoji</label><input value={editProduct.image} onChange={e => setEditProduct(p => ({...p, image: e.target.value}))} placeholder="🍅" /></div>
                      </div>
                      <div className="r2">
                        <div className="fg"><label>Price (₹)</label><input type="number" value={editProduct.price} onChange={e => setEditProduct(p => ({...p, price: Number(e.target.value)}))} /></div>
                        <div className="fg"><label>Unit</label><input value={editProduct.unit} onChange={e => setEditProduct(p => ({...p, unit: e.target.value}))} placeholder="kg, piece, dozen" /></div>
                      </div>
                      <div className="fg"><label>Category</label>
                        <select value={editProduct.category} onChange={e => setEditProduct(p => ({...p, category: e.target.value}))}>
                          {['Vegetables','Fruits','Rice & Grains','Pulses & Lentils','Dairy & Eggs','Spices & Masala','Daily Essentials','Snacks','Beverages'].map(c => <option key={c}>{c}</option>)}
                        </select>
                      </div>
                      <div className="fg"><label>Description</label><input value={editProduct.description} onChange={e => setEditProduct(p => ({...p, description: e.target.value}))} placeholder="Short description" /></div>
                      <div className="toggle-row">
                        <label className="tgl-label"><input type="checkbox" checked={editProduct.inStock} onChange={e => setEditProduct(p => ({...p, inStock: e.target.checked}))} /> In Stock</label>
                        <label className="tgl-label"><input type="checkbox" checked={editProduct.popular} onChange={e => setEditProduct(p => ({...p, popular: e.target.checked}))} /> 🔥 Popular</label>
                      </div>
                      <div style={{display:'flex',gap:8,marginTop:12}}>
                        <button className="save-btn" onClick={handleSaveProduct} disabled={saving}>{saving ? 'Saving...' : '✅ Save Product'}</button>
                        <button className="cancel-btn" onClick={() => setEditProduct(null)}>Cancel</button>
                      </div>
                    </div>
                  )}
                  <div className="prod-list">
                    {products.map(p => (
                      <div key={p.id} className="pl-item">
                        <span className="pl-emoji">{p.image}</span>
                        <div className="pl-info">
                          <div className="pl-name">{p.name}</div>
                          <div className="pl-meta">{p.category} · ₹{p.price}/{p.unit} · {p.inStock ? '✅ In Stock' : '❌ Out of Stock'}</div>
                        </div>
                        <div style={{display:'flex',gap:6}}>
                          <button className="edit-btn" onClick={() => setEditProduct({...p})}>✏️</button>
                          <button className="del-btn" onClick={() => handleDeleteProduct(p.id)}>🗑️</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* PRICES TAB - Quick price editor */}
              {tab === 'prices' && (
                <div>
                  <div className="tab-header">
                    <div className="tab-title">Quick Price Update</div>
                    <div className="tab-sub">Change prices daily — updates live for all customers</div>
                  </div>
                  <div className="price-list">
                    {products.map(p => (
                      <div key={p.id} className="price-row">
                        <span className="pr-emoji">{p.image}</span>
                        <div className="pr-name">{p.name}<span className="pr-unit">/{p.unit}</span></div>
                        <div className="pr-ctrl">
                          <span>₹</span>
                          <input type="number" defaultValue={p.price} className="price-input"
                            onBlur={async e => {
                              const newPrice = Number(e.target.value)
                              if (newPrice !== p.price && newPrice > 0) {
                                try { await saveProduct(p.id, { ...p, price: newPrice }); showToast(`✅ ${p.name} → ₹${newPrice}`) }
                                catch { showToast('⚠️ Firebase not connected') }
                              }
                            }} />
                        </div>
                        <div className={`stock-toggle ${p.inStock ? 'in' : 'out'}`}
                          onClick={async () => {
                            try { await saveProduct(p.id, { ...p, inStock: !p.inStock }); showToast(`✅ ${p.name} stock updated`) }
                            catch { showToast('⚠️ Firebase not connected') }
                          }}>
                          {p.inStock ? '✅ In' : '❌ Out'}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* SETTINGS TAB */}
              {tab === 'settings' && (
                <div>
                  <div className="tab-title" style={{marginBottom:16}}>Shop Settings</div>
                  <div className="fg"><label>Shop Name</label><input value={editSettings.shopName} onChange={e => setEditSettings(s => ({...s, shopName: e.target.value}))} /></div>
                  <div className="fg"><label>Phone Number</label><input value={editSettings.phone} onChange={e => setEditSettings(s => ({...s, phone: e.target.value}))} /></div>
                  <div className="fg"><label>Address</label><textarea value={editSettings.address} onChange={e => setEditSettings(s => ({...s, address: e.target.value}))} /></div>
                  <div className="r2">
                    <div className="fg"><label>Opening Hours</label><input value={editSettings.hours} onChange={e => setEditSettings(s => ({...s, hours: e.target.value}))} /></div>
                    <div className="fg"><label>Delivery Time</label><input value={editSettings.deliveryTime} onChange={e => setEditSettings(s => ({...s, deliveryTime: e.target.value}))} /></div>
                  </div>
                  <div className="fg"><label>Free Delivery Above (₹)</label><input type="number" value={editSettings.freeDeliveryAbove} onChange={e => setEditSettings(s => ({...s, freeDeliveryAbove: Number(e.target.value)}))} /></div>
                  <div className="fg"><label>Offer Banner Title</label><input value={editSettings.offerTitle} onChange={e => setEditSettings(s => ({...s, offerTitle: e.target.value}))} /></div>
                  <label className="tgl-label"><input type="checkbox" checked={editSettings.offerBanner} onChange={e => setEditSettings(s => ({...s, offerBanner: e.target.checked}))} /> Show Offer Banner</label>
                  <div className="fg" style={{marginTop:12}}><label>Notice Text</label><input value={editSettings.noticeText} onChange={e => setEditSettings(s => ({...s, noticeText: e.target.value}))} placeholder="e.g. Closed on Sunday" /></div>
                  <label className="tgl-label"><input type="checkbox" checked={editSettings.notice} onChange={e => setEditSettings(s => ({...s, notice: e.target.checked}))} /> Show Notice Bar</label>
                  <button className="save-btn" style={{marginTop:16,width:'100%'}} onClick={handleSaveSettings} disabled={saving}>{saving ? 'Saving...' : '✅ Save Settings'}</button>
                </div>
              )}

              {/* FIREBASE TAB */}
              {tab === 'firebase' && (
                <div>
                  <div className="tab-title">Firebase Connection</div>
                  <div className="fb-info">
                    <div className="fbi-status">{firebaseOk ? '🟢 Connected — Changes save for ALL users' : '🔴 Not connected — Changes only on this device'}</div>
                    <div className="fbi-steps">
                      <div className="step"><span>1</span>Go to <a href="https://console.firebase.google.com" target="_blank" rel="noreferrer">console.firebase.google.com</a></div>
                      <div className="step"><span>2</span>Create project → Add Web App → Copy config</div>
                      <div className="step"><span>3</span>Paste config in <code>src/firebase/config.js</code></div>
                      <div className="step"><span>4</span>Enable Firestore Database + Authentication</div>
                      <div className="step"><span>5</span>Create admin user in Authentication</div>
                    </div>
                  </div>
                  {!firebaseUser ? (
                    <div>
                      <div className="tab-sub" style={{marginBottom:12}}>Login with Firebase Admin account:</div>
                      <div className="fg"><label>Email</label><input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="admin@yourshop.com" /></div>
                      <div className="fg"><label>Password</label><input type="password" value={password} onChange={e => setPassword(e.target.value)} /></div>
                      <button className="save-btn" onClick={handleFirebaseLogin}>🔥 Connect Firebase</button>
                    </div>
                  ) : (
                    <div>
                      <div className="fbi-status">✅ Logged in as {firebaseUser.email}</div>
                      <button className="cancel-btn" style={{marginTop:12}} onClick={() => { logout(); showToast('Logged out') }}>Logout</button>
                    </div>
                  )}
                </div>
              )}
            </div>

            {toast && <div className="ap-toast">{toast}</div>}
          </>
        )}
      </div>
    </div>
  )
}
