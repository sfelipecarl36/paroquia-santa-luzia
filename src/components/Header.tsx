
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import {
  Menu,
  X,
  Heart,
  ChevronRight,
  Cross,
  ArrowUpRight,
} from 'lucide-react'

const links = [
  { label: 'Início', path: '/' },
  { label: 'A Paróquia', path: '/paroquia' },
  { label: 'Notícias', path: '/noticias' },
  { label: 'Missas', path: '/missas' },
  { label: 'Dízimo e Doações', path: '/doacoes' },
  { label: 'Pastorais', path: '/pastorais' },
  { label: 'Galeria', path: '/galeria' },
  { label: 'Contato', path: '/contato' },
]

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-[#e9e2d2] bg-[#fffdf8]/95 shadow-[0_5px_25px_rgba(23,61,43,0.06)] backdrop-blur-xl">
      <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#173d2b] via-[#d9c58a] to-[#173d2b]" />

      <div className="mx-auto flex min-h-[88px] max-w-[1440px] items-center justify-between gap-5 px-5 py-3 sm:px-8 lg:px-10">
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="group flex min-w-0 items-center gap-3"
        >
          <div className="relative flex h-[76px] w-[76px] shrink-0 items-center justify-center transition duration-300 group-hover:-translate-y-0.5 sm:h-[86px] sm:w-[86px]">
            <img
              src="/images/brasao-paroquia.png"
              alt="Brasão da Paróquia Santa Luzia do Bom Futuro"
              className="h-full w-full object-contain drop-shadow-[0_3px_5px_rgba(23,61,43,0.15)]"
            />
          </div>

          <div className="min-w-0 leading-none">
            <span className="block text-[9px] font-bold uppercase tracking-[0.32em] text-[#9b7842] sm:text-[10px]">
              Arquidiocese de Belém
            </span>

            <span className="mt-1.5 block truncate font-serif text-[22px] font-bold tracking-tight text-[#173d2b] sm:text-[27px]">
              Santa Luzia
            </span>

            <span className="mt-1 block text-[9px] font-bold uppercase tracking-[0.25em] text-[#315b40] sm:text-[10px]">
              Paróquia do Bom Futuro
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-0.5 xl:flex">
          {links.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `relative rounded-full px-3 py-3 text-[12px] font-semibold transition-all duration-300 ${isActive
                  ? 'bg-[#173d2b]/[0.07] text-[#173d2b]'
                  : 'text-[#626b62] hover:bg-[#173d2b]/[0.05] hover:text-[#173d2b]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#b89555]" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-3 xl:flex">
          <Link
            to="/doacoes"
            className="group inline-flex items-center gap-2 rounded-full bg-[#173d2b] px-5 py-3 text-xs font-bold !text-white shadow-md shadow-[#173d2b]/15 transition duration-300 hover:-translate-y-0.5 hover:bg-[#244f39] hover:shadow-lg"
            style={{ color: '#ffffff' }}
          >
            <Heart
              size={15}
              className="text-[#e8d8a8] transition group-hover:scale-110"
            />
            <span className="!text-white" style={{ color: '#ffffff' }}>
              Contribua
            </span>
            <ArrowUpRight
              size={14}
              className="!text-white opacity-80"
            />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#e9e2d2] bg-white text-[#173d2b] shadow-sm transition hover:border-[#d9c58a] hover:bg-[#f7f5ee] xl:hidden"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      {open && (
        <div className="absolute inset-x-0 top-full border-t border-[#e9e2d2] bg-[#fffdf8] px-5 pb-6 pt-4 shadow-[0_20px_30px_rgba(23,61,43,0.12)] xl:hidden">
          <div className="mx-auto max-w-2xl">
            <div className="mb-4 flex items-center gap-3 rounded-2xl border border-[#e9e2d2] bg-white p-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#edf3ed] text-[#315b40]">
                <Cross size={22} />
              </div>

              <div>
                <span className="block text-[9px] font-bold uppercase tracking-[0.25em] text-[#9b7842]">
                  Seja bem-vindo
                </span>
                <span className="mt-1 block font-serif text-lg font-semibold text-[#173d2b]">
                  Nossa comunidade
                </span>
              </div>
            </div>

            <nav id="mobile-navigation" className="grid gap-1">
              {links.map((item, index) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center justify-between rounded-xl px-4 py-3.5 text-sm transition ${isActive
                      ? 'bg-[#173d2b] !text-white font-semibold'
                      : 'text-[#315b40] hover:bg-[#edf3ed]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span className="flex items-center gap-3">
                        <span
                          className={`w-5 text-[10px] font-bold ${isActive ? '!text-[#e8d8a8]' : 'text-[#b89555]'
                            }`}
                        >
                          {String(index + 1).padStart(2, '0')}
                        </span>

                        <span
                          className={isActive ? '!text-white' : ''}
                          style={isActive ? { color: '#ffffff' } : undefined}
                        >
                          {item.label}
                        </span>
                      </span>

                      <ChevronRight
                        size={17}
                        className={
                          isActive
                            ? '!text-[#e8d8a8]'
                            : 'text-[#315b40] opacity-50'
                        }
                      />
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            <Link
              to="/doacoes"
              onClick={() => setOpen(false)}
              className="mt-4 flex items-center justify-center gap-3 rounded-xl bg-[#d9c58a] px-5 py-4 text-sm font-bold text-[#173d2b] shadow-sm transition hover:bg-[#ead9a7]"
            >
              <Heart size={17} />
              Contribua com nossa missão
              <ArrowUpRight size={16} />
            </Link>

            <p className="mt-5 pt-2 text-center font-serif text-xs italic text-[#9b7842]">
              Fé que acolhe, esperança que une e amor que transforma.
            </p>
          </div>
        </div>
      )}
    </header>
  )
}
