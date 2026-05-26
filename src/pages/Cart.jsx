import { useState } from 'react'
import { useNavigate } from '../hooks/useNavigate'
import { useCart } from '../lib/CartContext'
import { useAuth } from '../lib/AuthContext'
import { useLang } from '../App'
import './Cart.css'

export default function Cart() {
  const { items, removeItem, updateQuantity, clearCart, totalPrice, totalItems } = useCart()
  const { user } = useAuth()
  const { t } = useLang()
  const { setPage } = useNavigate()
  const [checkingOut, setCheckingOut] = useState(false)
  const [message, setMessage] = useState(null)
  const [imageErrors, setImageErrors] = useState({})

  const handleCheckout = () => {
    if (!user) {
      setPage('login')
      return
    }

    setCheckingOut(true)
    setMessage(null)

    try {
      const order = {
        id: Date.now().toString(),
        userId: user.uid,
        userEmail: user.email,
        items: items.map(item => ({
          productId: item.id,
          productName: item.name,
          quantity: item.quantity,
          price: parseFloat(item.price)
        })),
        totalPrice,
        status: 'pending',
        createdAt: new Date().toISOString()
      }

      const saved = localStorage.getItem('bagstore_orders')
      const orders = saved ? JSON.parse(saved) : []
      orders.unshift(order)
      localStorage.setItem('bagstore_orders', JSON.stringify(orders))

      clearCart()
      setMessage({ type: 'success', text: t.checkoutSuccess })
    } catch (error) {
      console.error('Checkout error:', error)
      setMessage({ type: 'error', text: t.checkoutError })
    } finally {
      setCheckingOut(false)
    }
  }

  if (items.length === 0) {
    return (
      <div className="cart-page">
        <div className="cart-empty">
          <div className="cart-empty-icon">🛒</div>
          <h2>{t.cartEmpty}</h2>
          <p>{t.cartEmptyMsg}</p>
          <button className="cart-shop-btn" onClick={() => setPage('products')}>
            {t.shopNow}
          </button>
        </div>
        {message && <div className={`cart-message ${message.type}`}>{message.text}</div>}
      </div>
    )
  }

  return (
    <div className="cart-page">
      <div className="cart-header">
        <h1>{t.cartTitle}</h1>
        <span className="cart-count">{totalItems} {t.cartCount}</span>
      </div>

      {message && <div className={`cart-message ${message.type}`}>{message.text}</div>}

      <div className="cart-content">
        <div className="cart-items">
          {items.map(item => (
            <div key={item.id} className="cart-item">
              <div className="cart-item-img-wrap">
                {imageErrors[item.id] ? (
                  <div className="cart-img-placeholder">🎒</div>
                ) : (
                  <img src={item.image_url} alt={item.name} className="cart-item-img"
                    onError={() => setImageErrors(prev => ({ ...prev, [item.id]: true }))} />
                )}
              </div>
              <div className="cart-item-info">
                <h3>{item.name}</h3>
                <p className="cart-item-price">${parseFloat(item.price).toFixed(2)}</p>
              </div>
              <div className="cart-item-qty">
                <button className="qty-btn" onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                <span>{item.quantity}</span>
                <button className="qty-btn" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
              </div>
              <div className="cart-item-total">${(parseFloat(item.price) * item.quantity).toFixed(2)}</div>
              <button className="cart-remove-btn" onClick={() => removeItem(item.id)}>✕</button>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h3>{t.total}</h3>
          <div className="cart-summary-total">
            <span>${totalPrice.toFixed(2)}</span>
          </div>
          <button className="checkout-btn" onClick={handleCheckout} disabled={checkingOut}>
            {checkingOut ? '...' : t.checkout}
          </button>
          <button className="clear-cart-btn" onClick={clearCart}>{t.remove} {t.cartTitle}</button>
        </div>
      </div>
    </div>
  )
}
