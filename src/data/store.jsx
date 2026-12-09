import React, { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { PRODUCTS } from './catalog.js'

/* Context global pentru favorite și coș (stocate în localStorage).
   Coșul NU face plată — la finalizare, utilizatorul este redirecționat pe WhatsApp. */

const StoreContext = createContext(null)

const read = (key, fallback) => {
  try {
    const v = localStorage.getItem(key)
    return v ? JSON.parse(v) : fallback
  } catch {
    return fallback
  }
}

export function StoreProvider({ children }) {
  const [favorites, setFavorites] = useState(() => read('sg_favorites', []))
  const [cart, setCart] = useState(() => read('sg_cart', []))
  /* Recenzii lăsate de utilizatori pe paginile de produs.
     Obiect cu cheia = id-ul produsului și valoarea = array de recenzii.
     Inițial fiecare produs are 0 recenzii (array gol / cheie absentă). */
  const [productReviews, setProductReviews] = useState(() => read('sg_product_reviews', {}))

  useEffect(() => {
    try { localStorage.setItem('sg_favorites', JSON.stringify(favorites)) } catch {}
  }, [favorites])
  useEffect(() => {
    try { localStorage.setItem('sg_cart', JSON.stringify(cart)) } catch {}
  }, [cart])
  useEffect(() => {
    try { localStorage.setItem('sg_product_reviews', JSON.stringify(productReviews)) } catch {}
  }, [productReviews])

  const toggleFavorite = useCallback((id) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }, [])

  const isFavorite = useCallback((id) => favorites.includes(id), [favorites])

  const addToCart = useCallback((id) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.id === id)
      if (existing) return prev.map((c) => (c.id === id ? { ...c, qty: c.qty + 1 } : c))
      return [...prev, { id, qty: 1 }]
    })
  }, [])

  const setQty = useCallback((id, qty) => {
    setCart((prev) =>
      qty <= 0 ? prev.filter((c) => c.id !== id) : prev.map((c) => (c.id === id ? { ...c, qty } : c))
    )
  }, [])

  const removeFromCart = useCallback((id) => setCart((prev) => prev.filter((c) => c.id !== id)), [])

  const clearCart = useCallback(() => setCart([]), [])

  /* --- Recenzii pe pagina de produs --- */
  const getProductReviews = useCallback(
    (id) => (Array.isArray(productReviews[id]) ? productReviews[id] : []),
    [productReviews]
  )

  const addProductReview = useCallback((id, { name, rating, text }) => {
    const review = {
      id: `pr-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: (name || '').trim() || 'Client SweetGavroche',
      rating: Math.max(1, Math.min(5, Math.round(Number(rating)) || 5)),
      text: (text || '').trim(),
      date: new Date().toISOString().slice(0, 10),
      source: 'Site',
    }
    setProductReviews((prev) => {
      const list = Array.isArray(prev[id]) ? prev[id] : []
      return { ...prev, [id]: [review, ...list] }
    })
    return review
  }, [])

  const cartCount = cart.reduce((s, c) => s + c.qty, 0)
  const cartItems = cart
    .map((c) => ({ ...c, product: PRODUCTS.find((p) => p.id === c.id) }))
    .filter((c) => c.product)
  const cartTotal = cartItems.reduce((s, c) => s + c.product.price * c.qty, 0)

  const value = {
    favorites, toggleFavorite, isFavorite,
    cart, cartItems, cartCount, cartTotal,
    addToCart, setQty, removeFromCart, clearCart,
    productReviews, getProductReviews, addProductReview,
  }

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore trebuie folosit în interiorul <StoreProvider>')
  return ctx
}
