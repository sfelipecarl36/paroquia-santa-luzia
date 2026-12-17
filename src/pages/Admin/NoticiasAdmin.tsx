import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Eye, Newspaper, Pencil, Plus, Search, Trash2 } from 'lucide-react'

import { supabase } from '../../services/supabase'
import { excluirNoticia } from '../../services/noticiasService'
import AdminLayout from '../../components/layout/AdminLayout'
import Alert from '../../components/ui/Alert'
import { ConfirmDialog } from '../../components/ui/Dialog'
import { EmptyState, ErrorState, LoadingState } from '../../components/ui/States'
import { formatarDataCurta } from '../../lib/format'

interface Noticia {
  id: string
  titulo: string
  slug: string
  categoria: string
  status: string
  created_at: string
  imagem_capa: string | null
}

const filtros = [
  { valor: 'todas', rotulo: 'Todas' },
  { valor: 'publicada', rotulo: 'Publicadas' },
  { valor: 'rascunho', rotulo: 'Rascunhos' },
]

export default function NoticiasAdmin() {
  const [noticias, setNoticias] = useState<Noticia[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('todas')
  const [error, setError] = useState('')

  const [paraExcluir, setParaExcluir] = useState<Noticia | null>(null)
  const [excluindo, setExcluindo] = useState(false)
  const [feedback, setFeedback] = useState<{ tom: 'success' | 'error'; texto: string } | null>(null)

  const carregarNoticias = useCallback(async () => {
    setLoading(true)
    setError('')

    try {
      const { data, error } = await supabase
        .from('noticias')
        .select('id, titulo, slug, categoria, status, created_at, imagem_capa')
        .order('created_at', { ascending: false })

      if (error) throw error

      setNoticias(data ?? [])
    } catch (err) {
      console.error(err)
      setError('Não foi possível carregar as notícias.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void carregarNoticias()
  }, [carregarNoticias])

  async function confirmarExclusao() {
    if (!paraExcluir) return

    setExcluindo(true)

    try {
      await excluirNoticia(paraExcluir.id)

      setNoticias((current) => current.filter((item) => item.id !== paraExcluir.id))
      setFeedback({ tom: 'success', texto: `“${paraExcluir.titulo}” foi excluída.` })
    } catch (err) {
      console.error(err)
      setFeedback({ tom: 'error', texto: 'Não foi possível excluir a notícia.' })
    } finally {
      setExcluindo(false)
      setParaExcluir(null)
    }
  }

  const contagem = useMemo(
    () => ({
      todas: noticias.length,
      publicada: noticias.filter((n) => n.status === 'publicada').length,
      rascunho: noticias.filter((n) => n.status === 'rascunho').length,
    }),
    [noticias],
  )

  const filtradas = noticias.filter((noticia) => {
    const correspondeBusca = noticia.titulo.toLowerCase().includes(search.toLowerCase())
    const correspondeStatus = filter === 'todas' || noticia.status === filter
    return correspondeBusca && correspondeStatus
  })

  return (
    <AdminLayout
      eyebrow="Conteúdo do site"
      title="Notícias"
      description="Gerencie as notícias e comunicados da paróquia."
      actions={
        <Link to="/admin/noticias/nova" className="btn btn-square">
          <Plus size={17} aria-hidden="true" />
          Nova notícia
        </Link>
      }
    >
      {feedback && (
        <Alert tone={feedback.tom} onClose={() => setFeedback(null)} className="mb-6">
          {feedback.texto}
        </Alert>
      )}

      <section className="card overflow-hidden">
        <div className="flex flex-col gap-4 border-b border-sand p-4 sm:p-5 md:flex-row md:items-center md:justify-between">
          <div role="group" aria-label="Filtrar por status" className="flex flex-wrap gap-2">
            {filtros.map((f) => {
              const ativo = filter === f.valor
              return (
                <button
                  key={f.valor}
                  type="button"
                  onClick={() => setFilter(f.valor)}
                  aria-pressed={ativo}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    ativo ? 'bg-pine-900 text-white' : 'bg-parchment text-ink-soft hover:bg-sand'
                  }`}
                >
                  {f.rotulo}
                  <span className={`text-xs ${ativo ? 'text-gold-300' : 'text-ink-mute'}`}>
                    {contagem[f.valor as keyof typeof contagem]}
                  </span>
                </button>
              )
            })}
          </div>

          <div className="input-group md:w-72">
            <Search size={17} aria-hidden="true" />
            <label htmlFor="busca-noticias" className="sr-only">Pesquisar notícia</label>
            <input
              id="busca-noticias"
              type="search"
              className="input"
              placeholder="Pesquisar notícia..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {error ? (
          <div className="p-5">
            <ErrorState message={error} onRetry={() => void carregarNoticias()} />
          </div>
        ) : loading ? (
          <LoadingState label="Carregando publicações..." />
        ) : filtradas.length === 0 ? (
          <div className="p-5">
            <EmptyState
              icon={<Newspaper size={22} aria-hidden="true" />}
              title="Nenhuma notícia encontrada"
              description={
                noticias.length === 0
                  ? 'Cadastre uma notícia para começar a preencher seu portal.'
                  : 'Ajuste a busca ou o filtro para ver outras publicações.'
              }
              action={
                noticias.length === 0 ? (
                  <Link to="/admin/noticias/nova" className="btn btn-sm">
                    <Plus size={15} aria-hidden="true" />
                    Nova notícia
                  </Link>
                ) : undefined
              }
            />
          </div>
        ) : (
          <>
            {/* Tabela (desktop largo) */}
            <div className="hidden overflow-x-auto xl:block">
              <table className="table">
                <caption className="sr-only">Lista de notícias</caption>
                <thead>
                  <tr>
                    <th scope="col">Notícia</th>
                    <th scope="col">Categoria</th>
                    <th scope="col">Data</th>
                    <th scope="col">Status</th>
                    <th scope="col" className="text-right">Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {filtradas.map((noticia) => (
                    <tr key={noticia.id}>
                      <td>
                        <div className="flex items-center gap-3">
                          <Capa src={noticia.imagem_capa} />
                          <Link
                            to={`/admin/noticias/editar/${noticia.id}`}
                            className="line-clamp-2 max-w-md font-medium text-ink hover:text-pine-800"
                          >
                            {noticia.titulo}
                          </Link>
                        </div>
                      </td>
                      <td className="whitespace-nowrap">{noticia.categoria}</td>
                      <td className="whitespace-nowrap">{formatarDataCurta(noticia.created_at)}</td>
                      <td><Status status={noticia.status} /></td>
                      <td>
                        <Acoes noticia={noticia} onExcluir={() => setParaExcluir(noticia)} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Lista (mobile e tablet) */}
            <ul className="divide-y divide-sand xl:hidden">
              {filtradas.map((noticia) => (
                <li key={noticia.id} className="flex gap-3 p-4">
                  <Capa src={noticia.imagem_capa} />
                  <div className="min-w-0 flex-1">
                    <Link
                      to={`/admin/noticias/editar/${noticia.id}`}
                      className="line-clamp-2 font-medium text-ink"
                    >
                      {noticia.titulo}
                    </Link>
                    <p className="mt-1 text-xs text-ink-mute">
                      {noticia.categoria} · {formatarDataCurta(noticia.created_at)}
                    </p>
                    <div className="mt-3 flex items-center justify-between gap-2">
                      <Status status={noticia.status} />
                      <Acoes noticia={noticia} onExcluir={() => setParaExcluir(noticia)} />
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </>
        )}
      </section>

      <ConfirmDialog
        open={paraExcluir !== null}
        title="Excluir esta notícia?"
        description={
          paraExcluir
            ? `“${paraExcluir.titulo}” será removida permanentemente do site e do painel. Esta ação não pode ser desfeita.`
            : ''
        }
        confirmLabel="Excluir notícia"
        loading={excluindo}
        onConfirm={() => void confirmarExclusao()}
        onCancel={() => setParaExcluir(null)}
      />
    </AdminLayout>
  )
}

function Capa({ src }: { src: string | null }) {
  return src ? (
    <img src={src} alt="" loading="lazy" className="h-12 w-16 shrink-0 rounded-md object-cover" />
  ) : (
    <span className="flex h-12 w-16 shrink-0 items-center justify-center rounded-md bg-parchment text-ink-mute">
      <Newspaper size={18} aria-hidden="true" />
    </span>
  )
}

function Status({ status }: { status: string }) {
  return (
    <span className={`badge badge-dot ${status === 'publicada' ? 'badge-success' : 'badge-warning'}`}>
      {status === 'publicada' ? 'Publicada' : 'Rascunho'}
    </span>
  )
}

function Acoes({ noticia, onExcluir }: { noticia: Noticia; onExcluir: () => void }) {
  return (
    <div className="flex items-center justify-end gap-1.5">
      {noticia.status === 'publicada' && noticia.slug && (
        <a
          href={`/noticias/${noticia.slug}`}
          target="_blank"
          rel="noopener noreferrer"
          className="icon-btn"
          aria-label={`Visualizar “${noticia.titulo}” no site (nova aba)`}
          title="Ver no site"
        >
          <Eye size={16} aria-hidden="true" />
        </a>
      )}
      <Link
        to={`/admin/noticias/editar/${noticia.id}`}
        className="icon-btn"
        aria-label={`Editar “${noticia.titulo}”`}
        title="Editar"
      >
        <Pencil size={16} aria-hidden="true" />
      </Link>
      <button
        type="button"
        className="icon-btn icon-btn--danger"
        onClick={onExcluir}
        aria-label={`Excluir “${noticia.titulo}”`}
        title="Excluir"
      >
        <Trash2 size={16} aria-hidden="true" />
      </button>
    </div>
  )
}
