import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

type PageHeroProps = {
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  breadcrumb: string
  aside?: ReactNode
  image?: string
  tone?: 'pine' | 'wine'
  children?: ReactNode
}

/**
 * Cabeçalho editorial das páginas internas.
 * Mesmo sistema visual em todas as páginas: título serifado grande,
 * trilha de navegação, arcos geométricos e fotografia opcional ao fundo.
 */
export default function PageHero({
  eyebrow,
  title,
  description,
  breadcrumb,
  aside,
  image,
  tone = 'pine',
  children,
}: PageHeroProps) {
  const fundo = tone === 'wine' ? 'bg-wine-800' : 'bg-pine-900'

  return (
    <section className={`on-dark grain relative overflow-hidden ${fundo} text-white`}>
      {image && (
        <div className="absolute inset-0" aria-hidden="true">
          <img
            src={image}
            alt=""
            className="h-full w-full object-cover opacity-[0.16] [animation:slow-zoom_2.4s_var(--ease-out-expo)_both]"
            fetchPriority="high"
          />
        </div>
      )}

      <div
        className="absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            tone === 'wine'
              ? 'radial-gradient(120% 90% at 85% 0%, rgb(217 197 138 / 0.14), transparent 55%), linear-gradient(180deg, rgb(46 0 5 / 0.1), rgb(46 0 5 / 0.55))'
              : 'radial-gradient(120% 90% at 85% 0%, rgb(217 197 138 / 0.12), transparent 55%), linear-gradient(180deg, rgb(10 31 22 / 0.05), rgb(10 31 22 / 0.6))',
        }}
      />

      {/* Arcos geométricos — eco das janelas da igreja */}
      <svg
        className="pointer-events-none absolute -right-24 bottom-0 h-[115%] w-auto text-gold-400/15 md:right-[-2%]"
        viewBox="0 0 400 560"
        fill="none"
        aria-hidden="true"
      >
        <path d="M20 560V200C20 100.6 100.6 20 200 20s180 80.6 180 180v360" stroke="currentColor" />
        <path d="M70 560V210c0-71.8 58.2-130 130-130s130 58.2 130 130v350" stroke="currentColor" />
        <path d="M120 560V220c0-44.2 35.8-80 80-80s80 35.8 80 80v340" stroke="currentColor" strokeDasharray="2 6" />
      </svg>

      <div className="container-site relative pb-16 pt-14 md:pb-24 md:pt-20 lg:pb-28 lg:pt-24">
        <nav aria-label="Trilha de navegação" className="mb-10 md:mb-14">
          <ol className="flex flex-wrap items-center gap-2 text-xs font-medium text-white/60">
            <li>
              <Link to="/" className="transition hover:text-gold-300">
                Início
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight size={13} />
            </li>
            <li aria-current="page" className="text-gold-300">
              {breadcrumb}
            </li>
          </ol>
        </nav>

        <div className={`grid gap-10 ${aside ? 'lg:grid-cols-[minmax(0,1fr)_320px] lg:items-end' : ''}`}>
          <div className="max-w-4xl animate-fade-up">
            <span className="eyebrow">{eyebrow}</span>
            <h1 className="display display-lg mt-6">{title}</h1>
            {description && <div className="lead mt-7 max-w-2xl">{description}</div>}
            {children}
          </div>

          {aside && (
            <div className="animate-fade-up border-t border-white/15 pt-6 [animation-delay:150ms] lg:border-l lg:border-t-0 lg:pb-2 lg:pl-8 lg:pt-0">
              {aside}
            </div>
          )}
        </div>
      </div>

      <div
        className="absolute inset-x-0 bottom-0 h-px"
        style={{
          background:
            'linear-gradient(90deg, transparent, rgb(217 197 138 / 0.55), transparent)',
        }}
        aria-hidden="true"
      />
    </section>
  )
}
