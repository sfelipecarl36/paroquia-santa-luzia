import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { CalendarDays, Clock3, Info, MapPin } from 'lucide-react'

import SEO from '../components/SEO'
import PageHero from '../components/ui/PageHero'
import { EmptyState, ErrorState } from '../components/ui/States'
import { diasSemana, formatarHora, plural } from '../lib/format'
import { agruparPorDia, calcularProximaCelebracao } from '../lib/missas'
import { listarHorariosMissasPublicos, type HorarioMissa } from '../services/missasService'

function dataDeHoje() {
  return new Intl.DateTimeFormat('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(new Date())
}

export default function Missas() {
  const [horarios, setHorarios] = useState<HorarioMissa[]>([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  const [hoje] = useState(() => new Date())
  const diaAtual = diasSemana[hoje.getDay()]
  const diaAmanha = diasSemana[(hoje.getDay() + 1) % 7]

  const carregar = useCallback(async () => {
    try {
      setCarregando(true)
      setErro('')
      const dados = await listarHorariosMissasPublicos()
      setHorarios(dados.filter((h) => h.ativo))
    } catch (error) {
      console.error('Erro ao carregar horários das missas:', error)
      setErro('Não foi possível carregar os horários. Tente novamente em instantes.')
    } finally {
      setCarregando(false)
    }
  }, [])

  useEffect(() => {
    void carregar()
  }, [carregar])

  const grupos = useMemo(() => agruparPorDia(horarios), [horarios])
  const proxima = useMemo(() => calcularProximaCelebracao(horarios), [horarios])

  return (
    <>
      <SEO
        title="Horários das missas"
        description="Confira os dias e horários das missas e celebrações da Paróquia Santa Luzia do Bom Futuro, no Parque Verde, em Belém do Pará."
        image="/images/interiorigreja-1024.webp"
      />

      <PageHero
        eyebrow="Vida litúrgica"
        breadcrumb="Missas"
        image="/images/interiorigreja-1024.webp"
        title={
          <>
            Um encontro <em>com a fé.</em>
          </>
        }
        description="A Santa Missa é o coração da vida cristã. Confira nossa programação e venha celebrar conosco, em comunidade."
        aside={
          <div aria-live="polite">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-300">
              Próxima celebração
            </p>
            {carregando ? (
              <div className="mt-3 h-12 w-32 rounded-md bg-white/10" aria-hidden="true" />
            ) : proxima ? (
              <>
                <p className="mt-2 flex items-baseline gap-3">
                  <span className="numeral text-5xl font-semibold">{formatarHora(proxima.horario.horario)}</span>
                  <span className="text-sm font-semibold text-gold-300">{proxima.quando}</span>
                </p>
                <p className="mt-2 text-sm text-white/70">
                  {proxima.horario.celebracao} · {proxima.horario.local}
                </p>
              </>
            ) : (
              <p className="mt-2 text-sm text-white/70">Programação em atualização.</p>
            )}
            <p className="mt-5 flex items-center gap-2 border-t border-white/15 pt-4 text-xs capitalize text-white/55">
              <CalendarDays size={13} aria-hidden="true" />
              {dataDeHoje()}
            </p>
          </div>
        }
      />

      <section id="programacao" className="section-tight bg-ivory">
        <div className="container-site">
          <div className="flex flex-col gap-4 border-b border-sand pb-8 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="eyebrow">Programe sua visita</span>
              <h2 className="display display-md mt-5">Programação semanal</h2>
            </div>
            {!carregando && !erro && horarios.length > 0 && (
              <div className="flex flex-wrap items-center gap-3 text-sm text-ink-mute">
                <span>{plural(horarios.length, 'celebração', 'celebrações')} por semana</span>
                <span className="badge badge-pine">Hoje</span>
                <span className="badge badge-gold">Amanhã</span>
              </div>
            )}
          </div>

          <div className="mt-10">
            {carregando ? (
              <div className="grid gap-5 md:grid-cols-2" aria-busy="true" aria-label="Carregando programação">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="skeleton h-56 rounded-2xl" />
                ))}
              </div>
            ) : erro ? (
              <ErrorState message={erro} onRetry={carregar} />
            ) : grupos.length === 0 ? (
              <EmptyState
                icon={<Clock3 size={24} aria-hidden="true" />}
                title="Programação em atualização"
                description="Os horários das celebrações serão divulgados em breve. Acompanhe nossos canais oficiais para novidades."
              />
            ) : (
              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {grupos.map(({ dia, itens }, index) => {
                  const ehHoje = dia === diaAtual
                  const ehAmanha = dia === diaAmanha

                  return (
                    <article
                      key={dia}
                      aria-current={ehHoje ? 'date' : undefined}
                      data-reveal="up"
                      style={{ '--reveal-delay': `${(index % 3) * 90}ms` } as React.CSSProperties}
                      className={`card flex flex-col overflow-hidden ${
                        ehHoje ? 'border-pine-800 ring-1 ring-pine-800' : ''
                      }`}
                    >
                      <header
                        className={`flex items-center justify-between gap-3 px-6 py-5 ${
                          ehHoje ? 'on-dark bg-pine-800 text-white' : 'border-b border-sand bg-parchment'
                        }`}
                      >
                        <div>
                          <h3 className={`font-display text-2xl font-semibold ${ehHoje ? 'text-white' : 'text-pine-800'}`}>
                            {dia}
                          </h3>
                          <p className={`mt-0.5 text-xs ${ehHoje ? 'text-white/65' : 'text-ink-mute'}`}>
                            {plural(itens.length, 'celebração', 'celebrações')}
                          </p>
                        </div>
                        {ehHoje && <span className="badge bg-gold-400 text-pine-900">Hoje</span>}
                        {ehAmanha && <span className="badge badge-gold">Amanhã</span>}
                      </header>

                      <ul className="flex-1 divide-y divide-sand px-6">
                        {itens.map((h) => (
                          <li key={h.id} className="py-5">
                            <div className="flex items-start gap-5">
                              <span className="numeral w-[4.5rem] shrink-0 text-[2rem] font-semibold leading-none text-pine-800">
                                {formatarHora(h.horario)}
                              </span>
                              <div className="min-w-0 border-l border-sand pl-5">
                                <p className="font-semibold text-ink">{h.celebracao}</p>
                                <p className="mt-1 flex items-center gap-1.5 text-sm text-ink-mute">
                                  <MapPin size={13} className="shrink-0 text-gold-600" aria-hidden="true" />
                                  {h.local}
                                </p>
                              </div>
                            </div>
                            {h.observacoes && (
                              <p className="mt-4 flex items-start gap-2 rounded-lg bg-parchment px-3 py-2.5 text-[13px] leading-5 text-ink-soft">
                                <Info size={14} className="mt-0.5 shrink-0 text-gold-600" aria-hidden="true" />
                                {h.observacoes}
                              </p>
                            )}
                          </li>
                        ))}
                      </ul>
                    </article>
                  )
                })}
              </div>
            )}
          </div>

          <aside className="mt-16 flex flex-col gap-6 rounded-2xl border border-gold-200 bg-gold-100/50 p-7 md:flex-row md:items-center md:justify-between md:p-10">
            <div className="flex items-start gap-5">
              <span className="icon-tile icon-tile--dark">
                <Info size={20} aria-hidden="true" />
              </span>
              <div>
                <h2 className="heading heading-md">Celebrações especiais e alterações</h2>
                <p className="mt-2 max-w-xl text-sm leading-6 text-ink-soft">
                  Em caso de solenidades ou alterações excepcionais, os avisos são
                  publicados nas notícias e nos canais oficiais da paróquia.
                </p>
              </div>
            </div>
            <Link to="/noticias" className="btn btn-outline shrink-0">
              Ver avisos
            </Link>
          </aside>
        </div>
      </section>
    </>
  )
}
