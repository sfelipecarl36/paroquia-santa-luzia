
import { useEffect, useState } from 'react'
import {
  X,
  ChevronLeft,
  ChevronRight,
  Images,
  LoaderCircle,
  Camera,
} from 'lucide-react'

import Header from '../components/Header'
import Footer from '../components/Footer'
import {
  listarFotosGaleria,
  type FotoGaleria,
} from '../services/galeriaService'

const FOTOS_POR_PAGINA = 12

const formatosFotos = [
  'aspect-[4/5]',
  'aspect-[4/3]',
  'aspect-[3/4]',
  'aspect-square',
  'aspect-[5/4]',
  'aspect-[4/3]',
  'aspect-[3/4]',
  'aspect-[4/5]',
  'aspect-square',
  'aspect-[5/4]',
  'aspect-[4/3]',
  'aspect-[3/4]',
]

const inclinacoes = [
  '-rotate-1',
  'rotate-1',
  '-rotate-2',
  'rotate-2',
  'rotate-1',
  '-rotate-1',
  'rotate-2',
  '-rotate-1',
  'rotate-1',
  '-rotate-2',
  'rotate-1',
  '-rotate-1',
]

export default function Galeria() {
  const [fotos, setFotos] = useState<FotoGaleria[]>([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')
  const [fotoSelecionada, setFotoSelecionada] = useState<number | null>(null)
  const [paginaAtual, setPaginaAtual] = useState(1)

  useEffect(() => {
    async function carregarGaleria() {
      try {
        setCarregando(true)
        setErro('')

        const dados = await listarFotosGaleria()
        setFotos(dados)
      } catch (error) {
        setErro(
          error instanceof Error
            ? error.message
            : 'Não foi possível carregar a galeria.'
        )
      } finally {
        setCarregando(false)
      }
    }

    void carregarGaleria()
  }, [])

  const totalPaginas = Math.ceil(fotos.length / FOTOS_POR_PAGINA)

  const inicio = (paginaAtual - 1) * FOTOS_POR_PAGINA
  const fotosVisiveis = fotos.slice(inicio, inicio + FOTOS_POR_PAGINA)

  const fotoAtual =
    fotoSelecionada !== null ? fotos[fotoSelecionada] : null

  function fecharModal() {
    setFotoSelecionada(null)
  }

  function fotoAnterior() {
    if (fotoSelecionada === null || fotos.length === 0) return

    setFotoSelecionada(
      (fotoSelecionada - 1 + fotos.length) % fotos.length
    )
  }

  function proximaFoto() {
    if (fotoSelecionada === null || fotos.length === 0) return

    setFotoSelecionada((fotoSelecionada + 1) % fotos.length)
  }

  function irParaPagina(pagina: number) {
    if (pagina < 1 || pagina > totalPaginas) return

    setPaginaAtual(pagina)

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  useEffect(() => {
    if (fotoSelecionada === null) return

    function pressionarTecla(event: KeyboardEvent) {
      if (event.key === 'Escape') fecharModal()
      if (event.key === 'ArrowLeft') fotoAnterior()
      if (event.key === 'ArrowRight') proximaFoto()
    }

    document.addEventListener('keydown', pressionarTecla)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', pressionarTecla)
      document.body.style.overflow = ''
    }
  }, [fotoSelecionada, fotos.length])

  function abrirFoto(indice: number) {
    setFotoSelecionada(inicio + indice)
  }

  const inicioResultado = fotos.length === 0 ? 0 : inicio + 1
  const fimResultado = Math.min(inicio + FOTOS_POR_PAGINA, fotos.length)

  return (
    <>
      <Header />

      <main className="min-h-screen overflow-hidden bg-[#fffdf8]">
        <section className="relative overflow-hidden bg-[#173d2b] px-4 py-20 text-center text-white md:py-28">
          <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
          <div className="absolute -bottom-32 -right-20 h-80 w-80 rounded-full border border-white/10" />

          <div className="relative mx-auto max-w-3xl">
            <div className="mb-5 flex justify-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10">
                <Images size={32} />
              </div>
            </div>

            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#d9c58a]">
              Nossa comunidade
            </span>

            <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
              Galeria de Fotos
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/75 md:text-base">
              Momentos de fé, celebração, fraternidade e comunhão
              vividos em nossa comunidade paroquial.
            </p>

            <div className="mx-auto mt-8 h-1 w-16 rounded-full bg-[#d9c58a]" />
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-20">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9b7842]">
                Registros da comunidade
              </span>

              <h2 className="mt-2 text-2xl font-bold text-[#173d2b] md:text-3xl">
                Nossos momentos
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Cada fotografia guarda um pouco da nossa caminhada.
              </p>
            </div>

            {!carregando && !erro && fotos.length > 0 && (
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Camera size={17} />
                {fotos.length}{' '}
                {fotos.length === 1 ? 'fotografia' : 'fotografias'}
              </div>
            )}
          </div>

          {carregando ? (
            <div className="flex min-h-64 flex-col items-center justify-center gap-4 text-gray-500">
              <LoaderCircle
                size={32}
                className="animate-spin text-[#315b40]"
              />
              <p className="text-sm">Carregando fotografias...</p>
            </div>
          ) : erro ? (
            <div className="rounded-2xl border border-red-200 bg-red-50 px-6 py-12 text-center">
              <p className="text-sm text-red-700">{erro}</p>
            </div>
          ) : fotos.length === 0 ? (
            <div className="flex min-h-80 flex-col items-center justify-center rounded-2xl border border-dashed border-[#d9d2c3] bg-white px-6 text-center">
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#f2f0e8] text-[#315b40]">
                <Images size={30} />
              </div>

              <h3 className="text-xl font-semibold text-[#173d2b]">
                Em breve, nossa galeria estará disponível
              </h3>

              <p className="mt-3 max-w-md text-sm leading-6 text-gray-500">
                Estamos preparando os registros dos momentos especiais
                vividos em nossa comunidade. Volte em breve!
              </p>
            </div>
          ) : (
            <>
              <div className="columns-2 gap-5 md:columns-3 md:gap-7 lg:columns-4">
                {fotosVisiveis.map((foto, index) => (
                  <button
                    key={foto.id}
                    type="button"
                    onClick={() => abrirFoto(index)}
                    className={`group mb-5 inline-block w-full break-inside-avoid rounded-sm bg-white p-2 pb-3 text-left shadow-md transition duration-300 hover:z-10 hover:scale-[1.035] hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#315b40] focus:ring-offset-4 md:mb-7 md:p-3 md:pb-4 ${inclinacoes[index % inclinacoes.length]}`}
                    aria-label={`Ampliar fotografia ${foto.legenda || index + 1}`}
                  >
                    <div className="relative overflow-hidden bg-[#eeeae1]">
                      <img
                        src={foto.imagem_url}
                        alt={foto.legenda || 'Momento da comunidade paroquial'}
                        loading="lazy"
                        className={`w-full object-cover transition duration-700 group-hover:scale-105 ${formatosFotos[index % formatosFotos.length]}`}
                      />

                      <div className="absolute inset-0 flex items-center justify-center bg-[#173d2b]/0 transition duration-300 group-hover:bg-[#173d2b]/20">
                        <div className="scale-90 rounded-full bg-white/90 p-3 text-[#173d2b] opacity-0 transition duration-300 group-hover:scale-100 group-hover:opacity-100">
                          <Images size={22} />
                        </div>
                      </div>
                    </div>

                    {foto.legenda && (
                      <div className="px-1 pt-3">
                        <p className="text-center font-serif text-sm font-medium leading-5 text-[#173d2b]">
                          {foto.legenda}
                        </p>

                        <p className="mt-1 text-center text-[10px] text-gray-400">
                          {new Date(foto.created_at).toLocaleDateString('pt-BR')}
                        </p>
                      </div>
                    )}
                  </button>
                ))}
              </div>

              {totalPaginas > 1 && (
                <div className="mt-14 border-t border-[#e9e4d8] pt-8">
                  <div className="mb-6 text-center text-sm text-gray-500">
                    Exibindo{' '}
                    <strong className="text-[#173d2b]">
                      {inicioResultado}–{fimResultado}
                    </strong>{' '}
                    de{' '}
                    <strong className="text-[#173d2b]">
                      {fotos.length}
                    </strong>{' '}
                    fotografias
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => irParaPagina(paginaAtual - 1)}
                      disabled={paginaAtual === 1}
                      aria-label="Página anterior"
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#e9e4d8] bg-white text-[#315b40] transition hover:bg-[#173d2b] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white disabled:hover:text-[#315b40]"
                    >
                      <ChevronLeft size={20} />
                    </button>

                    {Array.from(
                      { length: totalPaginas },
                      (_, index) => index + 1
                    )
                      .filter(
                        (pagina) =>
                          pagina === 1 ||
                          pagina === totalPaginas ||
                          Math.abs(pagina - paginaAtual) <= 1
                      )
                      .map((pagina, index, paginas) => {
                        const anterior = paginas[index - 1]
                        const mostrarReticencias =
                          anterior !== undefined &&
                          pagina - anterior > 1

                        return (
                          <span key={pagina} className="contents">
                            {mostrarReticencias && (
                              <span className="flex h-11 w-8 items-center justify-center text-gray-400">
                                ...
                              </span>
                            )}

                            <button
                              type="button"
                              onClick={() => irParaPagina(pagina)}
                              aria-label={`Ir para a página ${pagina}`}
                              aria-current={
                                paginaAtual === pagina ? 'page' : undefined
                              }
                              className={`h-11 min-w-11 rounded-xl border px-3 text-sm font-semibold transition ${
                                paginaAtual === pagina
                                  ? 'border-[#173d2b] bg-[#173d2b] text-white'
                                  : 'border-[#e9e4d8] bg-white text-[#315b40] hover:border-[#315b40] hover:bg-[#f5f3ec]'
                              }`}
                            >
                              {pagina}
                            </button>
                          </span>
                        )
                      })}

                    <button
                      type="button"
                      onClick={() => irParaPagina(paginaAtual + 1)}
                      disabled={paginaAtual === totalPaginas}
                      aria-label="Próxima página"
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#e9e4d8] bg-white text-[#315b40] transition hover:bg-[#173d2b] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white disabled:hover:text-[#315b40]"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </section>
      </main>

      <Footer />

      {fotoAtual && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4"
          onClick={fecharModal}
          role="dialog"
          aria-modal="true"
          aria-label="Visualização da fotografia"
        >
          <button
            type="button"
            onClick={fecharModal}
            className="absolute right-4 top-4 z-20 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20"
            aria-label="Fechar fotografia"
          >
            <X size={24} />
          </button>

          {fotos.length > 1 && (
            <>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation()
                  fotoAnterior()
                }}
                className="absolute left-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20 md:left-6"
                aria-label="Fotografia anterior"
              >
                <ChevronLeft size={28} />
              </button>

              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation()
                  proximaFoto()
                }}
                className="absolute right-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20 md:right-6"
                aria-label="Próxima fotografia"
              >
                <ChevronRight size={28} />
              </button>
            </>
          )}

          <div
            className="flex max-h-full w-full max-w-5xl flex-col items-center"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={fotoAtual.imagem_url}
              alt={fotoAtual.legenda || 'Fotografia da comunidade paroquial'}
              className="max-h-[78vh] max-w-full rounded-lg object-contain"
            />

            <div className="mt-5 text-center text-white">
              {fotoAtual.legenda && (
                <p className="text-base font-medium">
                  {fotoAtual.legenda}
                </p>
              )}

              <p className="mt-2 text-xs text-white/50">
                {fotoSelecionada! + 1} de {fotos.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
