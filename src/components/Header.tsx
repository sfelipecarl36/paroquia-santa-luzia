import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { ChevronRight, Clock3, Heart, MapPin, Menu, X } from 'lucide-react'

import { navegacaoPrincipal, site } from '../config/site'
import { SocialLinks } from './ui/SocialIcons'
import { useFocusTrap } from '../hooks/useFocusTrap'
import { useScrollLock } from '../hooks/useScrollLock'

type HeaderTheme = 'verde' | 'vermelho'

const temas: Record<HeaderTheme, { fundo: string; profundo: string }> = {
  verde: { fundo: '#173d2b', profundo: '#102d21' },
  vermelho: { fundo: '#7f000e', profundo: '#5c000a' },
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [headerHeight, setHeaderHeight] = useState(76)

  // Identidade alternada verde/vermelho — sorteada a cada página, como no projeto original.
  const [theme] = useState<HeaderTheme>(() =>
    Math.random() < 0.5 ? 'verde' : 'vermelho',
  )
  const cores = temas[theme]

  const wrapperRef = useRef<HTMLDivElement | null>(null)
  const headerRef = useRef<HTMLElement | null>(null)

  useScrollLock(open)
  useFocusTrap(open, wrapperRef, () => setOpen(false))

  useLayoutEffect(() => {
    const header = headerRef.current
    if (!header) return

    const medir = () => setHeaderHeight(header.getBoundingClientRect().height)
    medir()

    const observer = new ResizeObserver(medir)
    observer.observe(header)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    // Histerese: o header é sticky, então ao encolher (~30px) a página se reajusta e o
    // scrollY muda. Limites distantes para encolher e para expandir evitam que ele
    // fique alternando ("tremendo") perto do topo.
    const aoRolar = () => {
      const y = window.scrollY
      setScrolled((atual) => (atual ? y > 12 : y > 80))
    }
    aoRolar()
    window.addEventListener('scroll', aoRolar, { passive: true })
    return () => window.removeEventListener('scroll', aoRolar)
  }, [])

  useEffect(() => {
    if (!open) return
    const fecharEmTelaLarga = () => {
      if (window.innerWidth >= 1280) setOpen(false)
    }
    window.addEventListener('resize', fecharEmTelaLarga)
    return () => window.removeEventListener('resize', fecharEmTelaLarga)
  }, [open])

  // Não muda de tamanho ao abrir o menu: o header é sticky, e uma mudança de altura
  // empurraria a página inteira (e forçaria o celular a redesenhar tudo).
  const compacto = scrolled

  return (
    <div
      ref={wrapperRef}
      className="on-dark sticky top-0 z-[100]"
      style={{ '--tema-header': cores.fundo } as React.CSSProperties}
    >
      <Helmet>
        <meta name="theme-color" content={cores.fundo} />
      </Helmet>

      <header
        ref={headerRef}
        className="relative z-20 text-white transition-[box-shadow] duration-500"
        style={{
          backgroundColor: cores.fundo,
          boxShadow: compacto
            ? '0 12px 32px -14px rgb(0 0 0 / 0.45)'
            : '0 1px 0 rgb(255 255 255 / 0.06)',
        }}
      >
        <span
          className="absolute inset-x-0 top-0 h-[2px]"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, #d9c58a 22%, #fff1c4 50%, #d9c58a 78%, transparent 100%)',
          }}
          aria-hidden="true"
        />

        <div
          className={`container-site flex items-center justify-between gap-3 transition-[padding] duration-500 ease-[var(--ease-out-expo)] ${
            compacto ? 'py-2.5 lg:py-2' : 'py-[18px] lg:py-2.5'
          }`}
        >
          {/* Marca */}
          <Link
            to="/"
            onClick={() => setOpen(false)}
            className="group flex min-w-0 items-center gap-3 rounded-lg lg:gap-5 xl:shrink-0"
            aria-label={`${site.nome} — página inicial`}
          >
            <span
              className={`relative flex shrink-0 items-center justify-center rounded-full bg-white/[0.07] ring-1 ring-gold-400/35 transition-all duration-500 ease-[var(--ease-out-expo)] group-hover:ring-gold-400/60 ${
                compacto ? 'h-[66px] w-[66px] min-[400px]:h-[70px] min-[400px]:w-[70px] lg:h-[72px] lg:w-[72px]' : 'h-20 w-20 min-[400px]:h-[86px] min-[400px]:w-[86px] lg:h-24 lg:w-24'
              }`}
            >
              <img
                src="/images/brasao-paroquia-sm.webp"
                alt=""
                width={96}
                height={96}
                className="h-[94%] w-[94%] object-contain drop-shadow-[0_3px_6px_rgba(0,0,0,0.3)]"
              />
            </span>

            <span className="min-w-0 leading-none">
              <span className="block truncate font-display text-[1.95rem] font-semibold tracking-tight text-white transition-colors duration-300 group-hover:text-gold-200 lg:text-[2.1rem]">
                Santa Luzia
              </span>
              <span className="mt-0.5 block truncate pt-px pr-1 text-[10px] leading-[1.45] font-semibold uppercase tracking-[0.08em] text-white/85 min-[400px]:text-[10.5px] min-[400px]:tracking-[0.14em] lg:text-[10px] lg:tracking-[0.18em] xl:overflow-visible">
                Paróquia do Bom Futuro
              </span>
              <span className="block truncate pr-1 text-[10px] leading-[1.45] font-medium uppercase tracking-[0.08em] text-gold-300/90 min-[400px]:tracking-[0.14em] lg:text-[9px] lg:tracking-[0.2em] xl:overflow-visible">
                {site.arquidiocese}
              </span>
            </span>
          </Link>

          {/* Navegação desktop */}
          <nav aria-label="Navegação principal" className="hidden xl:block">
            <ul className="flex items-center">
              {navegacaoPrincipal.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    end={item.path === '/'}
                    className={({ isActive }) =>
                      `group relative block rounded-md px-3 py-3 text-[13px] font-medium tracking-[0.01em] transition-colors duration-300 2xl:px-4 ${
                        isActive ? 'text-white' : 'text-white/72 hover:text-white'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {item.label}
                        <span
                          aria-hidden="true"
                          className={`absolute inset-x-3 bottom-1.5 h-px origin-left bg-gold-400 transition-transform duration-500 ease-[var(--ease-out-expo)] 2xl:inset-x-4 ${
                            isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                          }`}
                        />
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Ações desktop */}
          <div className="hidden shrink-0 items-center gap-4 xl:flex">
            <SocialLinks size="sm" className="hidden 2xl:flex" />
            <Link
              to="/doacoes"
              className="btn btn-sm btn-contribua"
              style={{ '--contribua-tema': cores.fundo } as React.CSSProperties}
            >
              <Heart size={15} aria-hidden="true" />
              Contribua
            </Link>
          </div>

          {/* Botão do menu mobile */}
          <button
            type="button"
            onClick={() => setOpen((atual) => !atual)}
            className={`relative flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[15px] border min-[400px]:h-14 min-[400px]:w-14 min-[400px]:rounded-[16px] text-white transition-colors duration-300 hover:border-gold-400/70 xl:hidden ${
              open ? 'border-white/25 bg-white/[0.14]' : 'border-white/20 bg-white/[0.06]'
            }`}
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={open}
            aria-controls="menu-mobile"
          >
            <span className="relative h-[23px] w-[23px]" aria-hidden="true">
              <Menu
                size={23}
                className={`absolute inset-0 transition-all duration-300 ${
                  open ? 'rotate-90 scale-50 opacity-0' : 'rotate-0 scale-100 opacity-100'
                }`}
              />
              <X
                size={23}
                className={`absolute inset-0 transition-all duration-300 ${
                  open ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-50 opacity-0'
                }`}
              />
            </span>
          </button>
        </div>
      </header>

      {/* Menu mobile */}
      <div
        id="menu-mobile"
        className={`absolute inset-x-0 top-full z-10 overflow-hidden bg-ivory text-ink transition-[clip-path,visibility] duration-700 ease-[var(--ease-out-expo)] xl:hidden ${
          open ? 'visible [clip-path:inset(0_0_0_0)]' : 'invisible [clip-path:inset(0_0_100%_0)]'
        }`}
        style={{ height: `calc(100dvh - ${headerHeight}px)` }}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="scroll-thin flex h-full flex-col overflow-y-auto overscroll-contain">
          <div className="container-site pt-5 sm:pt-8">
            <div
              className="flex items-center gap-4 border-b border-sand pb-5"
              style={{
                transition: 'opacity .6s var(--ease-out-expo), transform .6s var(--ease-out-expo)',
                transitionDelay: open ? '80ms' : '0ms',
                opacity: open ? 1 : 0,
                transform: open ? 'none' : 'translateY(8px)',
              }}
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold-300 bg-gold-100/60 text-gold-700">
                <Heart size={19} aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block font-display text-[1.45rem] font-semibold leading-tight text-pine-800">
                  Seja bem-vindo!
                </span>
                <span className="mt-0.5 block text-[10.5px] font-semibold uppercase tracking-[0.2em] text-gold-700">
                  Paróquia {site.nomeCurto}
                </span>
              </span>
            </div>
          </div>

          <nav aria-label="Navegação principal" className="container-site pt-4">
            <ul className="grid gap-1 sm:grid-cols-2 sm:gap-x-6">
              {navegacaoPrincipal.map((item, index) => (
                <li
                  key={item.path}
                  style={{
                    transition: 'opacity .6s var(--ease-out-expo), transform .6s var(--ease-out-expo)',
                    transitionDelay: open ? `${140 + index * 35}ms` : '0ms',
                    opacity: open ? 1 : 0,
                    transform: open ? 'none' : 'translateY(10px)',
                  }}
                >
                  <NavLink
                    to={item.path}
                    end={item.path === '/'}
                    onClick={() => setOpen(false)}
                    data-autofocus={index === 0 ? true : undefined}
                    className={({ isActive }) =>
                      `group flex items-center gap-4 rounded-[14px] px-4 py-3.5 transition-colors duration-300 ${
                        isActive ? 'text-white shadow-[0_10px_24px_-12px_rgb(0_0_0/0.55)]' : 'text-ink hover:bg-parchment'
                      }`
                    }
                    style={({ isActive }) => (isActive ? { backgroundColor: cores.fundo } : undefined)}
                  >
                    {({ isActive }) => (
                      <>
                        <span
                          className={`w-5 text-[11px] font-semibold tabular-nums ${
                            isActive ? 'text-gold-300' : 'text-gold-600'
                          }`}
                        >
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span className={`flex-1 text-[15px] ${isActive ? 'font-semibold' : 'font-medium'}`}>
                          {'labelLongo' in item ? item.labelLongo : item.label}
                        </span>
                        <ChevronRight
                          size={17}
                          aria-hidden="true"
                          className={`transition-transform duration-300 group-hover:translate-x-0.5 ${
                            isActive ? 'text-white/85' : 'text-ink-mute'
                          }`}
                        />
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="container-site mt-auto pb-10 pt-8">
            <Link
              to="/doacoes"
              onClick={() => setOpen(false)}
              className="btn btn-lg btn-block"
              style={{ backgroundColor: cores.fundo }}
            >
              <Heart size={17} aria-hidden="true" />
              Contribua com nossa missão
            </Link>

            <div className="mt-7 grid gap-4 rounded-xl border border-sand bg-white p-5 text-sm sm:grid-cols-2">
              <p className="flex items-start gap-3 text-ink-soft">
                <MapPin size={17} className="mt-0.5 shrink-0 text-gold-600" aria-hidden="true" />
                <span>
                  {site.endereco.logradouro}
                  <br />
                  {site.endereco.bairro}, {site.endereco.cidade} – {site.endereco.uf}
                </span>
              </p>
              <p className="flex items-start gap-3 text-ink-soft">
                <Clock3 size={17} className="mt-0.5 shrink-0 text-gold-600" aria-hidden="true" />
                <span>
                  Secretaria: {site.secretaria.dias.toLowerCase()}
                  <br />
                  {site.secretaria.manha} · {site.secretaria.tarde}
                </span>
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
              <p className="font-display text-lg italic text-gold-700">
                Fé que acolhe, esperança que une.
              </p>
              <SocialLinks variant="dark" size="sm" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
