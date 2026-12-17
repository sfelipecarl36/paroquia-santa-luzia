import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Menu, X } from 'lucide-react'

import AdminSidebar from '../AdminSidebar'
import SEO from '../SEO'
import { useFocusTrap } from '../../hooks/useFocusTrap'
import { useScrollLock } from '../../hooks/useScrollLock'

type AdminLayoutProps = {
  eyebrow: string
  title: string
  description?: string
  /** Ações principais exibidas à direita do título. */
  actions?: ReactNode
  /** Link de retorno exibido acima do título. */
  back?: { to: string; label: string }
  children: ReactNode
}

/** Estrutura das telas do painel: barra lateral fixa (desktop) ou gaveta (mobile). */
export default function AdminLayout({
  eyebrow,
  title,
  description,
  actions,
  back,
  children,
}: AdminLayoutProps) {
  const [aberto, setAberto] = useState(false)
  const gavetaRef = useRef<HTMLDivElement>(null)

  useScrollLock(aberto)
  useFocusTrap(aberto, gavetaRef, () => setAberto(false))

  // Fecha a gaveta ao chegar ao breakpoint desktop (a navegação fecha via onNavigate).
  useEffect(() => {
    const consulta = window.matchMedia('(min-width: 1024px)')
    const fechar = () => consulta.matches && setAberto(false)
    consulta.addEventListener('change', fechar)
    return () => consulta.removeEventListener('change', fechar)
  }, [])

  return (
    <div className="min-h-dvh bg-[#f6f4ee] text-ink">
      <SEO title={`${title} · Painel`} description="Painel administrativo da paróquia." noindex />

      <a
        href="#conteudo-admin"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:shadow-lift"
      >
        Pular para o conteúdo
      </a>

      {/* Barra lateral fixa (desktop) */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[272px] lg:block">
        <AdminSidebar />
      </aside>

      {/* Barra superior (mobile) */}
      <div className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-white/10 bg-pine-950 px-4 py-3 text-white lg:hidden">
        <Link to="/admin" className="flex items-center gap-3">
          <img
            src="/images/brasao-paroquia-sm.webp"
            alt=""
            width={32}
            height={32}
            className="h-8 w-8 object-contain"
          />
          <span className="font-display text-lg font-semibold leading-none">
            Santa Luzia
            <span className="ml-2 align-middle text-[10px] font-sans font-bold uppercase tracking-[0.18em] text-gold-300/80">
              Admin
            </span>
          </span>
        </Link>
        <button
          type="button"
          onClick={() => setAberto(true)}
          aria-expanded={aberto}
          aria-controls="admin-gaveta"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 transition-colors hover:bg-white/10"
        >
          <Menu size={19} aria-hidden="true" />
          <span className="sr-only">Abrir menu do painel</span>
        </button>
      </div>

      {/* Gaveta (mobile) */}
      <div
        className={`fixed inset-0 z-50 lg:hidden ${aberto ? '' : 'pointer-events-none'}`}
        aria-hidden={!aberto}
        inert={!aberto}
      >
        <div
          className={`absolute inset-0 bg-pine-950/50 backdrop-blur-[2px] transition-opacity duration-300 ${
            aberto ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setAberto(false)}
        />
        <div
          ref={gavetaRef}
          id="admin-gaveta"
          role="dialog"
          aria-modal="true"
          aria-label="Menu do painel"
          className={`absolute inset-y-0 left-0 w-[min(300px,86vw)] shadow-deep transition-transform duration-300 ease-out-expo ${
            aberto ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <AdminSidebar onNavigate={() => setAberto(false)} />
          <button
            type="button"
            onClick={() => setAberto(false)}
            className="absolute right-3 top-6 flex h-9 w-9 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white"
            aria-label="Fechar menu"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="lg:pl-[272px]">
        <main id="conteudo-admin" className="mx-auto w-full max-w-[1240px] px-4 pb-20 pt-8 sm:px-6 lg:px-10 lg:pt-12">
          <header className="mb-8 flex flex-col gap-5 border-b border-sand pb-8 md:flex-row md:items-end md:justify-between">
            <div className="min-w-0">
              {back && (
                <Link
                  to={back.to}
                  className="mb-4 flex w-fit items-center gap-2 text-sm font-medium text-ink-mute transition-colors hover:text-pine-800"
                >
                  <ArrowLeft size={16} aria-hidden="true" />
                  {back.label}
                </Link>
              )}
              <p className="eyebrow">{eyebrow}</p>
              <h1 className="display display-md mt-3">{title}</h1>
              {description && (
                <p className="mt-3 max-w-2xl text-[15px] leading-7 text-ink-mute">{description}</p>
              )}
            </div>
            {actions && <div className="flex flex-wrap items-center gap-3">{actions}</div>}
          </header>

          {children}
        </main>
      </div>
    </div>
  )
}
