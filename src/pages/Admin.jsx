import { useState } from 'react'
import { useAuth } from '../lib/AuthContext'
import { useLang } from '../App'
import './Admin.css'

export default function Admin() {
  const [formData, setFormData] = useState({
    name: '', description: '', price: '', category: '', image_url: '', stock: ''
  })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState(null)
  const { user } = useAuth()
  const { t } = useLang()

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
    setMessage(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage(null)

    try {
      const saved = localStorage.getItem('bagstore_products')
      const products = saved ? JSON.parse(saved) : []

      const newProduct = {
        id: Date.now().toString(),
        name: formData.name,
        description: formData.description,
        price: parseFloat(formData.price),
        category: formData.category,
        image_url: formData.image_url,
        stock: parseInt(formData.stock)
      }

      products.unshift(newProduct)
      localStorage.setItem('bagstore_products', JSON.stringify(products))

      setMessage({ type: 'success', text: t.addSuccess })
      setFormData({ name: '', description: '', price: '', category: '', image_url: '', stock: '' })
    } catch (error) {
      console.error('Error adding product:', error)
      setMessage({ type: 'error', text: t.addError })
    } finally {
      setLoading(false)
    }
  }

  if (!user) {
    return (
      <div className="admin-page">
        <div className="admin-header">
          <h1>{t.adminTitle}</h1>
          <p>{t.login}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="admin-page">
      <div className="admin-header">
        <h1>{t.adminTitle}</h1>
        <p>{t.addProductTitle}</p>
      </div>

      <div className="admin-card">
        {message && (
          <div className={`admin-message ${message.type}`}>{message.text}</div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>{t.productName}</label>
            <input type="text" name="name" placeholder={t.productName} value={formData.name} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>{t.productDesc}</label>
            <textarea name="description" placeholder={t.productDesc} value={formData.description} onChange={handleChange} required />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>{t.productPrice}</label>
              <input type="number" name="price" placeholder="0.00" step="0.01" min="0" value={formData.price} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>{t.productStock}</label>
              <input type="number" name="stock" placeholder="0" min="0" value={formData.stock} onChange={handleChange} required />
            </div>
          </div>

          <div className="form-group">
            <label>{t.productCategory}</label>
            <select name="category" value={formData.category} onChange={handleChange} required>
              <option value="">{t.productCategory}</option>
              <option value="school">{t.school}</option>
              <option value="travel">{t.travel}</option>
              <option value="sport">{t.sport}</option>
              <option value="work">{t.work}</option>
            </select>
          </div>

          <div className="form-group">
            <label>{t.productImage}</label>
            <input type="url" name="image_url" placeholder="https://example.com/image.jpg" value={formData.image_url} onChange={handleChange} required />
          </div>

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? <span className="btn-loading"><span className="btn-spinner"></span>{t.adding}</span> : t.addProductBtn}
          </button>
        </form>
      </div>
    </div>
  )
}
