import { useState, createContext, useContext, useEffect } from 'react'
import Home from './pages/Home'
import Products from './pages/Products'
import Admin from './pages/Admin'
import { translations } from './lib/translations'
import './App.css'

const LangContext = createContext()

export const useLang = () => useContext(LangContext)

export default function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [lang, setLang] = useState('ar')

  useEffect(() => {
    document.body.dir = lang === 'ar' ? 'rtl' : 'ltr'
    document.body.lang = lang
  }, [lang])

  const t = translations[lang]

  const renderPage = () => {
    switch (currentPage) {
      case 'products':
        return <Products lang={lang} t={t} />
      case 'admin':
        return <Admin lang={lang} t={t} />
      case 'home':
      default:
        return <Home lang={lang} t={t} />
    }
  }

  const languages = [
    { code: 'ar', label: 'العربية' },
    { code: 'en', label: 'EN' },
    { code: 'fr', label: 'FR' }
  ]

  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      <div className="app">
        <nav className="navbar">
          <div className="navbar-brand">{t.brand}</div>
          <div className="navbar-center">
            <button
              onClick={() => setCurrentPage('home')}
              className={currentPage === 'home' ? 'active' : ''}
            >
              {t.home}
            </button>
            <button
              onClick={() => setCurrentPage('products')}
              className={currentPage === 'products' ? 'active' : ''}
            >
              {t.products}
            </button>
            <button
              onClick={() => setCurrentPage('admin')}
              className={currentPage === 'admin' ? 'active' : ''}
            >
              {t.admin}
            </button>
          </div>
          <div className="navbar-actions">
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
  )
}
