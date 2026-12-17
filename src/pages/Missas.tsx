
import { useEffect, useState } from 'react'
import {
  CalendarDays,
  Clock3,
  Church,
  MapPin,
  Info,
  ArrowDown,
  Sparkles,
  Sun,
  Sunrise,
} from 'lucide-react'

import Header from '../components/Header'
import Footer from '../components/Footer'

import {
  listarHorariosMissasPublicos,
  type HorarioMissa,
  type DiaSemana,
} from '../services/missasService'

const diasSemana: DiaSemana[] = [
  'Domingo',
  'Segunda-feira',
  'Terça-feira',
  'Quarta-feira',
  'Quinta-feira',
  'Sexta-feira',
  'Sábado',
]

function obterDiaAtual() {
  return diasSemana[new Date().getDay()]
}

function obterDiaAmanha() {
  const amanha = new Date()
  amanha.setDate(amanha.getDate() + 1)

  return diasSemana[amanha.getDay()]
}

function formatarDataAtual() {
  return new Intl.DateTimeFormat('pt-BR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date())
}

export default function Missas() {
  const [horarios, setHorarios] = useState<HorarioMissa[]>([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  const diaAtual = obterDiaAtual()
  const diaAmanha = obterDiaAmanha()

  useEffect(() => {
    async function carregarHorarios() {
      try {
        setCarregando(true)
        setErro('')

        const dados = await listarHorariosMissasPublicos()
        setHorarios(dados.filter((horario) => horario.ativo))
      } catch (error) {
        console.error('Erro ao carregar horários das missas:', error)
        setErro(
          'Não foi possível carregar os horários. Tente novamente mais tarde.'
        )
      } finally {
        setCarregando(false)
      }
    }

    carregarHorarios()
  }, [])

  const quantidadeCelebracoes = horarios.length

  return (
    <>
      <Header />

      <main className="min-h-screen overflow-hidden bg-[#fffdf8] text-[#25251f]">
        <section className="mass-studio-hero relative overflow-hidden bg-[#173d2b] px-6 pb-20 pt-20 text-white md:pb-28 md:pt-28">
          <div className="pointer-events-none absolute -right-32 -top-40 h-[520px] w-[520px] rounded-full border border-white/[0.08]" />
          <div className="pointer-events-none absolute -right-12 -top-20 h-[360px] w-[360px] rounded-full border border-white/[0.08]" />
          <div className="pointer-events-none absolute -bottom-48 -left-24 h-[420px] w-[420px] rounded-full border border-[#d9c58a]/20" />

          <div className="relative mx-auto grid max-w-6xl gap-12 md:grid-cols-[1fr_280px] md:items-end">
            <div>
              <div className="mb-8 inline-flex items-center gap-3">
                <span className="h-px w-9 bg-[#d9c58a]" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#d9c58a] md:text-xs">
                  Vida litúrgica
                </span>
              </div>

              <h1 className="max-w-3xl font-serif text-5xl font-normal leading-[1.02] tracking-[-0.045em] md:text-7xl lg:text-[88px]">
                Um encontro
                <span className="block italic text-[#d9c58a]">
                  com a fé.
                </span>
              </h1>

              <p className="mt-8 max-w-xl text-sm leading-7 text-white/75 md:text-base md:leading-8">
                A Santa Missa é o coração da vida cristã. Confira nossa
                programação e venha celebrar conosco, em comunidade.
              </p>

              <a
                href="#programacao"
                className="mt-9 inline-flex items-center gap-3 border-b border-[#d9c58a]/60 pb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#f4e7c6] transition-colors hover:border-white hover:text-white"
              >
                Consultar celebrações
                <ArrowDown size={15} />
              </a>
            </div>

            <div className="relative border-t border-white/20 pt-6 md:border-l md:border-t-0 md:pb-2 md:pl-8 md:pt-0">
              <div className="flex items-center gap-2 text-[#d9c58a]">
                <CalendarDays size={16} />
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em]">
                  Nossa programação
                </span>
              </div>

              <p className="mt-4 font-serif text-2xl leading-tight text-white md:text-3xl">
                Celebrações
                <span className="block italic text-white/60">
                  da comunidade.
                </span>
              </p>

              <div className="mt-6 flex items-center gap-2 text-xs text-white/55">
                <Clock3 size={14} />
                {formatarDataAtual()}
              </div>
            </div>
          </div>
        </section>

        <section
          id="programacao"
          className="scroll-mt-24 px-6 py-16 md:py-24"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mb-12 flex flex-col justify-between gap-6 border-b border-[#e8e3d8] pb-8 md:flex-row md:items-end">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#9b7842]">
                  Programe sua visita
                </span>

                <h2 className="mt-4 font-serif text-4xl font-normal leading-tight tracking-tight text-[#173d2b] md:text-5xl">
                  Horários das missas
                </h2>

                <p className="mt-4 max-w-lg text-sm leading-7 text-gray-500 md:text-base">
                  Encontre o melhor momento para participar das celebrações
                  e compartilhar a fé com nossa comunidade.
                </p>
              </div>

              <div className="flex items-center gap-3 text-xs text-gray-500">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f1f2e9] text-[#173d2b]">
                  <Church size={19} />
                </span>
                <span>
                  <strong className="block font-semibold text-[#173d2b]">
                    Paróquia Santa Luzia
                  </strong>
                  <span className="mt-1 block">
                    Bom Futuro · Belém
                  </span>
                </span>
              </div>
            </div>

            {!carregando && !erro && horarios.length > 0 && (
              <div className="mb-8 flex flex-wrap items-center gap-3">
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-gray-400">
                  Identificação dos próximos dias
                </span>

                <span className="inline-flex items-center gap-2 rounded-full border border-[#d9c58a]/60 bg-[#fbf7eb] px-3 py-1.5 text-[11px] font-semibold text-[#80612f]">
                  <Sun size={13} />
                  Hoje
                </span>

                <span className="inline-flex items-center gap-2 rounded-full border border-[#dce5d8] bg-[#f2f5ef] px-3 py-1.5 text-[11px] font-semibold text-[#315b40]">
                  <Sunrise size={13} />
                  Amanhã
                </span>
              </div>
            )}

            {carregando ? (
              <div className="rounded-2xl border border-[#e9e6dc] bg-white px-6 py-20 text-center">
                <div className="mx-auto mb-5 h-9 w-9 animate-spin rounded-full border-2 border-[#e8e8df] border-t-[#315b40]" />
                <p className="text-sm text-gray-500">
                  Carregando programação...
                </p>
              </div>
            ) : erro ? (
              <div className="rounded-2xl border border-red-200 bg-red-50 px-6 py-12 text-center">
                <p className="text-sm text-red-700">{erro}</p>
              </div>
            ) : horarios.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#d9d5c8] bg-white px-6 py-20 text-center">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#f1f3eb]">
                  <Clock3 size={27} className="text-[#315b40]" />
                </div>

                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#9b7842]">
                  Em breve
                </span>

                <h3 className="mt-3 font-serif text-3xl text-[#173d2b]">
                  Programação em atualização
                </h3>

                <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-gray-500">
                  Os horários das celebrações serão divulgados em breve.
                  Acompanhe nossos canais oficiais para novidades.
                </p>
              </div>
            ) : (
              <>
                <div className="mb-6 flex items-center justify-between gap-4">
                  <p className="text-xs text-gray-500">
                    <strong className="font-semibold text-[#173d2b]">
                      {quantidadeCelebracoes}
                    </strong>{' '}
                    {quantidadeCelebracoes === 1
                      ? 'celebração cadastrada'
                      : 'celebrações cadastradas'}
                  </p>

                  <span className="text-[10px] uppercase tracking-[0.16em] text-gray-400">
                    Por dia da semana
                  </span>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  {diasSemana.map((dia, index) => {
                    const horariosDoDia = horarios
                      .filter((horario) => horario.dia_semana === dia)
                      .sort((a, b) =>
                        a.horario.localeCompare(b.horario)
                      )

                    if (horariosDoDia.length === 0) return null

                    const ehHoje = dia === diaAtual
                    const ehAmanha = dia === diaAmanha

                    return (
                      <article
                        key={dia}
                        className={`group relative overflow-hidden rounded-2xl border bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                          ehHoje
                            ? 'border-[#c6a45f] shadow-[0_8px_30px_rgba(155,120,66,0.10)]'
                            : ehAmanha
                              ? 'border-[#b9cbb5] shadow-sm'
                              : 'border-[#e9e6dc] shadow-sm'
                        }`}
                      >
                        {ehHoje && (
                          <div className="absolute right-0 top-0 h-20 w-20 overflow-hidden">
                            <div className="absolute right-[-35px] top-[15px] w-[130px] rotate-45 bg-[#d9c58a] py-1 text-center text-[9px] font-bold uppercase tracking-[0.14em] text-[#173d2b]">
                              Hoje
                            </div>
                          </div>
                        )}

                        <div
                          className={`flex items-center justify-between gap-3 px-6 py-5 ${
                            ehHoje
                              ? 'bg-[#f8f3e7]'
                              : ehAmanha
                                ? 'bg-[#f0f4ed]'
                                : 'bg-[#f7f7f2]'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div
                              className={`flex h-11 w-11 items-center justify-center rounded-full ${
                                ehHoje
                                  ? 'bg-[#173d2b] text-[#d9c58a]'
                                  : 'bg-[#e8eee4] text-[#315b40]'
                              }`}
                            >
                              <CalendarDays size={19} />
                            </div>

                            <div>
                              <h3 className="font-serif text-xl text-[#173d2b]">
                                {dia}
                              </h3>
                              <p className="mt-0.5 text-[10px] uppercase tracking-[0.15em] text-gray-400">
                                {horariosDoDia.length}{' '}
                                {horariosDoDia.length === 1
                                  ? 'celebração'
                                  : 'celebrações'}
                              </p>
                            </div>
                          </div>

                          {ehHoje && (
                            <span className="mr-10 inline-flex items-center gap-1.5 rounded-full bg-[#173d2b] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#f3e5bd]">
                              <Sun size={12} />
                              Hoje
                            </span>
                          )}

                          {ehAmanha && (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#cbd8c6] bg-white px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#315b40]">
                              <Sunrise size={12} />
                              Amanhã
                            </span>
                          )}
                        </div>

                        <div className="divide-y divide-[#f0eee8] px-6">
                          {horariosDoDia.map((horario) => (
                            <div key={horario.id} className="py-5">
                              <div className="flex flex-wrap items-center justify-between gap-4">
                                <div className="min-w-0 flex-1">
                                  <h4 className="font-semibold text-[#25251f]">
                                    {horario.celebracao}
                                  </h4>

                                  <p className="mt-2 flex items-center gap-2 text-xs text-gray-500">
                                    <MapPin
                                      size={14}
                                      className="shrink-0 text-[#9b7842]"
                                    />
                                    {horario.local}
                                  </p>
                                </div>

                                <div className="flex shrink-0 items-center gap-2 rounded-xl bg-[#f3f4ed] px-4 py-3 font-semibold tabular-nums text-[#173d2b]">
                                  <Clock3 size={16} />
                                  {horario.horario.slice(0, 5)}
                                </div>
                              </div>

                              {horario.observacoes && (
                                <p className="mt-4 flex items-start gap-2 border-t border-[#f0eee8] pt-3 text-xs leading-6 text-gray-500">
                                  <Info
                                    size={14}
                                    className="mt-1 shrink-0 text-[#9b7842]"
                                  />
                                  {horario.observacoes}
                                </p>
                              )}
                            </div>
                          ))}
                        </div>

                        {ehHoje && (
                          <div className="h-1 w-full bg-[#d9c58a]" />
                        )}

                        {ehAmanha && (
                          <div className="h-1 w-full bg-[#b9cbb5]" />
                        )}
                      </article>
                    )
                  })}
                </div>
              </>
            )}

            <div className="relative mt-16 overflow-hidden rounded-2xl bg-[#f3f1e8] p-7 md:mt-20 md:p-10">
              <div className="pointer-events-none absolute -right-10 -top-20 h-64 w-64 rounded-full border border-[#d9c58a]/40" />
              <div className="pointer-events-none absolute -right-2 -top-12 h-48 w-48 rounded-full border border-[#d9c58a]/30" />

              <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#173d2b] text-[#d9c58a]">
                    <Church size={22} />
                  </div>

                  <div className="max-w-xl">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#9b7842]">
                      Comunidade e fé
                    </span>

                    <h3 className="mt-2 font-serif text-2xl text-[#173d2b] md:text-3xl">
                      Venha celebrar conosco.
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-gray-600">
                      Participe das celebrações e fortaleça sua caminhada
                      de fé junto à nossa comunidade paroquial. Em caso de
                      alterações excepcionais, acompanhe os comunicados
                      oficiais da paróquia.
                    </p>
                  </div>
                </div>

                <div className="shrink-0 border-t border-[#d9d2bf] pt-5 md:border-l md:border-t-0 md:pl-8 md:pt-0">
                  <Sparkles size={20} className="text-[#9b7842]" />
                  <p className="mt-3 font-serif text-lg italic text-[#173d2b]">
                    Esperamos por você.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
