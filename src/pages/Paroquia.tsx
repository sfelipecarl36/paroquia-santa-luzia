import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, Eye, HandHeart, Heart, Lamp, MapPin, Sun, TreePalm, Users } from 'lucide-react'

import SEO from '../components/SEO'
import PageHero from '../components/ui/PageHero'
import SectionHeading from '../components/ui/SectionHeading'
import { Aureola, CeuEstrelado, RaiosDeLuz } from '../components/ui/CeuEstrelado'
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

// Santa Luzia — narrativa baseada na tradição da Igreja (Atos de Santa Luzia, séc. V).
const capitulosLuzia = [
  {
    titulo: 'Siracusa, fim do século III',
    texto:
      'Luzia nasceu por volta do ano 283, em uma família nobre de Siracusa, na Sicília. Perdeu o pai ainda menina e foi educada na fé cristã pela mãe, Eutíquia. Como era costume, foi prometida em casamento a um jovem pagão, mas, no íntimo do coração, já desejava consagrar a vida inteiramente a Deus.',
  },
  {
    titulo: 'A graça alcançada em Catânia',
    texto:
      'Segundo a tradição, Eutíquia sofria havia anos de uma grave enfermidade que nenhum tratamento curava. Luzia levou a mãe em peregrinação ao túmulo de Santa Águeda, mártir venerada na vizinha Catânia. Em oração, Luzia viu Águeda em sonho: a própria fé da jovem alcançaria a cura da mãe e, assim como Catânia era honrada por Águeda, Siracusa seria honrada por Luzia. Eutíquia foi curada.',
  },
  {
    titulo: 'Os bens repartidos com os pobres',
    texto:
      'Agradecida, Luzia revelou à mãe o desejo de pertencer somente a Cristo e a convenceu a distribuir aos pobres o dote reservado para o casamento. A notícia chegou ao noivo, que, contrariado, denunciou Luzia como cristã ao governador da Sicília, Pascásio.',
  },
  {
    titulo: 'Firme diante do governador',
    texto:
      'Era o tempo da perseguição do imperador Diocleciano. Levada a julgamento, Luzia recusou-se a oferecer sacrifícios aos ídolos e respondeu com serenidade que aqueles que vivem com pureza de coração são templo do Espírito Santo. Conta a tradição que, quando quiseram arrastá-la à força, ninguém conseguiu movê-la do lugar, e que nem o fogo aceso ao seu redor a atingiu.',
  },
  {
    titulo: '13 de dezembro de 304',
    texto:
      'Luzia entregou a vida pela espada. A tradição guarda que, antes de morrer, recebeu a Eucaristia e anunciou que a paz seria devolvida à Igreja — o que se cumpriu poucos anos depois, com o fim das perseguições. Seu túmulo, em Siracusa, tornou-se desde cedo lugar de oração e peregrinação.',
  },
]

const simbolosLuzia = [
  {
    icone: Sun,
    titulo: 'A luz',
    texto:
      'Seu nome vem do latim lux, luz. Luzia é invocada como protetora da visão e, mais ainda, como sinal da luz de Cristo que ilumina o caminho de quem crê.',
  },
  {
    icone: Eye,
    titulo: 'Os olhos na taça',
    texto:
      'A imagem dos olhos sobre uma taça nasceu da devoção popular ligada ao seu nome. Tornou-se o sinal mais conhecido de sua intercessão por todos os que sofrem das vistas.',
  },
  {
    icone: TreePalm,
    titulo: 'A palma',
    texto:
      'Nas mãos dos santos mártires, a palma recorda a vitória da fé sobre a morte: a fidelidade a Cristo vivida até o fim.',
  },
  {
    icone: Lamp,
    titulo: 'A lâmpada',
    texto:
      'Como as virgens prudentes do Evangelho, Luzia manteve acesa a chama da fé, esperando o Senhor com o coração vigilante.',
  },
]

const devocaoLuzia = [
  {
    quando: 'Fim do século IV',
    texto:
      'Uma inscrição em mármore nas catacumbas de São João, em Siracusa, já testemunha o culto a Santa Luzia, poucas décadas depois de seu martírio.',
  },
  {
    quando: 'Século VI',
    texto:
      'Mosteiros dedicados a ela surgem em Siracusa e em Roma. Seu nome está entre as santas mártires lembradas no Cânon Romano, a Oração Eucarística I da missa.',
  },
  {
    quando: '1204',
    texto:
      'Suas relíquias são levadas para Veneza, onde a maior parte delas repousa até hoje, na Igreja de San Geremia.',
  },
  {
    quando: 'Século XIV',
    texto:
      'Dante Alighieri a coloca na Divina Comédia entre as mulheres benditas que intercedem pelo poeta, como a luz que socorre quem está perdido.',
  },
  {
    quando: 'Hoje',
    texto:
      'No Brasil e no mundo, cidades, igrejas e comunidades levam o seu nome. Entre elas, a nossa paróquia, que a celebra todos os anos no dia 13 de dezembro.',
  },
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
            {/* Molduras externas em arco, deslocadas, como um vitral emoldurado */}
            <div className="arch absolute -right-4 -top-4 h-full w-full border border-gold-500/50" aria-hidden="true" />
            <div className="arch absolute -left-3 -bottom-3 h-full w-full border border-dashed border-gold-500/25" aria-hidden="true" />

            <div className="arch on-dark relative isolate flex aspect-[4/5] flex-col items-center justify-center overflow-hidden p-10 text-center text-white shadow-deep">
              {/* Céu do vitral */}
              <div
                className="absolute inset-0 -z-10"
                aria-hidden="true"
                style={{
                  background:
                    'radial-gradient(60% 48% at 50% 40%, rgb(255 240 205 / 0.26), transparent 70%), radial-gradient(80% 40% at 50% 100%, rgb(127 0 14 / 0.22), transparent 70%), linear-gradient(180deg, #1d4a34 0%, #173d2b 45%, #0f2a1e 100%)',
                }}
              />
              {/* Caixilhos verticais do vitral */}
              <div
                className="absolute inset-0 -z-10 opacity-70"
                aria-hidden="true"
                style={{
                  background: 'repeating-linear-gradient(90deg, rgb(232 216 168 / 0.06) 0 1px, transparent 1px 42px)',
                  maskImage: 'linear-gradient(180deg, #000 0%, #000 55%, transparent 90%)',
                  WebkitMaskImage: 'linear-gradient(180deg, #000 0%, #000 55%, transparent 90%)',
                }}
              />
              <RaiosDeLuz className="-z-10" />
              <CeuEstrelado className="-z-10" />

              {/* Arco interno dourado */}
              <div className="arch pointer-events-none absolute inset-3 border border-gold-300/35" aria-hidden="true" />
              <div className="arch pointer-events-none absolute inset-5 border border-gold-300/10" aria-hidden="true" />

              {/* Cruz no topo do arco */}
              <svg viewBox="0 0 24 32" className="absolute left-1/2 top-7 h-7 w-5 -translate-x-1/2 text-gold-300/80" aria-hidden="true">
                <path d="M10.5 0h3v9h8v3h-8v20h-3V12h-8V9h8z" fill="currentColor" />
              </svg>

              {/* Brasão com auréola, flutuando suavemente */}
              <div className="relative mt-4 w-[76%] [animation:brasao-flutua_7s_ease-in-out_infinite]">
                <Aureola className="left-1/2 top-1/2 h-[118%] w-[118%] -translate-x-1/2 -translate-y-1/2" />
                <img
                  src="/images/brasao-paroquia.webp"
                  alt="Brasão da Paróquia Santa Luzia do Bom Futuro"
                  width={640}
                  height={640}
                  loading="lazy"
                  className="relative w-full drop-shadow-[0_18px_30px_rgba(0,0,0,0.4)]"
                />
              </div>

              {/* Legenda com ornamento */}
              <div className="relative mt-6 w-full max-w-[250px]">
                <div className="ornament text-gold-300/80">
                  <svg viewBox="0 0 24 24" className="h-3 w-3 shrink-0" aria-hidden="true">
                    <path d="M12 0c.6 6.2 5.8 11.4 12 12-6.2.6-11.4 5.8-12 12-.6-6.2-5.8-11.4-12-12C6.2 11.4 11.4 6.2 12 0Z" fill="currentColor" />
                  </svg>
                </div>
                <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.26em] text-gold-300">
                  Brasão paroquial
                </p>
                <p className="mt-1.5 font-display text-lg italic text-white/80">Bom Futuro · Belém – PA</p>
              </div>
            </div>

            {/* Selo de fundação */}
            <div className="absolute -bottom-5 -right-3 flex h-24 w-24 flex-col items-center justify-center rounded-full border-[5px] border-ivory bg-gold-400 text-center text-pine-900 shadow-lift sm:-right-6 sm:h-28 sm:w-28">
              <span className="text-[8px] font-bold uppercase tracking-[0.18em]">Desde</span>
              <span className="numeral text-3xl font-bold leading-none sm:text-[2rem]">{site.fundacao}</span>
              <span className="mt-0.5 text-[8px] font-bold uppercase tracking-[0.18em]">Belém · PA</span>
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
      <section className="on-dark grain relative isolate overflow-hidden bg-pine-900 text-white">
        <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(50% 65% at 75% 10%, rgb(255 236 200 / 0.18), transparent 62%), radial-gradient(40% 50% at 8% 12%, rgb(49 91 64 / 0.75), transparent 70%), linear-gradient(165deg, #173d2b 0%, #102d21 55%, #0a1f16 100%)',
            }}
          />
          {/* Brasão paroquial em marca-d'água */}
          <img
            src="/images/brasao-paroquia.webp"
            alt=""
            width={640}
            height={640}
            loading="lazy"
            className="absolute -left-24 bottom-[-12%] w-[min(560px,70vw)] opacity-[0.05] grayscale"
          />
          {/* Névoa luminosa na base */}
          <div
            className="absolute inset-x-0 bottom-0 h-1/2"
            style={{ background: 'radial-gradient(45% 60% at 75% 100%, rgb(255 240 215 / 0.12), transparent 70%)' }}
          />
          <CeuEstrelado />
        </div>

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

            {/* Assinatura paroquial */}
            <div className="mt-10 inline-flex items-center gap-4 rounded-2xl border border-gold-300/25 bg-white/[0.04] py-3 pl-3 pr-6">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white/[0.06] ring-1 ring-gold-400/35">
                <img src="/images/brasao-paroquia-sm.webp" alt="" width={48} height={48} loading="lazy" className="h-12 w-12 object-contain" />
              </span>
              <span>
                <span className="block font-display text-xl font-semibold leading-tight">{site.paroco}</span>
                <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-300/85">
                  Pároco · {site.nome}
                </span>
              </span>
            </div>
          </div>

          <div className="relative order-1 mx-auto w-full max-w-[440px] md:order-2" data-reveal="right">
            <RaiosDeLuz />
            {/* Moldura em arco, como um vitral */}
            <div className="arch absolute inset-x-4 bottom-0 top-12 border border-gold-300/40" aria-hidden="true" />
            <div
              className="arch absolute inset-x-4 bottom-0 top-12 opacity-60"
              aria-hidden="true"
              style={{
                background:
                  'radial-gradient(70% 50% at 50% 18%, rgb(255 236 200 / 0.22), transparent 70%), repeating-linear-gradient(90deg, rgb(232 216 168 / 0.05) 0 1px, transparent 1px 44px)',
              }}
            />
            <div className="arch absolute inset-x-12 bottom-0 top-24 border border-dashed border-gold-200/25" aria-hidden="true" />
            {/* Cruz no alto do arco */}
            <svg
              viewBox="0 0 24 32"
              className="absolute left-1/2 top-0 h-10 w-8 -translate-x-1/2 -translate-y-1/2 text-gold-300/70"
              aria-hidden="true"
            >
              <path d="M10.5 0h3v9h8v3h-8v20h-3V12h-8V9h8z" fill="currentColor" />
            </svg>
            <Aureola className="left-1/2 top-[6%] h-40 w-40 -translate-x-1/2" />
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

      {/* Santa Luzia — apresentação */}
      <section id="santa-luzia" className="section relative overflow-hidden bg-ivory">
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
                Sicília, por volta do ano 283, viveu nos últimos anos das grandes
                perseguições contra os cristãos e ficou conhecida por sua profunda fé,
                sua coragem e sua fidelidade a Jesus Cristo.
              </p>
              <p>
                Segundo a tradição, mesmo diante das perseguições contra os cristãos,
                Luzia permaneceu firme em sua decisão de seguir o Evangelho, entregando
                sua vida por amor a Deus em 13 de dezembro de 304. Seu testemunho
                atravessou gerações e se tornou um exemplo de perseverança, esperança e
                confiança na luz que vem de Cristo.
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
                  <span className="mt-1 block text-[10px] font-medium tracking-[0.2em] text-gold-300/80">
                    Siracusa, 283 – 304
                  </span>
                </p>
              </div>
            </div>

            {/* No celular fica no canto superior (vazio pela curva do arco) para não cobrir a legenda */}
            <div className="absolute -left-2 -top-4 flex h-24 w-24 flex-col items-center justify-center rounded-full border-[5px] border-ivory bg-gold-400 text-center text-pine-900 shadow-lift sm:-bottom-6 sm:-left-8 sm:top-auto sm:h-32 sm:w-32">
              <span className="text-[9px] font-bold uppercase tracking-[0.16em]">Memória</span>
              <span className="numeral text-4xl font-bold leading-none">13</span>
              <span className="text-[10px] font-bold uppercase tracking-[0.18em]">Dezembro</span>
            </div>
          </div>
        </div>
      </section>

      {/* Santa Luzia — sua história */}
      <section className="on-dark relative isolate overflow-hidden bg-pine-950 text-white">
        <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(45% 55% at 20% 0%, rgb(255 236 200 / 0.14), transparent 65%), radial-gradient(40% 50% at 90% 90%, rgb(127 0 14 / 0.35), transparent 70%)',
            }}
          />
          <CeuEstrelado />
        </div>

        <div className="container-site section grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+48px)] lg:self-start" data-reveal="left">
            <span className="eyebrow">Sua história</span>
            <h2 className="display display-md mt-5">
              Uma vida que <em>se fez luz.</em>
            </h2>
            <p className="lead mt-8">
              Da casa da família em Siracusa ao martírio, a história de Luzia é a de
              uma jovem que escolheu Cristo acima de tudo — e que, por isso, nunca
              deixou de iluminar a Igreja.
            </p>
            <p
              className="mt-10 select-none font-display text-[clamp(5rem,14vw,9rem)] italic leading-none text-gold-300/15"
              aria-hidden="true"
            >
              Lux
            </p>
          </div>

          <ol className="relative">
            <span
              className="absolute bottom-6 left-[21px] top-6 w-px bg-gradient-to-b from-gold-400/70 via-gold-400/30 to-transparent"
              aria-hidden="true"
            />
            {capitulosLuzia.map((capitulo, index) => (
              <li
                key={capitulo.titulo}
                className="relative pb-12 pl-16 last:pb-0"
                data-reveal="up"
                style={{ '--reveal-delay': `${index * 80}ms` } as React.CSSProperties}
              >
                <span
                  className="absolute left-0 top-0 flex h-11 w-11 items-center justify-center rounded-full border border-gold-300/40 bg-pine-900 font-display text-lg font-semibold italic text-gold-300 shadow-[0_0_24px_rgb(232_216_168/0.18)]"
                  aria-hidden="true"
                >
                  {['I', 'II', 'III', 'IV', 'V'][index]}
                </span>
                <h3 className="font-display text-[1.65rem] font-semibold leading-tight text-white">
                  {capitulo.titulo}
                </h3>
                <p className="mt-3 max-w-xl text-[15px] leading-7 text-white/72">{capitulo.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Santa Luzia — símbolos, devoção e oração */}
      <section className="section surface-parchment border-b border-sand">
        <div className="container-site">
          <SectionHeading
            align="center"
            eyebrow="Sinais de sua santidade"
            title={
              <>
                O que a imagem de Santa Luzia <em>nos ensina.</em>
              </>
            }
            description="Cada elemento com que a Igreja representa nossa padroeira guarda uma lição de fé."
          />

          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {simbolosLuzia.map(({ icone: Icone, titulo, texto }, index) => (
              <li
                key={titulo}
                className="card p-7"
                data-reveal="up"
                style={{ '--reveal-delay': `${index * 90}ms` } as React.CSSProperties}
              >
                <span className="icon-tile icon-tile--gold">
                  <Icone size={21} aria-hidden="true" />
                </span>
                <h3 className="heading heading-md mt-6">{titulo}</h3>
                <p className="mt-3 text-[15px] leading-7 text-ink-soft">{texto}</p>
              </li>
            ))}
          </ul>

          <div className="mt-20 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div data-reveal="left">
              <span className="eyebrow">Uma devoção de dezessete séculos</span>
              <h2 className="display display-md mt-5">
                Uma luz que <em>nunca se apagou.</em>
              </h2>
              <ol className="mt-10 space-y-7 border-l border-gold-500/40 pl-7">
                {devocaoLuzia.map((item) => (
                  <li key={item.quando} className="relative">
                    <span
                      className="absolute -left-[33px] top-1.5 h-2.5 w-2.5 rotate-45 bg-gold-600"
                      aria-hidden="true"
                    />
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-700">{item.quando}</p>
                    <p className="mt-1.5 text-[15px] leading-7 text-ink-soft">{item.texto}</p>
                  </li>
                ))}
              </ol>
            </div>

            <figure
              className="on-dark relative self-start overflow-hidden rounded-[28px] bg-wine-800 p-8 text-white shadow-deep sm:p-10"
              data-reveal="right"
            >
              <div
                className="pointer-events-none absolute inset-0"
                aria-hidden="true"
                style={{
                  background:
                    'radial-gradient(70% 55% at 50% 0%, rgb(255 236 200 / 0.2), transparent 65%), linear-gradient(160deg, #8a0a17 0%, #5c000a 100%)',
                }}
              />
              <CeuEstrelado />
              <div className="relative">
                <div className="ornament text-gold-300">
                  <Sun size={20} aria-hidden="true" />
                </div>
                <figcaption className="mt-6 text-center text-[11px] font-bold uppercase tracking-[0.24em] text-gold-300">
                  Oração a Santa Luzia
                </figcaption>
                <blockquote className="mt-6 text-center font-display text-[1.45rem] italic leading-relaxed text-white/92">
                  Ó gloriosa Santa Luzia, que, por amor a Jesus Cristo, preferistes
                  entregar a vida a renunciar à fé: alcançai-nos de Deus a graça de
                  conservar a luz dos nossos olhos e, sobretudo, a luz da fé que ilumina
                  o nosso caminho. Protegei a nossa comunidade paroquial, as nossas
                  famílias e todos os que sofrem das vistas. Fazei que, iluminados por
                  Cristo, sejamos também luz para os nossos irmãos. Amém.
                </blockquote>
                <p className="mt-8 text-center text-[11px] font-semibold uppercase tracking-[0.22em] text-white/55">
                  Santa Luzia, rogai por nós
                </p>
              </div>
            </figure>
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
              <div className="flex items-center gap-4">
                <span className="icon-tile icon-tile--gold shrink-0">
                  <Users size={22} aria-hidden="true" />
                </span>
                <p className="eyebrow eyebrow--plain">Raízes e comunidades</p>
              </div>
              <h3 className="heading heading-lg mt-5">Uma família de comunidades</h3>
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
              <div className="flex items-center gap-4">
                <span className="icon-tile shrink-0 bg-white">
                  <MapPin size={22} aria-hidden="true" />
                </span>
                <p className="eyebrow eyebrow--plain">Território paroquial</p>
              </div>
              <h3 className="heading heading-lg mt-5">Uma missão presente no território</h3>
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
    </>
  )
}
