import './Home.css'

export default function Home() {
  return (
    <div className="home-container">
      <div className="hero">
        <h1>مرحباً بك في BagStore</h1>
        <p>أفضل متجر للحقائب والحقائب المدرسية والسفر</p>
        <button className="cta-button">استكشف المنتجات</button>
      </div>
      <div className="features">
        <div className="feature">
          <h3>🎒 منتجات متنوعة</h3>
          <p>حقائب مدرسية وسفر وأكثر</p>
        </div>
        <div className="feature">
          <h3>💰 أسعار منافسة</h3>
          <p>أفضل الأسعار في السوق</p>
        </div>
        <div className="feature">
          <h3>🚚 توصيل سريع</h3>
          <p>توصيل آمن وسريع</p>
        </div>
      </div>
    </div>
  )
}
