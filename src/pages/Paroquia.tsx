import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, HandHeart, Heart, MapPin, Users } from 'lucide-react'

import SEO from '../components/SEO'
import PageHero from '../components/ui/PageHero'
import SectionHeading from '../components/ui/SectionHeading'
import { site } from '../config/site'

const valores = [
  {
    icone: Heart,
    titulo: 'Acolhimento',
    texto:
      'Uma comunidade aberta ao encontro, à escuta e à fraternidade, onde cada pessoa é recebida com respeito e amor.',
  },
  {
    icone: BookOpen,
    titulo: 'Evangelização',
    texto:
      'A missão de anunciar o Evangelho e cultivar uma fé viva, fortalecida pela Palavra de Deus e pela vida sacramental.',
  },
  {
    icone: HandHeart,
    titulo: 'Serviço',
    texto:
      'A disposição de colocar os dons a serviço dos irmãos, promovendo a solidariedade e o cuidado com o próximo.',
  },
]

const marcos = [
  {
    data: '25 de março de 2014',
    titulo: 'Criação da paróquia',
    texto:
      'O decreto de criação foi assinado na Solenidade da Anunciação do Senhor pelo Arcebispo Metropolitano de Belém, Dom Alberto Taveira Corrêa, com lavratura do Chanceler da Arquidiocese, Pe. Jaime Barbosa Sidonio. Uma data que recorda a entrega e a abertura ao chamado de Deus.',
  },
  {
    data: '30 de março de 2014 · 17h',
    titulo: 'Instalação oficial',
    texto:
      'A paróquia foi oficialmente instalada em celebração eucarística presidida por Dom Alberto, na igreja da comunidade que lhe dá nome. Na ocasião, Pe. Valdir Gomes da Silva assumiu como primeiro pároco, na presença de sacerdotes, diáconos, religiosos, consagrados, pastorais, movimentos e fiéis.',
  },
]

const comunidades = [
  'Comunidade São Francisco',
  'Comunidade Nossa Senhora de Nazaré',
  'Áreas de Evangelização nos Condomínios Boulevard e Green Ville, ambos na Avenida Augusto Montenegro',
]

export default function Paroquia() {
  return (
    <>
      <SEO
        title="Nossa paróquia"
        description="Conheça a história da Paróquia Santa Luzia do Bom Futuro, criada em 2014 na Arquidiocese de Belém, sua padroeira, seu pároco e as comunidades que a formam."
        image="/images/fachada.jpg"
      />

      <PageHero
        eyebrow="Nossa identidade"
        breadcrumb="A paróquia"
        image="/images/fachada.webp"
        title={
          <>
            Uma comunidade de fé, <em>acolhida e esperança.</em>
          </>
        }
        description="Somos uma comunidade católica que encontra na fé em Jesus Cristo a inspiração para acolher, evangelizar e servir."
        aside={
          <dl className="grid grid-cols-2 gap-6 lg:grid-cols-1">
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-300">Fundação</dt>
              <dd className="numeral mt-1 text-4xl font-semibold">{site.fundacao}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-300">Padroeira</dt>
              <dd className="mt-1 font-display text-2xl font-semibold">Santa Luzia · 13 dez</dd>
            </div>
          </dl>
        }
      />

      {/* Introdução */}
      <section className="section bg-ivory">
        <div className="container-site grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-24">
          <div data-reveal="left">
            <span className="eyebrow">Nossa comunidade</span>
            <h2 className="display display-md mt-5">
              Um lugar de fé, <em>encontro e esperança.</em>
            </h2>
            <p className="lead mt-8">
              A Paróquia Santa Luzia do Bom Futuro é uma comunidade católica que
              busca viver e testemunhar o Evangelho, fortalecendo os laços de fé,
              fraternidade e solidariedade.
            </p>
            <p className="body-text mt-5">
              Aqui, cada pessoa é convidada a se aproximar de Deus, participar da
              vida comunitária e descobrir a alegria de caminhar junto com os irmãos.
            </p>
            <Link to="/missas" className="btn mt-10">
              Participe conosco
              <ArrowRight size={16} className="btn-arrow" aria-hidden="true" />
            </Link>
          </div>

          <div className="relative mx-auto w-full max-w-[420px]" data-reveal="right">
            <div className="arch absolute -right-4 -top-4 h-full w-full border border-gold-500/50" aria-hidden="true" />
            <div className="arch on-dark relative flex aspect-[4/5] flex-col items-center justify-center overflow-hidden bg-pine-800 p-10 text-center text-white shadow-deep">
              <div
                className="absolute inset-0"
                aria-hidden="true"
                style={{ background: 'radial-gradient(60% 50% at 50% 40%, rgb(217 197 138 / 0.2), transparent 70%)' }}
              />
              <img
                src="/images/brasao-paroquia.webp"
                alt="Brasão da Paróquia Santa Luzia do Bom Futuro"
                width={640}
                height={640}
                loading="lazy"
                className="relative w-[78%] drop-shadow-[0_18px_30px_rgba(0,0,0,0.35)]"
              />
              <p className="relative mt-6 text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-300">
                Brasão paroquial
              </p>
              <p className="relative mt-1 text-sm text-white/70">Bom Futuro · Belém – PA</p>
            </div>
          </div>
        </div>
      </section>

      {/* Essência */}
      <section className="section-tight surface-parchment border-y border-sand">
        <div className="container-site">
          <SectionHeading
            align="center"
            eyebrow="Nossa essência"
            title={
              <>
                Uma Igreja que acolhe, <em>evangeliza e serve.</em>
              </>
            }
            description="A vida paroquial é construída pela participação de pessoas que compartilham a mesma fé e o desejo de contribuir para uma comunidade cada vez mais fraterna."
          />

          <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-sand bg-sand md:grid-cols-3">
            {valores.map(({ icone: Icone, titulo, texto }, index) => (
              <li
                key={titulo}
                className="bg-white p-8 md:p-10"
                data-reveal="up"
                style={{ '--reveal-delay': `${index * 100}ms` } as React.CSSProperties}
              >
                <div className="flex items-center justify-between">
                  <span className="icon-tile">
                    <Icone size={22} aria-hidden="true" />
                  </span>
                  <span className="numeral text-2xl text-gold-500">{String(index + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="heading heading-md mt-8">{titulo}</h3>
                <p className="mt-3 text-[15px] leading-7 text-ink-soft">{texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Pároco */}
      <section className="on-dark grain relative overflow-hidden bg-pine-900 text-white">
        <div
          className="absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(45% 60% at 75% 45%, rgb(217 197 138 / 0.18), transparent 70%), radial-gradient(40% 50% at 10% 10%, rgb(49 91 64 / 0.7), transparent 70%)',
          }}
        />
        <div className="container-site relative grid items-center gap-12 pt-20 md:grid-cols-[1.1fr_0.9fr] md:gap-16 md:pt-24">
          <div className="order-2 pb-20 md:order-1 md:pb-24" data-reveal="left">
            <span className="eyebrow">Presença e missão pastoral</span>
            <h2 className="display display-md mt-5">
              Caminhando com o <em>nosso pastor.</em>
            </h2>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.24em] text-gold-300">
              Pároco · {site.paroco}
            </p>
            <p className="lead mt-8">
              A missão de conduzir uma comunidade é vivida na escuta, no acolhimento
              e no serviço. Em comunhão com toda a paróquia, nosso pároco acompanha a
              caminhada de fé e incentiva cada pessoa a participar da vida e da missão
              da Igreja.
            </p>
            <figure className="mt-10 border-l border-gold-400/60 pl-6">
              <blockquote className="font-display text-2xl italic leading-snug text-gold-200">
                “Apascentai o rebanho de Deus que vos foi confiado.”
              </blockquote>
              <figcaption className="mt-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/55">
                1 Pedro 5,2
              </figcaption>
            </figure>
          </div>

          <div className="relative order-1 mx-auto w-full max-w-[440px] md:order-2" data-reveal="right">
            <div className="arch absolute inset-x-4 bottom-0 top-12 border border-gold-300/35" aria-hidden="true" />
            <div className="arch absolute inset-x-12 bottom-0 top-24 border border-dashed border-white/20" aria-hidden="true" />
            <img
              src="/images/padre.webp"
              alt={`${site.paroco}, pároco da Paróquia Santa Luzia do Bom Futuro`}
              width={1200}
              height={1200}
              loading="lazy"
              className="relative z-10 mx-auto max-h-[540px] w-auto object-contain object-bottom drop-shadow-[0_20px_40px_rgba(0,0,0,0.4)]"
            />
          </div>
        </div>
      </section>

      {/* Santa Luzia */}
      <section className="section relative overflow-hidden bg-ivory">
        <div className="container-site grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-24">
          <div className="order-2 lg:order-1" data-reveal="left">
            <span className="eyebrow">Nossa padroeira</span>
            <h2 className="display display-md mt-5">
              Santa Luzia,
              <br />
              <em>testemunha da luz de Cristo.</em>
            </h2>

            <div className="body-text mt-8 space-y-5">
              <p>
                Santa Luzia, venerada pela Igreja como virgem e mártir, é uma das
                santas mais queridas da tradição cristã. Nascida em Siracusa, na
                Sicília, viveu nos primeiros séculos do cristianismo e ficou conhecida
                por sua profunda fé, sua coragem e sua fidelidade a Jesus Cristo.
              </p>
              <p>
                Segundo a tradição, mesmo diante das perseguições contra os cristãos,
                Luzia permaneceu firme em sua decisão de seguir o Evangelho, entregando
                sua vida por amor a Deus. Seu testemunho atravessou gerações e se tornou
                um exemplo de perseverança, esperança e confiança na luz que vem de Cristo.
              </p>
              <p>
                Seu nome é tradicionalmente associado à luz. Por isso, Santa Luzia é
                especialmente invocada pelos fiéis como padroeira da visão e símbolo de
                iluminação espiritual. Sua memória litúrgica é celebrada em 13 de dezembro.
              </p>
            </div>

            <figure className="mt-10 rounded-2xl border border-gold-200 bg-gold-100/60 p-7">
              <figcaption className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-700">
                Seu testemunho
              </figcaption>
              <blockquote className="mt-3 font-display text-2xl italic leading-snug text-pine-800">
                “Permanecer na luz de Cristo é encontrar a força para viver a fé com
                coragem, esperança e amor.”
              </blockquote>
            </figure>
          </div>

          <div className="relative order-1 mx-auto w-full max-w-[460px] lg:order-2" data-reveal="right">
            <div className="arch absolute -inset-4 border border-gold-500/50" aria-hidden="true" />
            <div className="arch on-dark relative aspect-[4/5] overflow-hidden bg-pine-900">
              <div
                className="absolute inset-0"
                aria-hidden="true"
                style={{ background: 'radial-gradient(55% 45% at 50% 38%, rgb(217 197 138 / 0.25), transparent 70%)' }}
              />
              <img
                src="/images/santa-luzia.webp"
                alt="Imagem de Santa Luzia com a palma do martírio e a taça com os olhos"
                width={1024}
                height={1024}
                loading="lazy"
                className="relative h-full w-full object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-pine-950 via-pine-950/70 to-transparent px-6 pb-8 pt-24 text-center">
                <p className="font-display text-3xl italic text-white">Santa Luzia</p>
                <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-300">
                  Virgem e mártir
                </p>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-2 flex h-28 w-28 flex-col items-center justify-center rounded-full border-[5px] border-ivory bg-gold-400 text-center text-pine-900 shadow-lift sm:-left-8 sm:h-32 sm:w-32">
              <span className="text-[9px] font-bold uppercase tracking-[0.16em]">Memória</span>
              <span className="numeral text-4xl font-bold leading-none">13</span>
              <span className="text-[10px] font-bold uppercase tracking-[0.18em]">Dezembro</span>
            </div>
          </div>
        </div>
      </section>

      {/* História */}
      <section className="section surface-parchment border-t border-sand">
        <div className="container-site">
          <SectionHeading
            eyebrow="Nossa caminhada de fé"
            title={
              <>
                Uma história construída <em>em comunidade.</em>
              </>
            }
            description={`A Paróquia Santa Luzia do Bom Futuro, parte da ${site.regiaoEpiscopal} da ${site.arquidiocese}, nasceu do desejo de cultivar uma Igreja próxima, viva e acolhedora para o povo de Deus no bairro Parque Verde, em Belém (PA).`}
          />

          {/* Linha do tempo */}
          <ol className="relative mt-16 grid gap-10 md:grid-cols-2 md:gap-8">
            <span className="absolute left-0 right-0 top-[11px] hidden h-px bg-gradient-to-r from-gold-500 via-gold-500/50 to-transparent md:block" aria-hidden="true" />
            {marcos.map((marco, index) => (
              <li
                key={marco.titulo}
                className="relative pl-8 md:pl-0 md:pt-12"
                data-reveal="up"
                style={{ '--reveal-delay': `${index * 120}ms` } as React.CSSProperties}
              >
                <span className="absolute left-0 top-1.5 flex h-[22px] w-[22px] items-center justify-center rounded-full border border-gold-500 bg-ivory md:top-0" aria-hidden="true">
                  <span className="h-2 w-2 rounded-full bg-wine-700" />
                </span>
                <span className="absolute bottom-0 left-[10px] top-8 w-px bg-sand md:hidden" aria-hidden="true" />
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-700">{marco.data}</p>
                <h3 className="heading heading-lg mt-3">{marco.titulo}</h3>
                <p className="mt-4 max-w-xl text-[15px] leading-7 text-ink-soft">{marco.texto}</p>
              </li>
            ))}
          </ol>

          <div className="mt-16 grid gap-6 lg:grid-cols-2">
            <article className="card p-8 md:p-10" data-reveal="up">
              <span className="icon-tile icon-tile--gold">
                <Users size={22} aria-hidden="true" />
              </span>
              <p className="eyebrow eyebrow--plain mt-7">Raízes e comunidades</p>
              <h3 className="heading heading-lg mt-2">Uma família de comunidades</h3>
              <p className="mt-4 text-[15px] leading-7 text-ink-soft">
                Nossa história brotou do desmembramento das Paróquias Santa Edwiges e
                Natividade de Nosso Senhor Jesus Cristo, reunindo forças
                evangelizadoras para servir ainda melhor às famílias locais.
              </p>
              <ul className="mt-6 space-y-3 border-t border-sand pt-6">
                {comunidades.map((c) => (
                  <li key={c} className="flex items-start gap-3 text-sm leading-6 text-pine-700">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold-600" aria-hidden="true" />
                    {c}
                  </li>
                ))}
              </ul>
            </article>

            <article
              className="card bg-pine-50 p-8 md:p-10"
              data-reveal="up"
              style={{ '--reveal-delay': '120ms' } as React.CSSProperties}
            >
              <span className="icon-tile bg-white">
                <MapPin size={22} aria-hidden="true" />
              </span>
              <p className="eyebrow eyebrow--plain mt-7">Território paroquial</p>
              <h3 className="heading heading-lg mt-2">Uma missão presente no território</h3>
              <p className="mt-4 text-[15px] leading-7 text-ink-soft">
                Nosso território paroquial tem início na Rua Dom Pedro com a Avenida
                Brasil, segue pela Avenida Independência até a Avenida Augusto
                Montenegro — pelo lado esquerdo até a Alameda São Jorge, próximo ao
                Condomínio Green Ville — e continua pela Alameda Mar até o ponto de
                partida, fazendo divisa com as Paróquias Santa Edwiges e Natividade de
                Nosso Senhor Jesus Cristo.
              </p>
            </article>
          </div>

          <p className="mx-auto mt-16 max-w-2xl text-center font-display text-2xl italic leading-snug text-pine-700" data-reveal="up">
            Desde 2014, seguimos caminhando juntos, anunciando o Evangelho e
            construindo uma Igreja próxima, viva e acolhedora.
          </p>
        </div>
      </section>

      {/* Convite */}
      <section className="on-dark bg-pine-800 text-white">
        <div className="container-site section-tight flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl" data-reveal="up">
            <span className="eyebrow">Você faz parte desta comunidade</span>
            <h2 className="display display-md mt-5">
              Nossa comunidade <em>tem espaço para você.</em>
            </h2>
            <p className="lead mt-6">
              Venha participar das celebrações, conhecer nossa comunidade e caminhar
              conosco na fé. Será uma alegria receber você!
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row" data-reveal="up">
            <Link to="/missas" className="btn btn-gold">
              Horários das missas
              <ArrowRight size={16} className="btn-arrow" aria-hidden="true" />
            </Link>
            <Link to="/contato" className="btn btn-ghost-light">
              <MapPin size={16} aria-hidden="true" />
              Como chegar
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
