import { useEffect, useState } from 'react'
import * as QRCode from 'qrcode'
import {
  CalendarDays,
  Check,
  Church,
  Copy,
  HandHeart,
  Heart,
  Info,
  MapPin,
  Plus,
  QrCode,
  ShieldCheck,
  Users,
} from 'lucide-react'

import SEO from '../components/SEO'
import PageHero from '../components/ui/PageHero'
import { ErrorState } from '../components/ui/States'
import { gerarCodigoPix } from '../lib/pix'
import { buscarConfiguracaoDoacoes, type ConfiguracaoDoacoes } from '../services/doacoesService'

const perguntasDizimo = [
  {
    pergunta: 'Como funciona a Pastoral do Dízimo?',
    resposta:
      'A Pastoral do Dízimo funciona através de plantões nas missas, realizados pelos agentes da pastoral.',
    icone: Users,
  },
  {
    pergunta: 'Qual é a função dos agentes da Pastoral do Dízimo?',
    resposta:
      'Acolher e orientar os dizimistas em relação à contribuição com o dízimo, realizar o cadastro dos dizimistas e fazer a arrecadação do dízimo no final das missas.',
    icone: HandHeart,
  },
  {
    pergunta: 'Onde devo levar o dízimo?',
    resposta: 'Nos plantões das missas, na secretaria da paróquia ou através do PIX da paróquia.',
    icone: MapPin,
  },
  {
    pergunta: 'Quando devo contribuir com o dízimo?',
    resposta: 'Mensalmente.',
    icone: CalendarDays,
  },
  {
    pergunta: 'Qual o valor que devo contribuir com o dízimo?',
    resposta:
      'Embora a palavra dízimo tenha o significado de 10%, a pessoa fica livre para definir o valor do seu dízimo conforme o impulso do seu coração. Ou seja, o dizimista deve sentir-se livre diante de Deus para fazer sua contribuição.',
    icone: Heart,
  },
]

function useCopia() {
  const [copiado, setCopiado] = useState(false)

  useEffect(() => {
    if (!copiado) return
    const timer = window.setTimeout(() => setCopiado(false), 2500)
    return () => window.clearTimeout(timer)
  }, [copiado])

  async function copiar(texto: string) {
    try {
      await navigator.clipboard.writeText(texto)
      setCopiado(true)
    } catch (error) {
      console.error('Não foi possível copiar:', error)
    }
  }

  return { copiado, copiar }
}

export default function Doacoes() {
  const [configuracao, setConfiguracao] = useState<ConfiguracaoDoacoes | null>(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(false)
  const [qrCode, setQrCode] = useState('')
  const [erroQr, setErroQr] = useState(false)

  const chave = useCopia()
  const codigo = useCopia()

  async function carregar() {
    setCarregando(true)
    setErro(false)
    try {
      setConfiguracao(await buscarConfiguracaoDoacoes())
    } catch (error) {
      console.error('Erro ao carregar página de doações:', error)
      setErro(true)
    } finally {
      setCarregando(false)
    }
  }

  useEffect(() => {
    void carregar()
  }, [])

  const pixDisponivel = Boolean(
    configuracao?.pix_ativo && configuracao.chave_pix?.trim() && configuracao.beneficiario_pix?.trim(),
  )

  const codigoPix = (() => {
    if (!pixDisponivel || !configuracao?.chave_pix || !configuracao.beneficiario_pix) return ''
    try {
      return gerarCodigoPix(
        configuracao.chave_pix,
        configuracao.beneficiario_pix,
        configuracao.tipo_chave_pix || '',
      )
    } catch (error) {
      console.error('Erro ao gerar código Pix:', error)
      return ''
    }
  })()

  useEffect(() => {
    let cancelado = false
    setQrCode('')
    setErroQr(false)

    if (!pixDisponivel) return

    if (!codigoPix) {
      setErroQr(true)
      return
    }

    QRCode.toDataURL(codigoPix, {
      errorCorrectionLevel: 'M',
      margin: 2,
      width: 320,
      color: { dark: '#173d2b', light: '#FFFFFF' },
    })
      .then((imagem) => !cancelado && setQrCode(imagem))
      .catch((error) => {
        console.error('Erro ao gerar QR Code Pix:', error)
        if (!cancelado) setErroQr(true)
      })

    return () => {
      cancelado = true
    }
  }, [pixDisponivel, codigoPix])

  const titulo = configuracao?.titulo?.trim() || 'Dízimo e Doações'
  const textoApresentacao =
    configuracao?.texto_apresentacao?.trim() ||
    'Sua generosidade fortalece nossa comunidade e ajuda a manter viva a missão evangelizadora da Paróquia Santa Luzia do Bom Futuro.'
  const textoDizimo =
    configuracao?.texto_dizimo?.trim() ||
    'O dízimo é uma expressão de gratidão a Deus e de compromisso com a comunidade. Cada contribuição ajuda nossa paróquia a continuar sua missão.'

  return (
    <>
      <SEO
        title="Dízimo e doações"
        description="Contribua com a Paróquia Santa Luzia do Bom Futuro pelo PIX, nos plantões das missas ou na secretaria. Saiba como funciona a Pastoral do Dízimo."
      />

      <PageHero
        tone="wine"
        eyebrow="Generosidade e fé"
        breadcrumb="Dízimo e doações"
        title={carregando ? 'Dízimo e Doações' : titulo}
        description={<span className="whitespace-pre-line">{textoApresentacao}</span>}
      >
        <a href="#contribuir" className="btn btn-gold btn-lg mt-10">
          <QrCode size={18} aria-hidden="true" />
          Contribuir agora
        </a>
      </PageHero>

      {/* Contribuição */}
      <section id="contribuir" className="section-tight scroll-mt-[var(--header-h)] bg-ivory">
        <div className="container-site grid items-start gap-14 lg:grid-cols-[1fr_480px] lg:gap-20">
          <div className="lg:pt-6" data-reveal="left">
            <span className="eyebrow">Uma expressão de fé</span>
            <h2 className="display display-md mt-5">
              O dízimo é um gesto de <em>gratidão e partilha.</em>
            </h2>
            <p className="body-text mt-7 whitespace-pre-line">{textoDizimo}</p>

            <ul className="mt-10 grid gap-px overflow-hidden rounded-xl border border-sand bg-sand sm:grid-cols-3">
              {[
                { icone: Church, titulo: 'Plantões', texto: 'Ao fim das missas' },
                { icone: MapPin, titulo: 'Secretaria', texto: 'Terça a sábado' },
                { icone: QrCode, titulo: 'PIX', texto: pixDisponivel ? 'QR Code ao lado' : 'Em breve' },
              ].map(({ icone: Icone, titulo: t, texto }) => (
                <li key={t} className="bg-white p-5">
                  <Icone size={18} className="text-gold-600" aria-hidden="true" />
                  <p className="mt-3 font-display text-xl font-semibold text-pine-800">{t}</p>
                  <p className="text-sm text-ink-mute">{texto}</p>
                </li>
              ))}
            </ul>

            {configuracao?.outras_informacoes?.trim() && (
              <div className="mt-8 flex gap-4 rounded-xl border border-gold-200 bg-gold-100/50 p-6">
                <Info size={18} className="mt-0.5 shrink-0 text-gold-700" aria-hidden="true" />
                <div>
                  <h3 className="font-semibold text-ink">Informações adicionais</h3>
                  <p className="mt-2 whitespace-pre-line text-sm leading-7 text-ink-soft">
                    {configuracao.outras_informacoes}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Cartão PIX */}
          <div data-reveal="right">
            {carregando ? (
              <div className="skeleton h-[560px] rounded-2xl" aria-busy="true" aria-label="Carregando dados do PIX" />
            ) : erro ? (
              <ErrorState
                message="Não foi possível carregar as informações de contribuição. Tente novamente mais tarde."
                onRetry={carregar}
              />
            ) : pixDisponivel ? (
              <div className="card overflow-hidden shadow-lift">
                <div className="on-dark flex items-center justify-between gap-4 bg-pine-800 px-7 py-5 text-white">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-300">
                      Contribua pelo PIX
                    </p>
                    <p className="mt-1 font-display text-2xl font-semibold">Escaneie o QR Code</p>
                  </div>
                  <QrCode size={26} className="text-gold-400" aria-hidden="true" />
                </div>

                <div className="p-7">
                  <div className="mx-auto flex aspect-square w-full max-w-[260px] items-center justify-center rounded-xl border border-sand bg-white p-3">
                    {qrCode ? (
                      <img
                        src={qrCode}
                        alt="QR Code PIX para contribuição à Paróquia Santa Luzia do Bom Futuro"
                        className="h-full w-full object-contain"
                        width={320}
                        height={320}
                      />
                    ) : erroQr ? (
                      <p className="px-4 text-center text-sm text-[#8b1420]">
                        Não foi possível gerar o QR Code. Utilize a chave PIX abaixo.
                      </p>
                    ) : (
                      <span className="spinner" role="status" aria-label="Gerando QR Code" />
                    )}
                  </div>
                  <p className="mt-4 text-center text-sm text-ink-mute">
                    PIX sem valor definido — escolha o valor no app do seu banco.
                  </p>

                  <dl className="mt-7 divide-y divide-sand border-y border-sand text-sm">
                    <div className="flex justify-between gap-4 py-3">
                      <dt className="text-ink-mute">Beneficiário</dt>
                      <dd className="text-right font-semibold text-ink">{configuracao?.beneficiario_pix}</dd>
                    </div>
                    {configuracao?.banco_pix && (
                      <div className="flex justify-between gap-4 py-3">
                        <dt className="text-ink-mute">Instituição</dt>
                        <dd className="text-right text-ink">{configuracao.banco_pix}</dd>
                      </div>
                    )}
                    <div className="flex justify-between gap-4 py-3">
                      <dt className="text-ink-mute">Tipo de chave</dt>
                      <dd className="text-right text-ink">{configuracao?.tipo_chave_pix || 'PIX'}</dd>
                    </div>
                  </dl>

                  <div className="mt-6">
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-ink-mute">Chave PIX</p>
                    <div className="mt-2 flex items-center gap-3 rounded-xl border border-sand bg-parchment p-2 pl-4">
                      <span className="min-w-0 flex-1 break-all font-medium text-pine-800">
                        {configuracao?.chave_pix}
                      </span>
                      <button
                        type="button"
                        onClick={() => configuracao?.chave_pix && chave.copiar(configuracao.chave_pix)}
                        className="btn btn-sm btn-square shrink-0"
                      >
                        {chave.copiado ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                        {chave.copiado ? 'Copiada' : 'Copiar'}
                      </button>
                    </div>
                  </div>

                  {codigoPix && (
                    <button
                      type="button"
                      onClick={() => codigo.copiar(codigoPix)}
                      className="btn btn-outline btn-block btn-square mt-4"
                    >
                      {codigo.copiado ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                      {codigo.copiado ? 'Pix Copia e Cola copiado!' : 'Copiar Pix Copia e Cola'}
                    </button>
                  )}

                  <p className="sr-only" aria-live="polite">
                    {chave.copiado ? 'Chave PIX copiada.' : ''}
                    {codigo.copiado ? 'Código Pix Copia e Cola copiado.' : ''}
                  </p>

                  <p className="mt-6 flex items-start gap-2.5 text-xs leading-5 text-ink-mute">
                    <ShieldCheck size={15} className="mt-0.5 shrink-0 text-pine-700" aria-hidden="true" />
                    Antes de confirmar a transferência, confira os dados do beneficiário no
                    aplicativo do seu banco.
                  </p>
                </div>
              </div>
            ) : (
              <div className="card p-8 text-center md:p-10">
                <span className="icon-tile icon-tile--gold mx-auto h-14 w-14 rounded-full">
                  <Heart size={24} aria-hidden="true" />
                </span>
                <h3 className="heading heading-md mt-6">Contribuição pelo PIX</h3>
                <p className="mx-auto mt-3 max-w-sm text-sm leading-7 text-ink-soft">
                  As informações para contribuição pelo PIX estarão disponíveis em
                  breve. Você também pode realizar sua contribuição nos plantões das
                  missas ou na secretaria da paróquia.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Pastoral do Dízimo */}
      <section className="section-tight surface-parchment border-y border-sand">
        <div className="container-site grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div data-reveal="left">
            <span className="eyebrow">Pastoral do Dízimo</span>
            <h2 className="display display-md mt-5">
              Uma pastoral de <em>acolhimento e orientação.</em>
            </h2>
            <p className="body-text mt-6">
              Conheça o trabalho dos agentes da Pastoral do Dízimo e saiba como
              participar dessa missão de fé e partilha.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2" data-reveal="right">
            <article className="card p-7">
              <span className="icon-tile">
                <Church size={20} aria-hidden="true" />
              </span>
              <h3 className="heading heading-md mt-6">Como funciona?</h3>
              <p className="mt-3 text-[15px] leading-7 text-ink-soft">
                A Pastoral do Dízimo realiza plantões durante as missas, por meio de
                seus agentes, que estão disponíveis para acolher e orientar os
                dizimistas.
              </p>
            </article>
            <article className="card p-7">
              <span className="icon-tile icon-tile--gold">
                <HandHeart size={20} aria-hidden="true" />
              </span>
              <h3 className="heading heading-md mt-6">O papel dos agentes</h3>
              <p className="mt-3 text-[15px] leading-7 text-ink-soft">
                Os agentes acolhem e orientam os dizimistas sobre a contribuição,
                realizam cadastros e fazem a arrecadação do dízimo ao final das missas.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Perguntas frequentes */}
      <section className="section-tight bg-ivory">
        <div className="container-narrow">
          <div className="text-center" data-reveal="up">
            <span className="eyebrow eyebrow--plain">Tire suas dúvidas</span>
            <h2 className="display display-md mt-5">
              Instruções sobre <em>o dízimo.</em>
            </h2>
          </div>

          <div className="mt-12 border-t border-sand" data-reveal="up">
            {perguntasDizimo.map(({ pergunta, resposta, icone: Icone }, index) => (
              <details key={pergunta} className="group border-b border-sand" open={index === 0}>
                <summary className="flex cursor-pointer list-none items-center gap-5 py-6 [&::-webkit-details-marker]:hidden">
                  <span className="numeral w-8 text-lg text-gold-600">{String(index + 1).padStart(2, '0')}</span>
                  <span className="flex-1 font-display text-[1.4rem] font-semibold leading-snug text-pine-800 md:text-2xl">
                    {pergunta}
                  </span>
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-sand text-pine-800 transition duration-500 group-open:rotate-45 group-open:border-pine-800 group-open:bg-pine-800 group-open:text-gold-300"
                    aria-hidden="true"
                  >
                    <Plus size={16} />
                  </span>
                </summary>
                <div className="flex gap-4 pb-7 pl-[52px] pr-4">
                  <Icone size={18} className="mt-1 shrink-0 text-gold-600" aria-hidden="true" />
                  <p className="text-[15px] leading-7 text-ink-soft">{resposta}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Agradecimento */}
      <section className="on-dark grain relative overflow-hidden bg-pine-900 text-white">
        <div className="container-narrow section-tight text-center" data-reveal="up">
          <Heart size={26} className="mx-auto text-gold-400" aria-hidden="true" />
          <h2 className="display display-md mt-6">
            Obrigado por fazer parte <em>desta missão!</em>
          </h2>
          <p className="lead mx-auto mt-6 max-w-2xl">
            Agradecemos a todos os dizimistas e benfeitores que, com fé e
            generosidade, colaboram para que nossa comunidade continue acolhendo,
            evangelizando e servindo.
          </p>
        </div>
      </section>
    </>
  )
}
