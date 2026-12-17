import { useEffect, useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { BookOpen, Church, HandHeart, MessageCircle, Plus } from 'lucide-react'

import SEO from '../components/SEO'
import PageHero from '../components/ui/PageHero'
import { linkWhatsApp } from '../config/site'
import { dimensoes, pastorais, type Pastoral } from '../data/pastorais'

type Filtro = 'todas' | Pastoral['dimensao']

const iconesDimensao = {
  liturgia: Church,
  formacao: BookOpen,
  servico: HandHeart,
}

const textosDimensao = {
  liturgia: 'Celebrar a fé e servir à vida sacramental da comunidade.',
  formacao: 'Anunciar a Palavra e formar discípulos missionários.',
  servico: 'Colocar os dons a serviço dos irmãos e da comunidade.',
}

const pascomAtuacao = [
  'Redes sociais e site paroquial',
  'Fotografia e audiovisual',
  'Transmissões ao vivo',
  'Avisos e comunicação comunitária',
]

export default function Pastorais() {
  const { hash } = useLocation()
  const [filtro, setFiltro] = useState<Filtro>('todas')
  const [aberta, setAberta] = useState<string | null>(() => hash.replace('#', '') || null)

  const visiveis = useMemo(
    () => (filtro === 'todas' ? pastorais : pastorais.filter((p) => p.dimensao === filtro)),
    [filtro],
  )

  // Âncoras vindas da página inicial (/pastorais#catequese).
  useEffect(() => {
    const id = hash.replace('#', '')
    if (!id) return
    setAberta(id)
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 120)
    return () => window.clearTimeout(timer)
  }, [hash])

  const filtros: { valor: Filtro; rotulo: string }[] = [
    { valor: 'todas', rotulo: 'Todas' },
    { valor: 'liturgia', rotulo: dimensoes.liturgia },
    { valor: 'formacao', rotulo: dimensoes.formacao },
    { valor: 'servico', rotulo: dimensoes.servico },
  ]

  return (
    <>
      <SEO
        title="Pastorais e movimentos"
        description="Conheça as pastorais, movimentos e serviços da Paróquia Santa Luzia do Bom Futuro e descubra como colocar seus dons a serviço da comunidade."
      />

      <PageHero
        eyebrow="Servir e evangelizar"
        breadcrumb="Pastorais"
        title={
          <>
            Muitos dons, uma só missão: <em>servir e evangelizar.</em>
          </>
        }
        description="As pastorais, movimentos e serviços são expressões vivas da missão da Igreja. Cada pessoa, com seus dons e sua disponibilidade, contribui para uma comunidade acolhedora, participativa e comprometida com o Evangelho."
        aside={
          <p className="numeral text-6xl font-semibold">
            {pastorais.length + 1}
            <span className="mt-2 block font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">
              pastorais, grupos e serviços
            </span>
          </p>
        }
      />

      {/* Dimensões */}
      <section className="border-b border-sand bg-white">
        <div className="container-site grid divide-y divide-sand md:grid-cols-3 md:divide-x md:divide-y-0">
          {(Object.keys(dimensoes) as (keyof typeof dimensoes)[]).map((chave) => {
            const Icone = iconesDimensao[chave]
            return (
              <div key={chave} className="flex gap-4 py-8 md:px-8 md:first:pl-0 md:last:pr-0">
                <span className="icon-tile">
                  <Icone size={20} aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-display text-xl font-semibold text-pine-800">{dimensoes[chave]}</h2>
                  <p className="mt-1 text-sm leading-6 text-ink-mute">{textosDimensao[chave]}</p>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Lista */}
      <section className="section-tight bg-ivory">
        <div className="container-site">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="eyebrow">Conheça nossos serviços</span>
              <h2 className="display display-md mt-5">Pastorais e movimentos</h2>
            </div>

            <div role="group" aria-label="Filtrar por dimensão" className="flex flex-wrap gap-2">
              {filtros.map((f) => (
                <button
                  key={f.valor}
                  type="button"
                  onClick={() => setFiltro(f.valor)}
                  aria-pressed={filtro === f.valor}
                  className={`rounded-full border px-4 py-2 text-[13px] font-semibold transition duration-300 ${
                    filtro === f.valor
                      ? 'border-pine-800 bg-pine-800 text-white'
                      : 'border-sand bg-white text-ink-soft hover:border-stone hover:text-pine-800'
                  }`}
                >
                  {f.rotulo}
                </button>
              ))}
            </div>
          </div>

          <ul className="mt-12 border-t border-sand">
            {visiveis.map((p) => {
              const expandida = aberta === p.id
              const Icone = p.icone
              const painelId = `pastoral-${p.id}`

              return (
                <li key={p.id} id={p.id} className="scroll-mt-[calc(var(--header-h)+24px)] border-b border-sand">
                  <h3>
                    <button
                      type="button"
                      onClick={() => setAberta(expandida ? null : p.id)}
                      aria-expanded={expandida}
                      aria-controls={painelId}
                      className="group grid w-full grid-cols-[auto_1fr_auto] items-center gap-5 py-6 text-left md:gap-8 md:py-7"
                    >
                      <span className={`icon-tile transition-colors duration-300 ${expandida ? 'icon-tile--dark' : ''}`}>
                        <Icone size={20} aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-display text-[1.5rem] font-semibold leading-tight text-pine-800 md:text-[1.85rem]">
                          {p.nome}
                        </span>
                        <span className="mt-1.5 flex flex-wrap items-center gap-2 text-sm text-ink-mute">
                          {p.categoria}
                          {p.provisoria && <span className="badge badge-gold">Conteúdo provisório</span>}
                        </span>
                      </span>
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-full border transition duration-500 ease-[var(--ease-out-expo)] ${
                          expandida
                            ? 'rotate-45 border-pine-800 bg-pine-800 text-gold-300'
                            : 'border-sand text-pine-800 group-hover:border-pine-800'
                        }`}
                        aria-hidden="true"
                      >
                        <Plus size={18} />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={painelId}
                    role="region"
                    aria-label={p.nome}
                    className={`grid transition-[grid-template-rows] duration-500 ease-[var(--ease-out-expo)] ${
                      expandida ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    }`}
                  >
                    <div className="overflow-hidden" inert={!expandida}>
                      <div className="grid gap-8 pb-10 md:grid-cols-3 md:pl-[72px]">
                        {[
                          { titulo: 'Nossa perspectiva', texto: p.perspectiva },
                          { titulo: 'Como atuamos', texto: p.atuacao },
                          { titulo: 'Como participar', texto: p.participacao },
                        ].map((bloco) => (
                          <div key={bloco.titulo}>
                            <h4 className="text-[11px] font-bold uppercase tracking-[0.18em] text-gold-700">
                              {bloco.titulo}
                            </h4>
                            <p className="mt-3 text-[15px] leading-7 text-ink-soft">{bloco.texto}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      {/* PASCOM */}
      <section className="on-dark grain relative overflow-hidden bg-pine-900 text-white">
        <div className="container-site section relative grid items-center gap-14 md:grid-cols-[1.1fr_0.9fr]">
          <div data-reveal="left">
            <span className="eyebrow">Comunicação a serviço do Evangelho</span>
            <h2 className="display display-md mt-5">
              PASCOM
              <br />
              <em>Pastoral da Comunicação.</em>
            </h2>
            <p className="lead mt-8">
              A Pastoral da Comunicação tem a missão de evangelizar por meio das
              ferramentas de comunicação, conectando a paróquia aos fiéis e levando a
              mensagem do Evangelho para além das paredes da igreja. Ela atua como um
              eixo transversal, apoiando e divulgando as ações de todas as outras
              pastorais e movimentos.
            </p>

            <ul className="mt-10 grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-2">
              {pascomAtuacao.map((item) => (
                <li key={item} className="flex items-center gap-3 bg-pine-900 px-5 py-4 text-sm text-white/85">
                  <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-gold-400" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-10 border-l border-gold-400/60 pl-6">
              <h3 className="font-display text-xl font-semibold text-gold-200">Faça parte da PASCOM</h3>
              <p className="mt-2 text-sm leading-7 text-white/70">
                Quem tem habilidades ou interesse em fotografia, design, redação, vídeo
                ou mídias digitais pode colocar seus talentos a serviço do Reino nessa
                equipe criativa e dinâmica.
              </p>
            </div>
          </div>

          <div className="relative mx-auto flex aspect-square w-full max-w-sm items-center justify-center" data-reveal="right">
            <div className="absolute inset-0 rounded-full border border-gold-400/30" aria-hidden="true" />
            <div className="absolute inset-8 rounded-full border border-dashed border-white/15" aria-hidden="true" />
            <div className="absolute inset-16 rounded-full bg-gold-400/10 blur-2xl" aria-hidden="true" />
            <div className="relative flex h-56 w-56 items-center justify-center rounded-[2rem] border border-gold-400/30 bg-white/[0.04] p-8">
              <img
                src="/images/logo-pascom.webp"
                alt="Logotipo da Pastoral da Comunicação"
                width={521}
                height={520}
                loading="lazy"
                className="max-h-full max-w-full object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Convite */}
      <section className="section-tight bg-pine-50">
        <div className="container-narrow text-center" data-reveal="up">
          <span className="eyebrow eyebrow--plain">Comunidade em missão</span>
          <h2 className="display display-md mt-5">
            Existe um lugar <em>para você.</em>
          </h2>
          <p className="lead mx-auto mt-6 max-w-2xl">
            Cada pessoa tem dons e talentos que podem contribuir para a missão da
            Igreja. Participar de uma pastoral, movimento ou serviço é uma
            oportunidade de crescer na fé, fazer novas amizades e ajudar a
            transformar vidas.
          </p>
          <a
            href={linkWhatsApp(
              'Olá! Paz e bem! Gostaria de conhecer as pastorais e formas de participar da Paróquia Santa Luzia do Bom Futuro.',
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-lg mt-10"
          >
            <MessageCircle size={18} aria-hidden="true" />
            Quero participar
          </a>
        </div>
      </section>
    </>
  )
}
