import { useEffect, useRef, useState } from 'react'
import { FiMoon, FiSun } from 'react-icons/fi'
import { BlinkBlur } from 'react-loading-indicators'
import './App.css'

function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') return 'light'
    const stored = localStorage.getItem('theme')
    if (stored === 'light' || stored === 'dark') return stored
    const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches
    return prefersDark ? 'dark' : 'light'
  })
  const [view, setView] = useState<'login' | 'recovery' | 'confirmation'>('login')
  const [isFading, setIsFading] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const transitionTimer = useRef<number | null>(null)
  const loadingTimer = useRef<number | null>(null)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    return () => {
      if (transitionTimer.current) {
        window.clearTimeout(transitionTimer.current)
      }
      if (loadingTimer.current) {
        window.clearTimeout(loadingTimer.current)
      }
    }
  }, [])

  const switchView = (nextView: 'login' | 'recovery' | 'confirmation') => {
    if (nextView === view) return
    if (isLoading) return
    setIsFading(true)
    if (transitionTimer.current) {
      window.clearTimeout(transitionTimer.current)
    }
    transitionTimer.current = window.setTimeout(() => {
      setView(nextView)
      setIsFading(false)
    }, 180)
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (isLoading) return
    setIsLoading(true)
    if (loadingTimer.current) {
      window.clearTimeout(loadingTimer.current)
    }
    loadingTimer.current = window.setTimeout(() => {
      setIsLoading(false)
      if (view === 'recovery') {
        switchView('confirmation')
      }
    }, 1000)
  }

  return (
    <main className="page">
      <div
        className={`page-loading ${isLoading ? 'active' : ''}`}
        aria-hidden={!isLoading}
      >
        <BlinkBlur color="var(--primary)" size="small" aria-label="Carregando" />
      </div>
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
              <form className="login-form" onSubmit={handleSubmit}>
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
                    disabled={isLoading}
                  >
                    Recuperar senha
                  </button>
                  <button type="submit" className="btn primary">
                    Login
                  </button>
                </div>
              </form>
            </>
          ) : view === 'recovery' ? (
            <>
              <div className="login-heading">
                <h1>Recuperar senha</h1>
                <p>Informe seu email para receber o link de redefinição.</p>
              </div>
              <form className="login-form" onSubmit={handleSubmit}>
                <label className="field">
                  <span>Email</span>
                  <input type="email" name="recoveryEmail" placeholder="nome@empresa.com" />
                </label>
                <div className="field field-spacer" aria-hidden="true">
                  <span>Senha</span>
                  <input type="password" placeholder="••••••••" disabled />
                </div>
                <div className="form-actions">
                  <button
                    type="button"
                    className="link-primary"
                    onClick={() => switchView('login')}
                    disabled={isLoading}
                  >
                    Voltar ao login
                  </button>
                  <button type="submit" className="btn primary">
                    Enviar link
                  </button>
                </div>
              </form>
            </>
          ) : (
            <>
              <div className="login-heading">
                <h1>Email enviado</h1>
                <p>Confira sua caixa de entrada para continuar a redefinição.</p>
              </div>
              <form className="login-form">
                <div className="field field-spacer" aria-hidden="true">
                  <span>Email</span>
                  <input type="email" placeholder="nome@empresa.com" disabled />
                </div>
                <div className="field field-spacer" aria-hidden="true">
                  <span>Senha</span>
                  <input type="password" placeholder="••••••••" disabled />
                </div>
                <div className="form-actions center">
                  <button type="button" className="link-primary" onClick={() => switchView('login')}>
                    Voltar ao login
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
