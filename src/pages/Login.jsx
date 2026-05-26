import { useState } from 'react'
import { useAuth } from '../lib/AuthContext'
import { useLang } from '../App'
import './Login.css'

export default function Login() {
  const [mode, setMode] = useState('login')
  const [formData, setFormData] = useState({ email: '', password: '', name: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { signIn, signUp } = useAuth()
  const { t } = useLang()

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      if (mode === 'login') {
        await signIn(formData.email, formData.password)
      } else {
        await signUp(formData.email, formData.password, formData.name)
      }
    } catch (err) {
      setError(mode === 'login' ? t.loginError : t.signupError)
    } finally {
      setLoading(false)
    }
  }

  const switchMode = () => {
    setMode(prev => prev === 'login' ? 'signup' : 'login')
    setError('')
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-header">
          <div className="login-icon">🛍️</div>
          <h1>{mode === 'login' ? t.loginTitle : t.signupTitle}</h1>
        </div>

        <form onSubmit={handleSubmit}>
          {mode === 'signup' && (
            <div className="form-group">
              <label>{t.name}</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder={t.name}
                required
              />
            </div>
          )}

          <div className="form-group">
            <label>{t.email}</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="email@example.com"
              required
            />
          </div>

          <div className="form-group">
            <label>{t.password}</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
              minLength="6"
              required
            />
          </div>

          {error && <div className="login-error">{error}</div>}

          <button
            type="submit"
            className="login-submit"
            disabled={loading}
          >
            {loading ? '...' : (mode === 'login' ? t.loginBtn : t.createAccount)}
          </button>
        </form>

        <div className="login-footer">
          <p>
            {mode === 'login' ? t.noAccount : t.haveAccount}
            {' '}
            <button onClick={switchMode} className="switch-btn">
              {mode === 'login' ? t.createAccount : t.loginBtn}
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}
