// ══════════════════════════════════════════════════
// STEP 1: Replace these values with YOUR Firebase config
// Go to: console.firebase.google.com
// Create project → Web app → Copy config here
// ══════════════════════════════════════════════════
import { initializeApp } from 'firebase/app'
import { getFirestore, collection, getDocs, onSnapshot, doc, setDoc, deleteDoc, addDoc, serverTimestamp } from 'firebase/firestore'
import { getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth'

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
}

const app = initializeApp(firebaseConfig)
export const db = getFirestore(app)
export const auth = getAuth(app)

// ── Firestore helpers ──
export const productsCol = () => collection(db, 'products')
export const categoriesCol = () => collection(db, 'categories')
export const offersCol = () => collection(db, 'offers')
export const settingsDoc = () => doc(db, 'settings', 'main')

// Get all products (realtime)
export const subscribeProducts = (cb) => onSnapshot(productsCol(), snap => {
  cb(snap.docs.map(d => ({ id: d.id, ...d.data() })))
})

// Get settings (realtime)
export const subscribeSettings = (cb) => onSnapshot(settingsDoc(), snap => {
  if (snap.exists()) cb(snap.data())
})

// Save product
export const saveProduct = async (id, data) => {
  if (id) await setDoc(doc(db, 'products', id), data, { merge: true })
  else await addDoc(productsCol(), { ...data, createdAt: serverTimestamp() })
}

// Delete product
export const deleteProduct = async (id) => deleteDoc(doc(db, 'products', id))

// Save settings
export const saveSettings = async (data) => setDoc(settingsDoc(), data, { merge: true })

// Auth helpers
export const login = (email, password) => signInWithEmailAndPassword(auth, email, password)
export const logout = () => signOut(auth)
export const onAuth = (cb) => onAuthStateChanged(auth, cb)
