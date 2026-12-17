import { useEffect, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Eye,
  FileText,
  HandHeart,
  Images,
  Newspaper,
  Plus,
} from 'lucide-react'

import { supabase } from '../../services/supabase'
import { listarHorariosMissas } from '../../services/missasService'
import { buscarConfiguracaoDoacoes } from '../../services/doacoesService'
import { useAuth } from '../../contexts/AuthContext'
import AdminLayout from '../../components/layout/AdminLayout'
import Alert from '../../components/ui/Alert'
import { EmptyState } from '../../components/ui/States'
import { formatarDataCurta } from '../../lib/format'

interface Stats {
  total: number
  published: number
  drafts: number
}

interface Extras {
  horariosAtivos: number | null
  horariosTotal: number | null
  fotos: number | null
  pixAtivo: boolean | null
}

interface RecentNews {
  id: string
  titulo: string
  status: string
  created_at: string
}

function saudacao() {
  const hora = new Date().getHours()
  if (hora < 12) return 'Bom dia'
  if (hora < 18) return 'Boa tarde'
  return 'Boa noite'
}

export default function Dashboard() {
  const { admin } = useAuth()

  const [stats, setStats] = useState<Stats>({ total: 0, published: 0, drafts: 0 })
  const [extras, setExtras] = useState<Extras>({
    horariosAtivos: null,
    horariosTotal: null,
    fotos: null,
    pixAtivo: null,
  })
  const [recentNews, setRecentNews] = useState<RecentNews[]>([])
  const [loading, setLoading] = useState(true)
  const [erro, setErro] = useState('')

  useEffect(() => {
    async function carregarDashboard() {
      try {
        const [total, published, drafts, recent] = await Promise.all([
          supabase.from('noticias').select('id', { count: 'exact', head: true }),
          supabase.from('noticias').select('id', { count: 'exact', head: true }).eq('status', 'publicada'),
          supabase.from('noticias').select('id', { count: 'exact', head: true }).eq('status', 'rascunho'),
          supabase.from('noticias')
            .select('id, titulo, status, created_at')
            .order('created_at', { ascending: false })
            .limit(5),
        ])

        if (total.error) throw total.error
        if (published.error) throw published.error
        if (drafts.error) throw drafts.error
        if (recent.error) throw recent.error

        setStats({
          total: total.count ?? 0,
          published: published.count ?? 0,
          drafts: drafts.count ?? 0,
        })

        setRecentNews(recent.data ?? [])
      } catch (error) {
        console.error('Erro ao carregar dashboard:', error)
        setErro('Não foi possível carregar os dados das notícias.')
      }

      // Indicadores das demais áreas: falhas aqui não bloqueiam o painel.
      const [horarios, fotos, doacoes] = await Promise.allSettled([
        listarHorariosMissas(),
        supabase.from('galeria').select('id', { count: 'exact', head: true }),
        buscarConfiguracaoDoacoes(),
      ])

      setExtras({
        horariosAtivos:
          horarios.status === 'fulfilled' ? horarios.value.filter((h) => h.ativo).length : null,
        horariosTotal: horarios.status === 'fulfilled' ? horarios.value.length : null,
        fotos:
          fotos.status === 'fulfilled' && !fotos.value.error ? fotos.value.count ?? 0 : null,
        pixAtivo:
          doacoes.status === 'fulfilled' ? Boolean(doacoes.value?.pix_ativo && doacoes.value?.chave_pix) : null,
      })

      setLoading(false)
    }

    void carregarDashboard()
  }, [])

  const valor = (n: number | null) => (loading ? '—' : n === null ? '—' : n)

  return (
    <AdminLayout
      eyebrow="Painel administrativo"
      title="Visão geral"
      description={`${saudacao()}, ${admin?.nome || 'Administrador'}. Este é o centro de administração da Paróquia Santa Luzia do Bom Futuro.`}
      actions={
        <Link to="/admin/noticias/nova" className="btn btn-square">
          <Plus size={17} aria-hidden="true" />
          Nova notícia
        </Link>
      }
    >
      {erro && <Alert tone="error" className="mb-6">{erro}</Alert>}

      <section aria-label="Indicadores de notícias" className="grid gap-4 sm:grid-cols-3">
        <Indicador
          icone={<Newspaper size={20} aria-hidden="true" />}
          rotulo="Total de notícias"
          valor={valor(stats.total)}
          detalhe="Publicações cadastradas"
          destaque
        />
        <Indicador
          icone={<Eye size={20} aria-hidden="true" />}
          rotulo="Publicadas"
          valor={valor(stats.published)}
          detalhe="Visíveis no site"
        />
        <Indicador
          icone={<FileText size={20} aria-hidden="true" />}
          rotulo="Rascunhos"
          valor={valor(stats.drafts)}
          detalhe="Aguardando publicação"
        />
      </section>

      <div className="mt-8 grid gap-8 xl:grid-cols-[1.6fr_1fr]">
        <section className="card overflow-hidden" aria-labelledby="titulo-recentes">
          <div className="flex items-center justify-between gap-4 border-b border-sand px-6 py-5">
            <div>
              <h2 id="titulo-recentes" className="heading heading-sm">Notícias recentes</h2>
              <p className="mt-1 text-sm text-ink-mute">Últimas publicações cadastradas no sistema.</p>
            </div>
            <Link to="/admin/noticias" className="link-arrow shrink-0 text-sm">
              Ver todas <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          {loading ? (
            <ul className="divide-y divide-sand" aria-busy="true">
              {Array.from({ length: 4 }).map((_, i) => (
                <li key={i} className="flex items-center gap-4 px-6 py-4">
                  <span className="skeleton h-10 w-10 rounded-lg" />
                  <span className="flex-1 space-y-2">
                    <span className="skeleton block h-3.5 w-3/4 rounded" />
                    <span className="skeleton block h-3 w-24 rounded" />
                  </span>
                </li>
              ))}
            </ul>
          ) : recentNews.length === 0 ? (
            <div className="p-6">
              <EmptyState
                icon={<Newspaper size={22} aria-hidden="true" />}
                title="Nenhuma notícia cadastrada"
                description="Suas publicações aparecerão aqui."
              />
            </div>
          ) : (
            <ul className="divide-y divide-sand">
              {recentNews.map((item) => (
                <li key={item.id}>
                  <Link
                    to={`/admin/noticias/editar/${item.id}`}
                    className="group flex items-center gap-4 px-6 py-4 transition-colors hover:bg-[#fcfaf5]"
                  >
                    <span className="icon-tile h-10 w-10 shrink-0 rounded-lg">
                      <CalendarDays size={18} aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-medium text-ink group-hover:text-pine-800">
                        {item.titulo}
                      </span>
                      <span className="mt-0.5 block text-xs text-ink-mute">
                        {formatarDataCurta(item.created_at)}
                      </span>
                    </span>
                    <span className={`badge badge-dot ${item.status === 'publicada' ? 'badge-success' : 'badge-warning'}`}>
                      {item.status === 'publicada' ? 'Publicada' : 'Rascunho'}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section aria-labelledby="titulo-areas">
          <h2 id="titulo-areas" className="heading heading-sm mb-4">Outras áreas do site</h2>
          <div className="space-y-3">
            <Atalho
              to="/admin/missas"
              icone={<CalendarDays size={19} aria-hidden="true" />}
              titulo="Horários de missas"
              detalhe={
                loading || extras.horariosAtivos === null
                  ? 'Gerencie as celebrações'
                  : `${extras.horariosAtivos} ativo${extras.horariosAtivos === 1 ? '' : 's'} de ${extras.horariosTotal}`
              }
            />
            <Atalho
              to="/admin/galeria"
              icone={<Images size={19} aria-hidden="true" />}
              titulo="Galeria de fotos"
              detalhe={
                loading || extras.fotos === null
                  ? 'Gerencie as fotografias'
                  : `${extras.fotos} fotografia${extras.fotos === 1 ? '' : 's'} publicada${extras.fotos === 1 ? '' : 's'}`
              }
            />
            <Atalho
              to="/admin/doacoes"
              icone={<HandHeart size={19} aria-hidden="true" />}
              titulo="Dízimo e doações"
              detalhe="Textos e dados do PIX"
              status={
                loading || extras.pixAtivo === null
                  ? undefined
                  : extras.pixAtivo
                    ? { texto: 'PIX ativo', tom: 'badge-success' }
                    : { texto: 'PIX inativo', tom: 'badge-neutral' }
              }
            />
          </div>
        </section>
      </div>
    </AdminLayout>
  )
}

function Indicador({
  icone,
  rotulo,
  valor,
  detalhe,
  destaque = false,
}: {
  icone: ReactNode
  rotulo: string
  valor: ReactNode
  detalhe: string
  destaque?: boolean
}) {
  return (
    <article
      className={`relative overflow-hidden rounded-xl border p-6 ${
        destaque ? 'border-pine-900 bg-pine-900 text-white' : 'border-sand bg-white'
      }`}
    >
      <div className="flex items-center justify-between">
        <p className={`text-sm font-medium ${destaque ? 'text-white/70' : 'text-ink-mute'}`}>{rotulo}</p>
        <span className={`icon-tile h-10 w-10 rounded-full ${destaque ? 'icon-tile--dark' : 'icon-tile--gold'}`}>
          {icone}
        </span>
      </div>
      <p className={`numeral mt-5 text-5xl ${destaque ? 'text-gold-300' : 'text-ink'}`}>{valor}</p>
      <p className={`mt-2 text-xs ${destaque ? 'text-white/55' : 'text-ink-mute'}`}>{detalhe}</p>
    </article>
  )
}

function Atalho({
  to,
  icone,
  titulo,
  detalhe,
  status,
}: {
  to: string
  icone: ReactNode
  titulo: string
  detalhe: string
  status?: { texto: string; tom: string }
}) {
  return (
    <Link to={to} className="card card-interactive group flex items-center gap-4 p-5">
      <span className="icon-tile h-11 w-11 shrink-0 rounded-lg">{icone}</span>
      <span className="min-w-0 flex-1">
        <span className="block font-semibold text-ink">{titulo}</span>
        <span className="mt-0.5 block text-sm text-ink-mute">{detalhe}</span>
      </span>
      {status && <span className={`badge ${status.tom}`}>{status.texto}</span>}
      <ArrowUpRight
        size={17}
        aria-hidden="true"
        className="shrink-0 text-ink-mute transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-pine-800"
      />
    </Link>
  )
}
