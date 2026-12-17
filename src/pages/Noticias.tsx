import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Church, Newspaper, Search, X } from 'lucide-react'

import SEO from '../components/SEO'
import PageHero from '../components/ui/PageHero'
import Pagination from '../components/ui/Pagination'
import { EmptyState, ErrorState } from '../components/ui/States'
import { dataDaNoticia, formatarDataCurta, plural } from '../lib/format'
import { listarNoticiasPublicas, type Noticia } from '../services/noticiasService'

const NOTICIAS_POR_PAGINA = 9

type Ordenacao = 'recentes' | 'antigas' | 'az' | 'za'

function NoticiaCard({ noticia, index }: { noticia: Noticia; index: number }) {
  const data = dataDaNoticia(noticia)

  return (
    <article
      className="group flex flex-col"
      data-reveal="up"
      style={{ '--reveal-delay': `${(index % 3) * 90}ms` } as React.CSSProperties}
    >
      <Link to={`/noticias/${noticia.slug}`} className="flex h-full flex-col">
        <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-linen">
          {noticia.imagem_capa ? (
            <img
              src={noticia.imagem_capa}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover transition duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.05]"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-gold-600">
              <Church size={40} aria-hidden="true" />
            </div>
          )}
          <span className="badge absolute left-4 top-4 bg-ivory/95 text-pine-800 backdrop-blur">
            {noticia.categoria}
          </span>
        </div>

        <div className="flex flex-1 flex-col pt-5">
          <p className="meta text-[11px]">
            <time dateTime={data}>{formatarDataCurta(data)}</time>
          </p>
          <h3 className="heading mt-2.5 text-[1.55rem] leading-snug transition-colors group-hover:text-pine-700">
            {noticia.titulo}
          </h3>
          {noticia.resumo && (
            <p className="mt-3 line-clamp-3 text-[15px] leading-7 text-ink-soft">{noticia.resumo}</p>
          )}
          <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-pine-700">
            Ler notícia
            <ArrowUpRight
              size={15}
              aria-hidden="true"
              className="transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </span>
        </div>
      </Link>
    </article>
  )
}

export default function Noticias() {
  const [noticias, setNoticias] = useState<Noticia[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  const [pesquisa, setPesquisa] = useState('')
  const [categoria, setCategoria] = useState('todas')
  const [ordenacao, setOrdenacao] = useState<Ordenacao>('recentes')
  const [paginaAtual, setPaginaAtual] = useState(1)

  const carregar = useCallback(async () => {
    setLoading(true)
    setError(false)
    try {
      const resultado = await listarNoticiasPublicas()
      setNoticias(resultado.filter((n) => n.status === 'publicada'))
    } catch (err) {
      console.error('Erro ao carregar notícias:', err)
      setError(true)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void carregar()
  }, [carregar])

  const categorias = useMemo(
    () => Array.from(new Set(noticias.map((n) => n.categoria).filter(Boolean))).sort((a, b) => a.localeCompare(b, 'pt-BR')),
    [noticias],
  )

  const filtradas = useMemo(() => {
    const termo = pesquisa.trim().toLocaleLowerCase('pt-BR')

    const resultado = noticias.filter((n) => {
      if (categoria !== 'todas' && n.categoria !== categoria) return false
      if (!termo) return true
      return (
        n.titulo.toLocaleLowerCase('pt-BR').includes(termo) ||
        (n.resumo || '').toLocaleLowerCase('pt-BR').includes(termo) ||
        (n.categoria || '').toLocaleLowerCase('pt-BR').includes(termo)
      )
    })

    resultado.sort((a, b) => {
      if (ordenacao === 'az') return a.titulo.localeCompare(b.titulo, 'pt-BR')
      if (ordenacao === 'za') return b.titulo.localeCompare(a.titulo, 'pt-BR')
      const diff = new Date(dataDaNoticia(a)).getTime() - new Date(dataDaNoticia(b)).getTime()
      return ordenacao === 'antigas' ? diff : -diff
    })

    return resultado
  }, [noticias, pesquisa, categoria, ordenacao])

  const totalPaginas = Math.ceil(filtradas.length / NOTICIAS_POR_PAGINA)
  const pagina = Math.min(paginaAtual, Math.max(totalPaginas, 1))
  const visiveis = filtradas.slice((pagina - 1) * NOTICIAS_POR_PAGINA, pagina * NOTICIAS_POR_PAGINA)

  const filtrosAtivos = Boolean(pesquisa) || categoria !== 'todas' || ordenacao !== 'recentes'

  function limparFiltros() {
    setPesquisa('')
    setCategoria('todas')
    setOrdenacao('recentes')
    setPaginaAtual(1)
  }

  function irParaPagina(p: number) {
    if (p < 1 || p > totalPaginas) return
    setPaginaAtual(p)
    document.getElementById('lista-noticias')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <SEO
        title="Notícias"
        description="Acompanhe os acontecimentos, celebrações, eventos e comunicados da Paróquia Santa Luzia do Bom Futuro, em Belém do Pará."
      />

      <PageHero
        eyebrow="Vida em comunidade"
        breadcrumb="Notícias"
        title={
          <>
            Notícias da <em>nossa comunidade.</em>
          </>
        }
        description="Acompanhe os acontecimentos, celebrações e comunicados da Paróquia Santa Luzia do Bom Futuro."
      />

      <section id="lista-noticias" className="section-tight scroll-mt-[var(--header-h)] bg-ivory">
        <div className="container-site">
          {!loading && !error && noticias.length > 0 && (
            <div className="mb-12 border-b border-sand pb-8">
              <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_220px_220px]">
                <div className="field">
                  <label htmlFor="pesquisa-noticias" className="sr-only">
                    Pesquisar notícias
                  </label>
                  <div className="input-group">
                    <Search size={17} aria-hidden="true" />
                    <input
                      id="pesquisa-noticias"
                      type="search"
                      value={pesquisa}
                      onChange={(e) => {
                        setPesquisa(e.target.value)
                        setPaginaAtual(1)
                      }}
                      placeholder="Pesquisar por título, resumo ou categoria"
                      className="input pr-11"
                    />
                    {pesquisa && (
                      <button
                        type="button"
                        onClick={() => setPesquisa('')}
                        aria-label="Limpar pesquisa"
                        className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-2 text-ink-mute transition hover:bg-linen hover:text-ink"
                      >
                        <X size={16} aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="categoria-noticias" className="sr-only">
                    Categoria
                  </label>
                  <select
                    id="categoria-noticias"
                    value={categoria}
                    onChange={(e) => {
                      setCategoria(e.target.value)
                      setPaginaAtual(1)
                    }}
                    className="input"
                  >
                    <option value="todas">Todas as categorias</option>
                    {categorias.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="ordenacao-noticias" className="sr-only">
                    Ordenar por
                  </label>
                  <select
                    id="ordenacao-noticias"
                    value={ordenacao}
                    onChange={(e) => {
                      setOrdenacao(e.target.value as Ordenacao)
                      setPaginaAtual(1)
                    }}
                    className="input"
                  >
                    <option value="recentes">Mais recentes</option>
                    <option value="antigas">Mais antigas</option>
                    <option value="az">Título (A–Z)</option>
                    <option value="za">Título (Z–A)</option>
                  </select>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-sm">
                <p className="text-ink-mute" aria-live="polite">
                  {plural(filtradas.length, 'notícia encontrada', 'notícias encontradas')}
                </p>
                {filtrosAtivos && (
                  <button
                    type="button"
                    onClick={limparFiltros}
                    className="inline-flex items-center gap-1.5 font-semibold text-pine-700 transition hover:text-pine-900"
                  >
                    <X size={14} aria-hidden="true" />
                    Limpar filtros
                  </button>
                )}
              </div>
            </div>
          )}

          {loading ? (
            <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3" aria-busy="true" aria-label="Carregando notícias">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i}>
                  <div className="skeleton aspect-[16/10] rounded-xl" />
                  <div className="skeleton mt-5 h-3 w-24" />
                  <div className="skeleton mt-3 h-6 w-4/5" />
                  <div className="skeleton mt-2 h-6 w-3/5" />
                </div>
              ))}
            </div>
          ) : error ? (
            <ErrorState message="Não foi possível carregar as notícias. Tente novamente mais tarde." onRetry={carregar} />
          ) : noticias.length === 0 ? (
            <EmptyState
              icon={<Newspaper size={24} aria-hidden="true" />}
              title="Ainda não há notícias publicadas"
              description="Em breve teremos novidades para compartilhar com você."
            />
          ) : filtradas.length === 0 ? (
            <EmptyState
              icon={<Search size={24} aria-hidden="true" />}
              title="Nenhuma notícia encontrada"
              description="Não encontramos notícias com esses filtros. Tente outros termos."
              action={
                <button type="button" onClick={limparFiltros} className="btn btn-sm">
                  <X size={15} aria-hidden="true" />
                  Limpar pesquisa e filtros
                </button>
              }
            />
          ) : (
            <>
              <div className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
                {visiveis.map((noticia, index) => (
                  <NoticiaCard key={noticia.id} noticia={noticia} index={index} />
                ))}
              </div>

              {totalPaginas > 1 && (
                <div className="mt-16 flex flex-col items-center gap-4 border-t border-sand pt-10">
                  <Pagination paginaAtual={pagina} totalPaginas={totalPaginas} onChange={irParaPagina} rotulo="Páginas de notícias" />
                  <p className="text-xs text-ink-mute">
                    Exibindo {(pagina - 1) * NOTICIAS_POR_PAGINA + 1}–
                    {Math.min(pagina * NOTICIAS_POR_PAGINA, filtradas.length)} de {filtradas.length}
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </>
  )
}
