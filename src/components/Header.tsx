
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

  const headerRef = useRef<HTMLElement | null>(null)
  const menuContentRef = useRef<HTMLDivElement | null>(null)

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
      if (event.key === 'Escape') {
        setOpen(false)
      }
    }

    document.addEventListener('keydown', fecharComEscape)

    return () => {
      document.removeEventListener('keydown', fecharComEscape)
    }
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

  return (
    <>
      <div className="sticky top-0 z-[100]">

        <header
          ref={headerRef}
          className="relative z-50 border-b border-[#e9e2d2] bg-[#fffdf8]/95 shadow-[0_5px_25px_rgba(23,61,43,0.06)] backdrop-blur-xl"
        >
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

              <div className="min-w-0 flex flex-col gap-1">
                <span className="block truncate font-serif text-[24px] font-bold leading-[1.25] tracking-tight text-[#173d2b] transition-colors duration-300 group-hover:text-[#315b40] sm:text-[29px]">
                  Santa Luzia
                </span>

                <span className="block truncate text-[8px] font-bold leading-[1.5] uppercase tracking-[0.22em] text-[#315b40] sm:text-[10px] sm:tracking-[0.25em]">
                  Paróquia do Bom Futuro
                </span>

                <span className="block truncate text-[8px] font-semibold leading-[1.5] uppercase tracking-[0.25em] text-[#9b7842] sm:text-[9px] sm:tracking-[0.32em]">
                  Arquidiocese de Belém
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

                <ArrowUpRight size={14} className="!text-white opacity-80" />
              </Link>

              <div className="flex items-center gap-2 border-l border-[#e9e2d2] pl-3">
                <a
                  href="https://www.instagram.com/paroquiasantaluziabomfuturo/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram da paróquia"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#173d2b]/15 bg-[#173d2b]/[0.04] text-[#173d2b] transition duration-300 hover:-translate-y-1 hover:border-[#d9c58a] hover:bg-[#d9c58a] hover:text-[#173d2b]"
                >
                  <BrandIcon path={siInstagram.path} label="Instagram" />
                </a>

                <a
                  href="https://www.facebook.com/profile.php?id=61554055960689"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook da paróquia"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#173d2b]/15 bg-[#173d2b]/[0.04] text-[#173d2b] transition duration-300 hover:-translate-y-1 hover:border-[#d9c58a] hover:bg-[#d9c58a] hover:text-[#173d2b]"
                >
                  <BrandIcon path={siFacebook.path} label="Facebook" />
                </a>

                <a
                  href="https://wa.me/5591983794121"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp da paróquia"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#173d2b]/15 bg-[#173d2b]/[0.04] text-[#173d2b] transition duration-300 hover:-translate-y-1 hover:border-[#d9c58a] hover:bg-[#d9c58a] hover:text-[#173d2b]"
                >
                  <BrandIcon path={siWhatsapp.path} label="WhatsApp" />
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setOpen((current) => !current)}
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border bg-white shadow-sm transition-all duration-300 xl:hidden ${open
                ? 'rotate-90 border-[#d9c58a] bg-[#f5f0e4] text-[#7f000e]'
                : 'border-[#e9e2d2] text-[#173d2b] hover:border-[#d9c58a] hover:bg-[#f7f5ee]'
                }`}
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={open}
              aria-controls="mobile-navigation"
            >
              <span
                className={`transition-all duration-300 ${open ? 'rotate-90 scale-0 opacity-0' : 'rotate-0 scale-100 opacity-100'
                  }`}
              >
                <Menu size={23} />
              </span>

              <span
                className={`absolute transition-all duration-300 ${open ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-0 opacity-0'
                  }`}
              >
                <X size={23} />
              </span>
            </button>
          </div>
        </header>

        <div
          className={`absolute inset-x-0 top-full z-[110] overflow-hidden border-t border-[#e9e2d2] bg-[#fffdf8] shadow-[0_20px_30px_rgba(23,61,43,0.12)] transition-[max-height,opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] xl:hidden ${open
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
            style={{
              maxHeight: `calc(100dvh - ${headerHeight}px)`,
            }}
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
                      `group flex items-center justify-between rounded-xl px-4 py-3.5 text-sm transition-all duration-300 ${isActive
                        ? 'bg-[#173d2b] !text-white font-semibold shadow-md shadow-[#173d2b]/10'
                        : 'text-[#315b40] hover:translate-x-1 hover:bg-[#edf3ed]'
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
                        <span className="flex items-center gap-3">
                          <span
                            className={`w-5 text-[10px] font-bold ${isActive
                              ? '!text-[#e8d8a8]'
                              : 'text-[#b89555]'
                              }`}
                          >
                            {String(index + 1).padStart(2, '0')}
                          </span>

                          <span
                            className={isActive ? '!text-white' : ''}
                            style={
                              isActive
                                ? { color: '#ffffff' }
                                : undefined
                            }
                          >
                            {item.label}
                          </span>
                        </span>

                        <ChevronRight
                          size={17}
                          className={`transition-all duration-300 group-hover:translate-x-1 ${isActive
                            ? '!text-[#e8d8a8]'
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
          className={`fixed inset-0 z-[90] bg-[#102d21]/35 backdrop-blur-[2px] transition-opacity duration-500 xl:hidden ${open
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0'
            }`}
        />,
        document.body
      )}
    </>
  )
}
