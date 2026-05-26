import { useState } from 'react'
import { supabase } from '../lib/supabase'
import './Admin.css'

export default function Admin() {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    image_url: '',
    stock: ''
  })
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const { data, error } = await supabase
        .from('products')
        .insert([
          {
            name: formData.name,
            description: formData.description,
            price: parseFloat(formData.price),
            category: formData.category,
            image_url: formData.image_url,
            stock: parseInt(formData.stock)
          }
        ])

      if (error) throw error

      alert('تم إضافة المنتج بنجاح!')
      setFormData({
        name: '',
        description: '',
        price: '',
        category: '',
        image_url: '',
        stock: ''
      })
    } catch (error) {
      console.error('Error adding product:', error)
      alert('حدث خطأ في إضافة المنتج')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="admin-container">
      <h1>لوحة المسؤول</h1>
      <div className="admin-form">
        <h2>إضافة منتج جديد</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="اسم المنتج"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <textarea
            name="description"
            placeholder="وصف المنتج"
            value={formData.description}
            onChange={handleChange}
            required
          />
          <input
            type="number"
            name="price"
            placeholder="السعر"
            value={formData.price}
            onChange={handleChange}
            required
          />
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="">اختر الفئة</option>
            <option value="school">حقيبة مدرسية</option>
            <option value="travel">حقيبة سفر</option>
            <option value="sport">حقيبة رياضية</option>
            <option value="work">حقيبة عمل</option>
          </select>
          <input
            type="url"
            name="image_url"
            placeholder="رابط الصورة"
            value={formData.image_url}
            onChange={handleChange}
            required
          />
          <input
            type="number"
            name="stock"
            placeholder="الكمية المتاحة"
            value={formData.stock}
            onChange={handleChange}
            required
          />
          <button type="submit" disabled={loading}>
            {loading ? 'جاري الإضافة...' : 'إضافة المنتج'}
          </button>
        </form>
      </div>
    </div>
  )
}
