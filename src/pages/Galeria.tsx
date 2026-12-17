import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Camera, ChevronLeft, ChevronRight, Images, X } from 'lucide-react'

import SEO from '../components/SEO'
import PageHero from '../components/ui/PageHero'
import Pagination from '../components/ui/Pagination'
import { EmptyState, ErrorState } from '../components/ui/States'
import { useFocusTrap } from '../hooks/useFocusTrap'
import { useScrollLock } from '../hooks/useScrollLock'
import { plural } from '../lib/format'
import { listarFotosGaleria, type FotoGaleria } from '../services/galeriaService'

const FOTOS_POR_PAGINA = 18

function Lightbox({
  fotos,
  indice,
  onClose,
  onChange,
}: {
  fotos: FotoGaleria[]
  indice: number
  onClose: () => void
  onChange: (indice: number) => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const foto = fotos[indice]
  const total = fotos.length

  useScrollLock(true)
  useFocusTrap(true, ref, onClose)

  const anterior = useCallback(() => onChange((indice - 1 + total) % total), [indice, total, onChange])
  const proxima = useCallback(() => onChange((indice + 1) % total), [indice, total, onChange])

  useEffect(() => {
    function tecla(event: KeyboardEvent) {
      if (event.key === 'ArrowLeft') anterior()
      if (event.key === 'ArrowRight') proxima()
    }
    document.addEventListener('keydown', tecla)
    return () => document.removeEventListener('keydown', tecla)
  }, [anterior, proxima])

  // Pré-carrega as vizinhas para navegação fluida.
  useEffect(() => {
    if (total < 2) return
    ;[fotos[(indice + 1) % total], fotos[(indice - 1 + total) % total]].forEach((f) => {
      const img = new Image()
      img.src = f.imagem_url
    })
  }, [fotos, indice, total])

  return createPortal(
    <div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label="Visualização da fotografia"
      tabIndex={-1}
      className="fixed inset-0 z-[200] flex flex-col bg-pine-950/[0.97] text-white outline-none animate-fade-in"
    >
      <div className="flex items-center justify-between gap-4 px-4 py-4 md:px-8">
        <p className="text-sm tabular-nums text-white/60" aria-live="polite">
          {indice + 1} / {total}
        </p>
        <button
          type="button"
          onClick={onClose}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20"
          aria-label="Fechar visualização"
        >
          <X size={20} aria-hidden="true" />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-24" onClick={onClose}>
        <figure className="flex max-h-full flex-col items-center" onClick={(e) => e.stopPropagation()}>
          <img
            key={foto.id}
            src={foto.imagem_url}
            alt={foto.legenda || 'Fotografia da comunidade paroquial'}
            className="max-h-[calc(100dvh-180px)] max-w-full rounded-lg object-contain shadow-deep animate-scale-in"
          />
          {foto.legenda && (
            <figcaption className="mt-5 max-w-2xl text-center font-display text-xl italic text-white/85">
              {foto.legenda}
            </figcaption>
          )}
        </figure>

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                anterior()
              }}
              className="absolute left-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 backdrop-blur transition hover:bg-white/20 md:left-8"
              aria-label="Fotografia anterior"
            >
              <ChevronLeft size={24} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                proxima()
              }}
              className="absolute right-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 backdrop-blur transition hover:bg-white/20 md:right-8"
              aria-label="Próxima fotografia"
            >
              <ChevronRight size={24} aria-hidden="true" />
            </button>
          </>
        )}
      </div>
      <div className="h-6" />
    </div>,
    document.body,
  )
}

export default function Galeria() {
  const [fotos, setFotos] = useState<FotoGaleria[]>([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')
  const [fotoSelecionada, setFotoSelecionada] = useState<number | null>(null)
  const [paginaAtual, setPaginaAtual] = useState(1)

  const carregar = useCallback(async () => {
    try {
      setCarregando(true)
      setErro('')
      setFotos(await listarFotosGaleria())
    } catch (error) {
      setErro(error instanceof Error ? error.message : 'Não foi possível carregar a galeria.')
    } finally {
      setCarregando(false)
    }
  }, [])

  useEffect(() => {
    void carregar()
  }, [carregar])

  const totalPaginas = Math.ceil(fotos.length / FOTOS_POR_PAGINA)
  const inicio = (paginaAtual - 1) * FOTOS_POR_PAGINA
  const fotosVisiveis = fotos.slice(inicio, inicio + FOTOS_POR_PAGINA)

  function irParaPagina(pagina: number) {
    if (pagina < 1 || pagina > totalPaginas) return
    setPaginaAtual(pagina)
    document.getElementById('mosaico')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <SEO
        title="Galeria de fotos"
        description="Momentos de fé, celebração, fraternidade e comunhão vividos na Paróquia Santa Luzia do Bom Futuro."
        image={fotos[0]?.imagem_url}
      />

      <PageHero
        eyebrow="Nossos momentos"
        breadcrumb="Galeria"
        title={
          <>
            A fé também <em>se faz memória.</em>
          </>
        }
        description="Momentos de fé, celebração, fraternidade e comunhão vividos em nossa comunidade paroquial."
        aside={
          !carregando && !erro && fotos.length > 0 ? (
            <p className="flex items-center gap-3 text-white/80">
              <Camera size={20} className="text-gold-300" aria-hidden="true" />
              <span className="numeral text-4xl font-semibold text-white">{fotos.length}</span>
              <span className="text-sm">{fotos.length === 1 ? 'fotografia' : 'fotografias'}</span>
            </p>
          ) : undefined
        }
      />

      <section id="mosaico" className="section-tight scroll-mt-[var(--header-h)] bg-ivory">
        <div className="container-site">
          {carregando ? (
            <div className="columns-2 gap-3 md:columns-3 md:gap-4 lg:columns-4" aria-busy="true" aria-label="Carregando fotografias">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="skeleton mb-3 break-inside-avoid rounded-xl md:mb-4"
                  style={{ height: `${[220, 300, 260, 340][i % 4]}px` }}
                />
              ))}
            </div>
          ) : erro ? (
            <ErrorState message={erro} onRetry={carregar} />
          ) : fotos.length === 0 ? (
            <EmptyState
              icon={<Images size={24} aria-hidden="true" />}
              title="Em breve, nossa galeria estará disponível"
              description="Estamos preparando os registros dos momentos especiais vividos em nossa comunidade. Volte em breve!"
            />
          ) : (
            <>
              <ul className="columns-2 gap-3 md:columns-3 md:gap-4 lg:columns-4">
                {fotosVisiveis.map((foto, index) => (
                  <li key={foto.id} className="mb-3 break-inside-avoid md:mb-4">
                    <button
                      type="button"
                      onClick={() => setFotoSelecionada(inicio + index)}
                      className="group relative block w-full overflow-hidden rounded-xl bg-linen text-left"
                      aria-label={`Ampliar fotografia${foto.legenda ? `: ${foto.legenda}` : ` ${inicio + index + 1}`}`}
                    >
                      <img
                        src={foto.imagem_url}
                        alt={foto.legenda || 'Momento da comunidade paroquial'}
                        loading="lazy"
                        decoding="async"
                        className="w-full transition duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
                      />
                      <span className="absolute inset-0 bg-gradient-to-t from-pine-950/70 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" />
                      {foto.legenda && (
                        <span className="absolute inset-x-0 bottom-0 translate-y-2 p-4 text-sm font-medium text-white opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                          <span className="line-clamp-2">{foto.legenda}</span>
                        </span>
                      )}
                    </button>
                  </li>
                ))}
              </ul>

              {totalPaginas > 1 && (
                <div className="mt-14 flex flex-col items-center gap-4 border-t border-sand pt-10">
                  <Pagination
                    paginaAtual={paginaAtual}
                    totalPaginas={totalPaginas}
                    onChange={irParaPagina}
                    rotulo="Páginas da galeria"
                  />
                  <p className="text-xs text-ink-mute">
                    {plural(fotos.length, 'fotografia', 'fotografias')} no total
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {fotoSelecionada !== null && fotos[fotoSelecionada] && (
        <Lightbox
          fotos={fotos}
          indice={fotoSelecionada}
          onClose={() => setFotoSelecionada(null)}
          onChange={setFotoSelecionada}
        />
      )}
    </>
  )
}
