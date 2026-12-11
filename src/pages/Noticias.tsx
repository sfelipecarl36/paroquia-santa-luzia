
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Church,
  Search,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
  X,
} from 'lucide-react'

import Header from '../components/Header'
import Footer from '../components/Footer'
import { listarNoticiasPublicas, type Noticia } from '../services/noticiasService'

const NOTICIAS_POR_PAGINA = 9

type Ordenacao =
  | 'recentes'
  | 'antigas'
  | 'az'
  | 'za'

export default function Noticias() {
  const [noticias, setNoticias] = useState<Noticia[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  const [pesquisa, setPesquisa] = useState('')
  const [ordenacao, setOrdenacao] = useState<Ordenacao>('recentes')
  const [paginaAtual, setPaginaAtual] = useState(1)

  useEffect(() => {
    async function carregarNoticias() {
      try {
        const resultado = await listarNoticiasPublicas()

        const publicadas = resultado.filter(
          (noticia) => noticia.status === 'publicada'
        )

        setNoticias(publicadas)
      } catch (err) {
        console.error('Erro ao carregar notícias:', err)
        setError(true)
      } finally {
        setLoading(false)
      }
    }

    void carregarNoticias()
  }, [])

  const noticiasFiltradas = useMemo(() => {
    const termo = pesquisa.trim().toLocaleLowerCase('pt-BR')

    const resultado = noticias.filter((noticia) => {
      if (!termo) return true

      return (
        noticia.titulo.toLocaleLowerCase('pt-BR').includes(termo) ||
        (noticia.resumo || '').toLocaleLowerCase('pt-BR').includes(termo) ||
        (noticia.categoria || '').toLocaleLowerCase('pt-BR').includes(termo)
      )
    })

    resultado.sort((a, b) => {
      if (ordenacao === 'az') {
        return a.titulo.localeCompare(b.titulo, 'pt-BR')
      }

      if (ordenacao === 'za') {
        return b.titulo.localeCompare(a.titulo, 'pt-BR')
      }

      const dataA = new Date(
        a.publicada_em || a.created_at
      ).getTime()

      const dataB = new Date(
        b.publicada_em || b.created_at
      ).getTime()

      if (ordenacao === 'antigas') {
        return dataA - dataB
      }

      return dataB - dataA
    })

    return resultado
  }, [noticias, pesquisa, ordenacao])

  const totalPaginas = Math.ceil(
    noticiasFiltradas.length / NOTICIAS_POR_PAGINA
  )

  const noticiasVisiveis = useMemo(() => {
    const inicio = (paginaAtual - 1) * NOTICIAS_POR_PAGINA

    return noticiasFiltradas.slice(
      inicio,
      inicio + NOTICIAS_POR_PAGINA
    )
  }, [noticiasFiltradas, paginaAtual])

  useEffect(() => {
    setPaginaAtual(1)
  }, [pesquisa, ordenacao])

  useEffect(() => {
    if (totalPaginas > 0 && paginaAtual > totalPaginas) {
      setPaginaAtual(totalPaginas)
    }
  }, [paginaAtual, totalPaginas])

  function limparFiltros() {
    setPesquisa('')
    setOrdenacao('recentes')
    setPaginaAtual(1)
  }

  function irParaPagina(pagina: number) {
    if (pagina < 1 || pagina > totalPaginas) return

    setPaginaAtual(pagina)

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  const inicioResultado =
    noticiasFiltradas.length === 0
      ? 0
      : (paginaAtual - 1) * NOTICIAS_POR_PAGINA + 1

  const fimResultado = Math.min(
    paginaAtual * NOTICIAS_POR_PAGINA,
    noticiasFiltradas.length
  )

  return (
    <>
      <Header />

      <main className="min-h-screen bg-[#fffdf8]">
        <section className="bg-[#173d2b] px-6 py-20 text-white md:py-28">
          <div className="mx-auto max-w-6xl">
            <span className="mb-5 block text-sm font-semibold tracking-[0.2em] text-[#d9c58a]">
              VIDA EM COMUNIDADE
            </span>

            <h1 className="max-w-3xl text-4xl font-semibold leading-tight md:text-6xl">
              Notícias da nossa{' '}
              <em className="font-serif font-normal">
                comunidade.
              </em>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-white/80 md:text-lg">
              Acompanhe os acontecimentos, celebrações e comunicados
              da Paróquia Santa Luzia do Bom Futuro.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-sm font-semibold tracking-widest text-[#9b7842]">
                FIQUE POR DENTRO
              </span>

              <h2 className="mt-2 text-3xl font-semibold text-[#24352b] md:text-4xl">
                Últimas publicações
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Acompanhe as notícias e novidades da nossa paróquia.
              </p>
            </div>

            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#315b40] transition hover:gap-3"
            >
              Voltar ao início
              <ArrowRight size={17} />
            </Link>
          </div>

          {!loading && !error && noticias.length > 0 && (
            <div className="mb-10 rounded-2xl border border-[#e9e4d8] bg-white p-5 shadow-sm md:p-6">
              <div className="mb-5 flex items-center gap-2 text-[#173d2b]">
                <SlidersHorizontal size={19} />

                <h3 className="font-semibold">
                  Pesquisar e filtrar notícias
                </h3>
              </div>


              <div className="grid items-end gap-4 md:grid-cols-[minmax(0,1fr)_280px]">
                <div>
                  <label
                    htmlFor="pesquisa-noticias"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wider text-gray-500"
                  >
                    Pesquisar
                  </label>

                  <div className="relative">
                    <Search
                      size={19}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      id="pesquisa-noticias"
                      type="search"
                      value={pesquisa}
                      onChange={(event) => setPesquisa(event.target.value)}
                      placeholder="Pesquisar por título, resumo ou categoria..."
                      className="h-[52px] w-full rounded-xl border border-[#e9e4d8] bg-[#fffdf8] pl-12 pr-11 text-sm text-[#24352b] outline-none transition placeholder:text-gray-400 focus:border-[#315b40] focus:ring-2 focus:ring-[#315b40]/10"
                    />

                    {pesquisa && (
                      <button
                        type="button"
                        onClick={() => setPesquisa('')}
                        aria-label="Limpar pesquisa"
                        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
                      >
                        <X size={17} />
                      </button>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="ordenacao-noticias"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wider text-gray-500"
                  >
                    Ordenar por
                  </label>

                  <select
                    id="ordenacao-noticias"
                    value={ordenacao}
                    onChange={(event) =>
                      setOrdenacao(event.target.value as Ordenacao)
                    }
                    className="h-[52px] w-full rounded-xl border border-[#e9e4d8] bg-[#fffdf8] px-4 text-sm text-[#24352b] outline-none transition focus:border-[#315b40] focus:ring-2 focus:ring-[#315b40]/10"
                  >
                    <option value="recentes">Mais recentes</option>
                    <option value="antigas">Mais antigas</option>
                    <option value="az">Ordem alfabética (A–Z)</option>
                    <option value="za">Ordem alfabética (Z–A)</option>
                  </select>
                </div>
              </div>


              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#eee9df] pt-4">
                <p className="text-sm text-gray-500">
                  {noticiasFiltradas.length}{' '}
                  {noticiasFiltradas.length === 1
                    ? 'notícia encontrada'
                    : 'notícias encontradas'}
                </p>

                {(pesquisa || ordenacao !== 'recentes') && (
                  <button
                    type="button"
                    onClick={limparFiltros}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#315b40] transition hover:text-[#173d2b]"
                  >
                    <X size={15} />
                    Limpar filtros
                  </button>
                )}
              </div>
            </div>
          )}

          {loading ? (
            <div className="py-20 text-center">
              <div className="mx-auto mb-4 h-9 w-9 animate-spin rounded-full border-4 border-[#e9e4d8] border-t-[#315b40]" />

              <p className="text-gray-500">
                Carregando notícias...
              </p>
            </div>
          ) : error ? (
            <div className="rounded-2xl border border-red-100 bg-red-50 px-6 py-16 text-center text-red-600">
              <p>
                Não foi possível carregar as notícias.
                Tente novamente mais tarde.
              </p>
            </div>
          ) : noticias.length === 0 ? (
            <div className="rounded-2xl border border-[#e9e4d8] bg-white px-6 py-16 text-center">
              <Church
                className="mx-auto mb-4 text-[#9b7842]"
                size={42}
              />

              <h3 className="text-xl font-semibold text-[#24352b]">
                Ainda não há notícias publicadas
              </h3>

              <p className="mt-2 text-gray-500">
                Em breve teremos novidades para compartilhar com você.
              </p>
            </div>
          ) : noticiasFiltradas.length === 0 ? (
            <div className="rounded-2xl border border-[#e9e4d8] bg-white px-6 py-16 text-center">
              <Search
                className="mx-auto mb-4 text-[#9b7842]"
                size={42}
              />

              <h3 className="text-xl font-semibold text-[#24352b]">
                Nenhuma notícia encontrada
              </h3>

              <p className="mt-2 text-gray-500">
                Não encontramos notícias com esse termo de pesquisa.
              </p>

              <button
                type="button"
                onClick={limparFiltros}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#173d2b] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#315b40]"
              >
                <X size={16} />
                Limpar pesquisa e filtros
              </button>
            </div>
          ) : (
            <>
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {noticiasVisiveis.map((noticia) => (
                  <article
                    key={noticia.id}
                    className="group overflow-hidden rounded-2xl border border-[#eee9df] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    <Link
                      to={`/noticias/${noticia.slug}`}
                      className="block"
                    >
                      <div className="relative aspect-[16/10] overflow-hidden bg-[#eee9df]">
                        {noticia.imagem_capa ? (
                          <img
                            src={noticia.imagem_capa}
                            alt={noticia.titulo}
                            loading="lazy"
                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center text-[#9b7842]">
                            <Church size={48} />
                          </div>
                        )}

                        <span className="absolute bottom-4 left-4 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#315b40] shadow">
                          {noticia.categoria}
                        </span>
                      </div>
                    </Link>

                    <div className="p-6">
                      <span className="flex items-center gap-2 text-sm text-gray-500">
                        <CalendarDays size={15} />

                        {new Date(
                          noticia.publicada_em || noticia.created_at
                        ).toLocaleDateString('pt-BR')}
                      </span>

                      <h3 className="mt-4 text-xl font-semibold leading-snug text-[#24352b]">
                        {noticia.titulo}
                      </h3>

                      {noticia.resumo && (
                        <p className="mt-3 line-clamp-3 text-sm leading-7 text-gray-600">
                          {noticia.resumo}
                        </p>
                      )}

                      <Link
                        to={`/noticias/${noticia.slug}`}
                        className="mt-6 inline-flex items-center gap-2 font-semibold text-[#315b40] transition hover:gap-3"
                      >
                        Ler notícia
                        <ArrowUpRight size={18} />
                      </Link>
                    </div>
                  </article>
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
                      {noticiasFiltradas.length}
                    </strong>{' '}
                    notícias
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
                      .filter((pagina) => {
                        return (
                          pagina === 1 ||
                          pagina === totalPaginas ||
                          Math.abs(pagina - paginaAtual) <= 1
                        )
                      })
                      .map((pagina, index, paginas) => {
                        const anterior = paginas[index - 1]
                        const mostrarReticencias =
                          anterior !== undefined &&
                          pagina - anterior > 1

                        return (
                          <span
                            key={pagina}
                            className="contents"
                          >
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
                                paginaAtual === pagina
                                  ? 'page'
                                  : undefined
                              }
                              className={`h-11 min-w-11 rounded-xl border px-3 text-sm font-semibold transition ${paginaAtual === pagina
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

              {totalPaginas <= 1 && noticiasFiltradas.length > 0 && (
                <p className="mt-10 pt-6 text-center text-sm text-gray-500">
                  {noticiasFiltradas.length}{' '}
                  {noticiasFiltradas.length === 1
                    ? 'notícia publicada'
                    : 'notícias publicadas'}
                </p>
              )}
            </>
          )}
        </section>
      </main>

      <Footer />
    </>
  )
}
