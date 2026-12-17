import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link, NavLink } from 'react-router-dom'
import { siInstagram, siFacebook, siWhatsapp } from 'simple-icons'
import {
  Menu,
  X,
  Heart,
  ChevronRight,
  ArrowUpRight,
} from 'lucide-react'

const links = [
  { label: 'Início', path: '/' },
  { label: 'Paróquia', path: '/paroquia' },
  { label: 'Notícias', path: '/noticias' },
  { label: 'Missas', path: '/missas' },
  { label: 'Dízimo & Doações', path: '/doacoes' },
  { label: 'Pastorais', path: '/pastorais' },
  { label: 'Galeria', path: '/galeria' },
  { label: 'Contato', path: '/contato' },
]

type HeaderTheme = 'verde' | 'vermelho'

function BrandIcon({ path, label }: { path: string; label: string }) {
  return (
    <svg
      role="img"
      aria-label={label}
      viewBox="0 0 24 24"
      className="h-[17px] w-[17px] fill-current"
    >
      <path d={path} />
    </svg>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const [headerHeight, setHeaderHeight] = useState(0)
  const [theme] = useState<HeaderTheme>(() =>
    Math.random() < 0.5 ? 'verde' : 'vermelho',
  )

  const headerRef = useRef<HTMLElement | null>(null)
  const menuContentRef = useRef<HTMLDivElement | null>(null)

  const isRed = theme === 'vermelho'
  const headerColor = isRed ? '#7f000e' : '#173d2b'
  const shadowColor = isRed
    ? '0 8px 30px rgba(72, 0, 10, 0.22)'
    : '0 8px 30px rgba(12, 42, 28, 0.22)'


  useLayoutEffect(() => {
    const header = headerRef.current
    if (!header) return

    const atualizarAltura = () => {
      setHeaderHeight(header.getBoundingClientRect().height)
    }

    atualizarAltura()

    const observer = new ResizeObserver(atualizarAltura)
    observer.observe(header)

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return

    const fecharComEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('keydown', fecharComEscape)
    return () => document.removeEventListener('keydown', fecharComEscape)
  }, [open])

  useEffect(() => {
    if (open && menuContentRef.current) {
      menuContentRef.current.scrollTo({
        top: 0,
        left: 0,
        behavior: 'auto',
      })
    }
  }, [open])

  const socialClass =
    'flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/[0.07] text-white transition duration-300 hover:-translate-y-1 hover:border-[#d9c58a] hover:bg-[#d9c58a] hover:text-[#173d2b]'

  return (
    <>
      <div className="sticky top-0 z-[100]">
        <header
          ref={headerRef}
          className="relative z-50 border-b border-white/10 text-white backdrop-blur-xl transition-colors duration-500"
          style={{
            backgroundColor: headerColor,
            boxShadow: shadowColor,
          }}
        >
          <div
            className="absolute inset-x-0 top-0 h-[3px]"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, #d9c58a 22%, #fff1c4 50%, #d9c58a 78%, transparent 100%)',
            }}
          />

          <div className="mx-auto flex min-h-[116px] max-w-[1600px] items-center justify-between gap-2 px-3 py-2.5 sm:min-h-[92px] sm:gap-4 sm:px-7 sm:py-3 lg:px-9">
            <Link
              to="/"
              onClick={() => setOpen(false)}
              className="group flex min-w-0 shrink items-center gap-2 sm:shrink-0 sm:gap-3"
            >
              <div className="relative flex h-[88px] w-[88px] shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 p-1.5 shadow-inner transition duration-500 group-hover:-translate-y-0.5 group-hover:rotate-2 lg:h-[96px] lg:w-[96px] lg:p-1.5">
                <img
                  src="/images/brasao-paroquia.png"
                  alt="Brasão da Paróquia Santa Luzia do Bom Futuro"
                  className="block h-full w-full object-contain object-center drop-shadow-[0_3px_7px_rgba(0,0,0,0.25)]"
                />
              </div>

              <div className="min-w-0">
                <span className="block truncate font-serif text-[22px] font-semibold leading-none tracking-tight !text-white transition-colors duration-300 group-hover:!text-[#f4e4b7] sm:text-[28px]">
                  Santa Luzia
                </span>
                <span className="mt-2 block truncate text-[8px] font-bold uppercase leading-[1.4] tracking-[0.14em] !text-white/90 sm:mt-2 sm:text-[9px] sm:tracking-[0.25em]">
                  Paróquia do Bom Futuro
                </span>
                <span className="mt-0.5 block truncate text-[8px] font-semibold uppercase leading-[1.4] tracking-[0.14em] !text-[#f0dfad] sm:text-[9px] sm:tracking-[0.28em]">
                  Arquidiocese de Belém
                </span>
              </div>
            </Link>

            <nav className="hidden items-center gap-0.5 2xl:flex">
              {links.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `relative rounded-full px-3 py-3 text-[11px] font-semibold transition-all duration-300 ${
                      isActive
                        ? 'bg-white !text-[#173d2b] shadow-sm'
                        : 'text-white/80 hover:bg-white/10 hover:text-white'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {item.label}
                      {isActive && (
                        <span className="absolute -bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#d9c58a]" />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            <div className="hidden shrink-0 items-center gap-3 xl:flex">
              <Link
                to="/doacoes"
                className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.07] px-4 py-3 text-xs font-semibold text-white transition duration-300 hover:-translate-y-1 hover:border-[#d9c58a] hover:bg-[#d9c58a] hover:text-[#173d2b]"
              >
                <Heart
                  size={15}
                  className="transition group-hover:scale-110"
                />
                <span>Contribua</span>
                <ArrowUpRight size={14} className="opacity-70" />
              </Link>

              <div className="flex items-center gap-1.5 border-l border-white/20 pl-3">
                <a
                  href="https://www.instagram.com/paroquiasantaluziabomfuturo/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram da paróquia"
                  className={socialClass}
                >
                  <BrandIcon path={siInstagram.path} label="Instagram" />
                </a>
                <a
                  href="https://www.facebook.com/profile.php?id=61554055960689"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook da paróquia"
                  className={socialClass}
                >
                  <BrandIcon path={siFacebook.path} label="Facebook" />
                </a>
                <a
                  href="https://wa.me/5591983794121"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp da paróquia"
                  className={socialClass}
                >
                  <BrandIcon path={siWhatsapp.path} label="WhatsApp" />
                </a>
              </div>
            </div>

            <div className="ml-auto flex shrink-0 items-center gap-2 xl:hidden">

              <button
                type="button"
                onClick={() => setOpen((current) => !current)}
                className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/[0.08] text-white shadow-sm transition-all duration-300 hover:bg-white/15 ${
                  open ? 'rotate-90 border-[#d9c58a]' : ''
                }`}
                aria-label={open ? 'Fechar menu' : 'Abrir menu'}
                aria-expanded={open}
                aria-controls="mobile-navigation"
              >
                <span
                  className={`transition-all duration-300 ${
                    open
                      ? 'rotate-90 scale-0 opacity-0'
                      : 'rotate-0 scale-100 opacity-100'
                  }`}
                >
                  <Menu size={23} />
                </span>
                <span
                  className={`absolute transition-all duration-300 ${
                    open
                      ? 'rotate-0 scale-100 opacity-100'
                      : '-rotate-90 scale-0 opacity-0'
                  }`}
                >
                  <X size={23} />
                </span>
              </button>
            </div>
          </div>
        </header>

        <div
          className={`absolute inset-x-0 top-full z-[110] overflow-hidden border-t border-[#e9e2d2] bg-[#fffdf8] shadow-[0_20px_30px_rgba(23,61,43,0.16)] transition-[max-height,opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] xl:hidden ${
            open
              ? 'translate-y-0 opacity-100'
              : 'pointer-events-none -translate-y-3 opacity-0'
          }`}
          style={{
            maxHeight: open
              ? `calc(100dvh - ${headerHeight}px)`
              : '0px',
          }}
          aria-hidden={!open}
        >
          <div
            ref={menuContentRef}
            className="overflow-y-auto overscroll-contain px-5 pb-7 pt-5"
            style={{ maxHeight: `calc(100dvh - ${headerHeight}px)` }}
          >
            <div className="mx-auto max-w-2xl">
              <div className="mb-5 flex items-center gap-3 border-b border-[#e9e2d2] pb-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d9c58a]/50 bg-[#f5f0e4]">
                  <Heart size={19} className="text-[#9b7842]" />
                </div>
                <div>
                  <p className="font-serif text-lg font-semibold text-[#173d2b]">
                    Seja bem-vindo!
                  </p>
                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9b7842]">
                    Paróquia Santa Luzia
                  </p>
                </div>
              </div>

              <nav id="mobile-navigation" className="grid gap-1">
                {links.map((item, index) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === '/'}
                    tabIndex={open ? 0 : -1}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `group flex items-center justify-between rounded-xl px-4 py-3.5 text-sm transition-all duration-300 ${
                        isActive
                          ? `${isRed ? 'bg-[#7f000e] shadow-[#7f000e]/15' : 'bg-[#173d2b] shadow-[#173d2b]/10'} font-semibold !text-white shadow-md`
                          : '!text-[#24352b] hover:translate-x-1 hover:bg-[#edf3ed]'
                      }`
                    }
                    style={{
                      transitionDelay: open ? `${index * 45}ms` : '0ms',
                      opacity: open ? 1 : 0,
                      transform: open
                        ? 'translateX(0)'
                        : 'translateX(-12px)',
                    }}
                  >
                    {({ isActive }) => (
                      <>
                        <span className="flex items-center gap-3" style={{ color: isActive ? "#ffffff" : "#24352b" }}>
                          <span
                            className={`w-5 text-[10px] font-bold ${
                              isActive ? 'text-[#e8d8a8]' : 'text-[#b89555]'
                            }`}
                          >
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <span>{item.label}</span>
                        </span>
                        <ChevronRight
                          size={17}
                          style={{ color: isActive ? "#e8d8a8" : "#315b40" }}
                          className={`transition-all duration-300 group-hover:translate-x-1 ${
                            isActive
                              ? 'text-[#e8d8a8]'
                              : 'text-[#315b40] opacity-50'
                          }`}
                        />
                      </>
                    )}
                  </NavLink>
                ))}
              </nav>

              <Link
                to="/doacoes"
                tabIndex={open ? 0 : -1}
                onClick={() => setOpen(false)}
                className="mt-4 flex items-center justify-center gap-3 rounded-xl bg-[#d9c58a] px-5 py-4 text-sm font-bold text-[#173d2b] shadow-sm transition hover:bg-[#ead9a7]"
              >
                <Heart size={17} />
                Contribua com nossa missão
                <ArrowUpRight size={16} />
              </Link>

              <p className="mt-5 py-4 text-center font-serif text-xs italic text-[#9b7842]">
                Fé que acolhe, esperança que une e amor que transforma.
              </p>

              <div className="flex items-center justify-center gap-3 pb-2">
                <a
                  href="https://www.instagram.com/paroquiasantaluziabomfuturo/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram da paróquia"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#173d2b]/15 bg-[#173d2b]/[0.04] text-[#173d2b] transition duration-300 hover:-translate-y-1 hover:border-[#d9c58a] hover:bg-[#d9c58a]"
                >
                  <BrandIcon path={siInstagram.path} label="Instagram" />
                </a>
                <a
                  href="https://www.facebook.com/profile.php?id=61554055960689"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook da paróquia"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#173d2b]/15 bg-[#173d2b]/[0.04] text-[#173d2b] transition duration-300 hover:-translate-y-1 hover:border-[#d9c58a] hover:bg-[#d9c58a]"
                >
                  <BrandIcon path={siFacebook.path} label="Facebook" />
                </a>
                <a
                  href="https://wa.me/5591983794121"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp da paróquia"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#173d2b]/15 bg-[#173d2b]/[0.04] text-[#173d2b] transition duration-300 hover:-translate-y-1 hover:border-[#d9c58a] hover:bg-[#d9c58a]"
                >
                  <BrandIcon path={siWhatsapp.path} label="WhatsApp" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {createPortal(
        <button
          type="button"
          aria-label="Fechar menu"
          tabIndex={open ? 0 : -1}
          disabled={!open}
          onClick={() => setOpen(false)}
          className={`fixed inset-0 z-[90] bg-[#102d21]/35 backdrop-blur-[2px] transition-opacity duration-500 xl:hidden ${
            open
              ? 'pointer-events-auto opacity-100'
              : 'pointer-events-none opacity-0'
          }`}
        />,
        document.body,
      )}
    </>
  )
}
