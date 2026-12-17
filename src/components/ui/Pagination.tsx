import { ChevronLeft, ChevronRight } from 'lucide-react'

type PaginationProps = {
  paginaAtual: number
  totalPaginas: number
  onChange: (pagina: number) => void
  rotulo?: string
}

/** Paginação compacta com reticências e navegação acessível. */
export default function Pagination({
  paginaAtual,
  totalPaginas,
  onChange,
  rotulo = 'Paginação',
}: PaginationProps) {
  if (totalPaginas <= 1) return null

  const paginas = Array.from({ length: totalPaginas }, (_, i) => i + 1).filter(
    (p) => p === 1 || p === totalPaginas || Math.abs(p - paginaAtual) <= 1,
  )

  const base =
    'flex h-11 min-w-11 items-center justify-center rounded-full px-3 text-sm font-semibold tabular-nums transition duration-200'

  return (
    <nav aria-label={rotulo} className="flex items-center justify-center">
      <ul className="flex flex-wrap items-center justify-center gap-1.5">
        <li>
          <button
            type="button"
            onClick={() => onChange(paginaAtual - 1)}
            disabled={paginaAtual === 1}
            aria-label="Página anterior"
            className={`${base} border border-sand bg-white text-pine-800 hover:border-pine-800 disabled:opacity-35 disabled:hover:border-sand`}
          >
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
        </li>

        {paginas.map((pagina, index) => {
          const anterior = paginas[index - 1]
          const reticencias = anterior !== undefined && pagina - anterior > 1
          const atual = pagina === paginaAtual

          return (
            <li key={pagina} className="flex items-center gap-1.5">
              {reticencias && (
                <span className="px-1 text-ink-mute" aria-hidden="true">
                  …
                </span>
              )}
              <button
                type="button"
                onClick={() => onChange(pagina)}
                aria-label={`Página ${pagina}`}
                aria-current={atual ? 'page' : undefined}
                className={`${base} ${
                  atual
                    ? 'bg-pine-800 text-white shadow-soft'
                    : 'text-ink-soft hover:bg-linen hover:text-pine-800'
                }`}
              >
                {pagina}
              </button>
            </li>
          )
        })}

        <li>
          <button
            type="button"
            onClick={() => onChange(paginaAtual + 1)}
            disabled={paginaAtual === totalPaginas}
            aria-label="Próxima página"
            className={`${base} border border-sand bg-white text-pine-800 hover:border-pine-800 disabled:opacity-35 disabled:hover:border-sand`}
          >
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </li>
      </ul>
    </nav>
  )
}
