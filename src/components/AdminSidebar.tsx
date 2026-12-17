import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import {
  CalendarDays,
  ExternalLink,
  HandHeart,
  Images,
  LayoutDashboard,
  LogOut,
  Newspaper,
} from 'lucide-react'

import { logoutAdmin } from '../services/authService'
import { useAuth } from '../contexts/AuthContext'

const itens = [
  { to: '/admin', label: 'Visão geral', icon: LayoutDashboard, end: true },
  { to: '/admin/noticias', label: 'Notícias', icon: Newspaper },
  { to: '/admin/missas', label: 'Missas', icon: CalendarDays },
  { to: '/admin/doacoes', label: 'Dízimo e Doações', icon: HandHeart },
  { to: '/admin/galeria', label: 'Galeria', icon: Images },
]

type AdminSidebarProps = {
  /** Chamado ao navegar — usado para fechar a gaveta no mobile. */
  onNavigate?: () => void
}

/** Navegação do painel administrativo (conteúdo da barra lateral). */
export default function AdminSidebar({ onNavigate }: AdminSidebarProps) {
  const navigate = useNavigate()
  const { admin } = useAuth()
  const [saindo, setSaindo] = useState(false)
  const [erroSaida, setErroSaida] = useState('')

  const nome = admin?.nome || 'Administrador'
  const iniciais = nome
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((parte) => parte[0]?.toUpperCase())
    .join('')

  async function handleLogout() {
    setSaindo(true)
    setErroSaida('')

    try {
      await logoutAdmin()
      navigate('/admin/login', { replace: true })
    } catch (error) {
      console.error('Erro ao sair:', error)
      setErroSaida('Não foi possível sair. Tente novamente.')
      setSaindo(false)
    }
  }

  return (
    <div className="flex h-full flex-col bg-pine-950 text-white">
      <div className="flex items-center gap-3 border-b border-white/10 px-6 py-6">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/[0.06] ring-1 ring-gold-400/30">
          <img
            src="/images/brasao-paroquia-sm.webp"
            alt=""
            width={40}
            height={40}
            className="h-10 w-10 object-contain"
          />
        </span>
        <div className="min-w-0">
          <p className="font-display text-xl font-semibold leading-none">Santa Luzia</p>
          <p className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-gold-300/80">
            Administração
          </p>
        </div>
      </div>

      <nav aria-label="Painel administrativo" className="scroll-thin flex-1 overflow-y-auto px-4 py-6">
        <p className="px-3 pb-3 text-[10px] font-bold uppercase tracking-[0.22em] text-white/40">
          Menu principal
        </p>
        <ul className="space-y-1">
          {itens.map(({ to, label, icon: Icone, end }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={end}
                onClick={onNavigate}
                className={({ isActive }) =>
                  `group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-white/[0.08] text-white'
                      : 'text-white/65 hover:bg-white/[0.04] hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-full bg-gold-400 transition-opacity ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                    <Icone
                      size={18}
                      aria-hidden="true"
                      className={isActive ? 'text-gold-300' : 'text-white/50 group-hover:text-white/80'}
                    />
                    {label}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="border-t border-white/10 px-4 py-5">
        <div className="mb-4 flex items-center gap-3 px-2">
          <span
            aria-hidden="true"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold-400 text-sm font-bold text-pine-950"
          >
            {iniciais || 'A'}
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{nome}</p>
            <p className="text-xs text-white/50">Administrador</p>
          </div>
        </div>

        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-white/65 transition-colors hover:bg-white/[0.04] hover:text-white"
        >
          <ExternalLink size={17} aria-hidden="true" />
          Ver site
          <span className="sr-only">(abre em nova aba)</span>
        </a>

        <button
          type="button"
          onClick={handleLogout}
          disabled={saindo}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-white/65 transition-colors hover:bg-wine-700/40 hover:text-white disabled:opacity-60"
        >
          <LogOut size={17} aria-hidden="true" />
          {saindo ? 'Saindo...' : 'Sair do painel'}
        </button>

        {erroSaida && (
          <p role="alert" className="mt-2 px-3 text-xs text-[#f3b7bd]">
            {erroSaida}
          </p>
        )}
      </div>
    </div>
  )
}
