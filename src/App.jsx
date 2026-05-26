import { useState, createContext, useContext, useEffect } from 'react'
import AuthProvider, { useAuth } from './lib/AuthContext'
import CartProvider, { useCart } from './lib/CartContext'
import NavigateContext from './hooks/useNavigate'
import Home from './pages/Home'
import Products from './pages/Products'
import Admin from './pages/Admin'
import Login from './pages/Login'
import Cart from './pages/Cart'
import Dashboard from './pages/Dashboard'
import { translations } from './lib/translations'
import './App.css'

const LangContext = createContext()

export const useLang = () => useContext(LangContext)

function AppContent() {
  const [currentPage, setCurrentPage] = useState('home')
  const [lang, setLang] = useState('ar')
  const { user } = useAuth()
  const { totalItems } = useCart()

  useEffect(() => {
    document.body.dir = lang === 'ar' ? 'rtl' : 'ltr'
    document.body.lang = lang
  }, [lang])

  const t = translations[lang]

  const setPage = (page) => setCurrentPage(page)

  const renderPage = () => {
    switch (currentPage) {
      case 'products': return <Products lang={lang} t={t} />
      case 'admin': return <Admin lang={lang} t={t} />
      case 'login': return <Login />
      case 'cart': return <Cart />
      case 'dashboard': return <Dashboard />
      case 'home':
      default: return <Home lang={lang} t={t} />
    }
  }

  const languages = [
    { code: 'ar', label: 'العربية' },
    { code: 'en', label: 'EN' },
    { code: 'fr', label: 'FR' }
  ]

  return (
    <NavigateContext.Provider value={{ setPage, currentPage }}>
      <LangContext.Provider value={{ lang, setLang, t }}>
        <div className="app">
          <nav className="navbar">
            <div className="navbar-brand" onClick={() => setPage('home')} style={{ cursor: 'pointer' }}>
              🛍️ BagStore
            </div>
            <div className="navbar-center">
              <button onClick={() => setPage('home')} className={currentPage === 'home' ? 'active' : ''}>
                {t.home}
              </button>
              <button onClick={() => setPage('products')} className={currentPage === 'products' ? 'active' : ''}>
                {t.products}
              </button>
              {user && (
                <button onClick={() => setPage('dashboard')} className={currentPage === 'dashboard' ? 'active' : ''}>
                  {t.dashboard}
                </button>
              )}
              {user && (
                <button onClick={() => setPage('admin')} className={currentPage === 'admin' ? 'active' : ''}>
                  {t.admin}
                </button>
              )}
            </div>
            <div className="navbar-actions">
              <button className="cart-icon-btn" onClick={() => setPage('cart')}>
                🛒
                {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
              </button>
              {user ? (
                <button className="user-btn" onClick={() => setPage('dashboard')}>
                  👤
                </button>
              ) : (
                <button className="login-btn-nav" onClick={() => setPage('login')}>
                  {t.login}
                </button>
              )}
              <div className="lang-selector">
                {languages.map(l => (
                  <button
                    key={l.code}
                    className={`lang-btn ${lang === l.code ? 'active-lang' : ''}`}
                    onClick={() => setLang(l.code)}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </div>
          </nav>
          <main className="main-content">
            {renderPage()}
          </main>
          <footer className="footer">
            <p>{t.footer}</p>
          </footer>
        </div>
      </LangContext.Provider>
    </NavigateContext.Provider>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </AuthProvider>
  )
}
