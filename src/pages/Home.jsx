import './Home.css'

export default function Home({ t }) {
  return (
    <div className="home-container">
      <div className="hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1>{t.heroTitle}</h1>
          <p>{t.heroSubtitle}</p>
          <button className="hero-cta">{t.heroCta}</button>
        </div>
      </div>
      <div className="features">
        <div className="feature-card">
          <div className="feature-icon">🎒</div>
          <h3>{t.featProductsTitle}</h3>
          <p>{t.featProductsDesc}</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">💰</div>
          <h3>{t.featPricesTitle}</h3>
          <p>{t.featPricesDesc}</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🚚</div>
          <h3>{t.featDeliveryTitle}</h3>
          <p>{t.featDeliveryDesc}</p>
        </div>
      </div>
    </div>
  )
}
