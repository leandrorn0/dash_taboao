import { useEffect, useRef, useState } from 'react'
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
  const [view, setView] = useState<'login' | 'recovery'>('login')
  const [isFading, setIsFading] = useState(false)
  const transitionTimer = useRef<number | null>(null)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    return () => {
      if (transitionTimer.current) {
        window.clearTimeout(transitionTimer.current)
      }
    }
  }, [])

  const switchView = (nextView: 'login' | 'recovery') => {
    if (nextView === view) return
    setIsFading(true)
    if (transitionTimer.current) {
      window.clearTimeout(transitionTimer.current)
    }
    transitionTimer.current = window.setTimeout(() => {
      setView(nextView)
      setIsFading(false)
    }, 180)
  }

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
        <div className={`card-body ${isFading ? 'fade' : ''}`}>
          {view === 'login' ? (
            <>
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
                  <button
                    type="button"
                    className="link-primary"
                    onClick={() => switchView('recovery')}
                  >
                    Recuperar senha
                  </button>
                  <button type="submit" className="btn primary">
                    Login
                  </button>
                </div>
              </form>
            </>
          ) : (
            <>
              <div className="login-heading">
                <h1>Recuperar senha</h1>
                <p>Informe seu email para receber o link de redefinição.</p>
              </div>
              <form className="login-form">
                <label className="field">
                  <span>Email</span>
                  <input type="email" name="recoveryEmail" placeholder="nome@empresa.com" />
                </label>
                <div className="form-actions">
                  <button
                    type="button"
                    className="link-primary"
                    onClick={() => switchView('login')}
                  >
                    Voltar ao login
                  </button>
                  <button type="submit" className="btn primary">
                    Enviar link
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </section>
    </main>
  )
}

export default App
