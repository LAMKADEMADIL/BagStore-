import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import './Products.css'

export default function Products() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')

      if (error) throw error
      setProducts(data)
    } catch (error) {
      console.error('Error fetching products:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <div className="loading">جاري التحميل...</div>

  return (
    <div className="products-container">
      <h1>المنتجات</h1>
      <div className="products-grid">
        {products.length > 0 ? (
          products.map(product => (
            <div key={product.id} className="product-card">
              <img src={product.image_url} alt={product.name} />
              <h3>{product.name}</h3>
              <p className="category">{product.category}</p>
              <p className="description">{product.description}</p>
              <p className="price">{product.price} دينار</p>
              <p className="stock">المتوفر: {product.stock}</p>
              <button className="add-to-cart">أضف إلى السلة</button>
            </div>
          ))
        ) : (
          <p>لا توجد منتجات</p>
        )}
      </div>
    </div>
  )
}
