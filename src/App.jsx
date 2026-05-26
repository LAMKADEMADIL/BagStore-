import { useState } from 'react'
import Home from './pages/Home'
import Products from './pages/Products'
import Admin from './pages/Admin'
import './App.css'

export default function App() {
  const [currentPage, setCurrentPage] = useState('home')

  const renderPage = () => {
    switch (currentPage) {
      case 'products':
        return <Products />
      case 'admin':
        return <Admin />
      case 'home':
      default:
        return <Home />
    }
  }

  return (
    <div className="app">
      <nav className="navbar">
        <div className="navbar-brand">🛍️ BagStore</div>
        <div className="navbar-links">
          <button 
            onClick={() => setCurrentPage('home')}
            className={currentPage === 'home' ? 'active' : ''}
          >
            الرئيسية
          </button>
          <button 
            onClick={() => setCurrentPage('products')}
            className={currentPage === 'products' ? 'active' : ''}
          >
            المنتجات
          </button>
          <button 
            onClick={() => setCurrentPage('admin')}
            className={currentPage === 'admin' ? 'active' : ''}
          >
            لوحة المسؤول
          </button>
        </div>
      </nav>
      <main className="main-content">
        {renderPage()}
      </main>
      <footer className="footer">
        <p>&copy; 2024 BagStore. جميع الحقوق محفوظة.</p>
      </footer>
    </div>
  )
}
