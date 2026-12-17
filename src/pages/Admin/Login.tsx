import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { ArrowLeft, Eye, EyeOff, LockKeyhole, Mail } from 'lucide-react'

import { loginAdmin } from '../../services/authService'
import { useAuth } from '../../contexts/AuthContext'
import SEO from '../../components/SEO'
import Alert from '../../components/ui/Alert'
import { LoadingState } from '../../components/ui/States'
import { site } from '../../config/site'

const ANO = new Date().getFullYear()

export default function Login() {
  const navigate = useNavigate()
  const { user, isAdmin, loading } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  if (loading) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-[#f6f4ee]">
        <LoadingState />
      </div>
    )
  }

  if (user && isAdmin) {
    return <Navigate to="/admin" replace />
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    setSubmitting(true)

    try {
      await loginAdmin(email, password)
      navigate('/admin', { replace: true })
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Não foi possível realizar o acesso.'
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="grid min-h-dvh bg-ivory lg:grid-cols-[1.05fr_1fr]">
      <SEO title="Acesso ao painel" description="Acesso restrito à administração paroquial." noindex />

      {/* Painel institucional */}
      <section
        aria-hidden="true"
        className="relative hidden overflow-hidden bg-pine-950 text-white lg:flex lg:flex-col lg:justify-between lg:p-14"
      >
        <img
          src="/images/interiorigreja-1024.webp"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-[0.18]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-pine-950 via-pine-950/70 to-pine-950/30" />
        <svg
          className="absolute -right-24 bottom-0 h-[78%] text-gold-400/15"
          viewBox="0 0 300 420"
          fill="none"
        >
          <path d="M10 420V150a140 140 0 0 1 280 0v270" stroke="currentColor" strokeWidth="1.2" />
          <path d="M50 420V165a100 100 0 0 1 200 0v255" stroke="currentColor" strokeWidth="1.2" />
        </svg>

        <div className="relative flex items-center gap-4">
          <img
            src="/images/brasao-paroquia-sm.webp"
            alt=""
            width={56}
            height={56}
            className="h-14 w-14 object-contain"
          />
          <div>
            <p className="font-display text-2xl font-semibold leading-none">Santa Luzia</p>
            <p className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-gold-300/80">
              Paróquia do Bom Futuro
            </p>
          </div>
        </div>

        <div className="relative max-w-md">
          <span className="block h-px w-14 bg-gold-400" />
          <p className="mt-8 font-display text-[44px] font-medium leading-[1.05]">
            Servir à comunidade
            <em className="block text-gold-300">também é missão.</em>
          </p>
          <p className="mt-6 text-sm leading-7 text-white/60">
            Notícias, horários de missas, galeria e contribuições — tudo o que
            o site da paróquia comunica passa por aqui.
          </p>
        </div>

        <p className="relative text-xs text-white/40">{site.arquidiocese}</p>
      </section>

      {/* Formulário */}
      <section className="flex flex-col px-5 py-8 sm:px-10">
        <Link
          to="/"
          className="inline-flex items-center gap-2 self-start text-sm font-medium text-ink-mute transition-colors hover:text-pine-800"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Voltar ao site
        </Link>

        <div className="mx-auto flex w-full max-w-[400px] flex-1 flex-col justify-center py-12">
          <img
            src="/images/brasao-paroquia-sm.webp"
            alt="Brasão da Paróquia Santa Luzia"
            width={64}
            height={64}
            className="mb-8 h-16 w-16 object-contain lg:hidden"
          />

          <p className="eyebrow">Painel administrativo</p>
          <h1 className="display display-md mt-3">Bem-vindo de volta.</h1>
          <p className="mt-3 text-[15px] leading-7 text-ink-mute">
            Acesse o painel administrativo da nossa paróquia.
          </p>

          <form onSubmit={handleSubmit} className="mt-10 space-y-5">
            <div className="field">
              <label htmlFor="email" className="label">E-mail</label>
              <div className="input-group">
                <Mail size={17} aria-hidden="true" />
                <input
                  id="email"
                  type="email"
                  className="input"
                  placeholder="Seu e-mail administrativo"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="username"
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor="password" className="label">Senha</label>
              <div className="input-group">
                <LockKeyhole size={17} aria-hidden="true" />
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  className="input pr-12"
                  placeholder="Digite sua senha"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                  aria-pressed={showPassword}
                  className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-md text-ink-mute transition-colors hover:bg-parchment hover:text-ink"
                >
                  {showPassword ? <EyeOff size={17} aria-hidden="true" /> : <Eye size={17} aria-hidden="true" />}
                </button>
              </div>
            </div>

            {error && <Alert tone="error">{error}</Alert>}

            <button type="submit" className="btn btn-lg btn-block" disabled={submitting}>
              {submitting && (
                <span className="spinner h-4 w-4 border-white/40 border-t-white" aria-hidden="true" />
              )}
              {submitting ? 'Verificando acesso...' : 'Entrar no painel'}
            </button>
          </form>

          <p className="mt-8 flex items-center gap-2 text-xs text-ink-mute">
            <LockKeyhole size={13} aria-hidden="true" />
            Acesso restrito à administração paroquial
          </p>
        </div>

        <p className="text-center text-xs text-ink-mute">
          © {ANO} {site.nome}
        </p>
      </section>
    </main>
  )
}
