import { useState, useEffect } from 'react'
import { useAuth } from '../lib/AuthContext'
import { useLang } from '../App'
import { db } from '../lib/firebase'
import { collection, query, where, orderBy, onSnapshot } from 'firebase/firestore'
import './Dashboard.css'

export default function Dashboard() {
  const { user, signOut } = useAuth()
  const { t, lang } = useLang()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) {
      setLoading(false)
      return
    }

    const q = query(
      collection(db, 'orders'),
      where('userId', '==', user.uid),
      orderBy('createdAt', 'desc')
    )

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
      setOrders(items)
      setLoading(false)
    }, (error) => {
      console.error('Error fetching orders:', error)
      setLoading(false)
    })

    return unsubscribe
  }, [user])

  const statusLabels = {
    pending: t.orderPending,
    completed: t.orderCompleted,
    cancelled: t.orderCancelled
  }

  if (!user) {
    return (
      <div className="dashboard-page">
        <div className="no-orders">
          <div className="no-orders-icon">🔐</div>
          <h3>{t.login}</h3>
        </div>
      </div>
    )
  }

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <h1>{t.welcomeBack}, {user.displayName || user.email}</h1>
          <p>{user.email}</p>
        </div>
        <button className="logout-btn" onClick={signOut}>{t.logout}</button>
      </div>

      <div className="dashboard-section">
        <h2>{t.orders}</h2>

        {loading ? (
          <div className="dashboard-loading">
            <div className="loading-spinner"></div>
            <p>{t.loading}</p>
          </div>
        ) : orders.length > 0 ? (
          <div className="orders-list">
            {orders.map(order => (
              <div key={order.id} className="order-card">
                <div className="order-header">
                  <div>
                    <span className="order-id">#{order.id.slice(-6)}</span>
                    <span className={`order-status status-${order.status}`}>
                      {statusLabels[order.status] || order.status}
                    </span>
                  </div>
                  <span className="order-date">
                    {order.createdAt?.toDate
                      ? order.createdAt.toDate().toLocaleDateString(lang === 'ar' ? 'ar-SA' : lang === 'fr' ? 'fr-FR' : 'en-US', { year: 'numeric', month: 'short', day: 'numeric' })
                      : '-'}
                  </span>
                </div>
                <div className="order-items">
                  {order.items?.map((item, i) => (
                    <div key={i} className="order-item">
                      <span>{item.productName} ×{item.quantity}</span>
                      <span>${parseFloat(item.price).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <div className="order-total">
                  <span>{t.orderTotal}</span>
                  <span className="total-amount">${parseFloat(order.totalPrice).toFixed(2)}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="no-orders">
            <div className="no-orders-icon">📋</div>
            <h3>{t.noOrders}</h3>
            <p>{t.noOrdersMsg}</p>
          </div>
        )}
      </div>
    </div>
  )
}
