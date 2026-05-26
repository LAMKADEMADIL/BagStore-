import { useState, useEffect } from 'react'
import { useAuth } from '../lib/AuthContext'
import { supabase } from '../lib/supabase'
import { useLang } from '../App'
import './Dashboard.css'

export default function Dashboard() {
  const { user, signOut } = useAuth()
  const { t, lang } = useLang()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user) fetchOrders()
  }, [user])

  const fetchOrders = async () => {
    try {
      const { data, error } = await supabase
        .from('orders')
        .select('*, order_items(*)')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })

      if (error) throw error
      setOrders(data || [])
    } catch (error) {
      console.error('Error fetching orders:', error)
    } finally {
      setLoading(false)
    }
  }

  const statusLabels = {
    pending: t.orderPending,
    completed: t.orderCompleted,
    cancelled: t.orderCancelled
  }

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <h1>{t.welcomeBack}, {user?.user_metadata?.name || user?.email}</h1>
          <p>{user?.email}</p>
        </div>
        <button className="logout-btn" onClick={signOut}>
          {t.logout}
        </button>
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
                    <span className="order-id">#{order.id}</span>
                    <span className={`order-status status-${order.status}`}>
                      {statusLabels[order.status] || order.status}
                    </span>
                  </div>
                  <span className="order-date">
                    {new Date(order.created_at).toLocaleDateString(
                      lang === 'ar' ? 'ar-SA' : lang === 'fr' ? 'fr-FR' : 'en-US',
                      { year: 'numeric', month: 'short', day: 'numeric' }
                    )}
                  </span>
                </div>
                <div className="order-items">
                  {order.order_items?.map(item => (
                    <div key={item.id} className="order-item">
                      <span>×{item.quantity}</span>
                      <span>${parseFloat(item.price).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <div className="order-total">
                  <span>{t.orderTotal}</span>
                  <span className="total-amount">
                    ${parseFloat(order.total_price).toFixed(2)}
                  </span>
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
