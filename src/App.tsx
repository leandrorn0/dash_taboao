import { useEffect, useState } from 'react'
import { FiMoon, FiSun } from 'react-icons/fi'
import './App.css'

function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') return 'light'
    const stored = localStorage.getItem('theme')
    if (stored === 'light' || stored === 'dark') return stored
    const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches
    return prefersDark ? 'dark' : 'light'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  return (
    <main className="page">
      <button
        type="button"
        className="theme-toggle"
        onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        aria-label="Alternar tema"
      >
        <span className="theme-icon" aria-hidden="true">
          <FiSun />
        </span>
        <span className="theme-icon" aria-hidden="true">
          <FiMoon />
        </span>
        <span className="theme-knob" aria-hidden="true" />
      </button>
      <section className="login-card" aria-label="Painel de login">
        <div className="logo-wrap">
          <img
            src={theme === 'dark' ? '/logo_dark.png' : '/logo_day.png'}
            alt="HD OSS Panel"
          />
        </div>
        <div className="login-heading">
          <h1>Entrar</h1>
          <p>Acesse o painel para continuar.</p>
        </div>
        <form className="login-form">
          <label className="field">
            <span>Email</span>
            <input type="email" name="email" placeholder="nome@empresa.com" />
          </label>
          <label className="field">
            <span>Senha</span>
            <input type="password" name="password" placeholder="••••••••" />
          </label>
          <div className="form-actions">
            <a href="#" className="link-primary">
              Recuperar senha
            </a>
            <button type="submit" className="btn primary">
              Login
            </button>
          </div>
        </form>
      </section>
    </main>
  )
}

export default App
