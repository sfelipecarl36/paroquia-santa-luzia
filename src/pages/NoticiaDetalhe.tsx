import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, CalendarDays, Check, Clock3, Copy, Newspaper, Share2 } from 'lucide-react'

import SEO from '../components/SEO'
import { BrandIcon } from '../components/ui/SocialIcons'
import { whatsappPath } from '../config/redes'
import { EmptyState } from '../components/ui/States'
import { dataDaNoticia, formatarData, tempoDeLeitura } from '../lib/format'
import { buscarNoticiaPorSlug, type Noticia } from '../services/noticiasService'

export default function NoticiaDetalhe() {
  const { slug } = useParams()

  const [noticia, setNoticia] = useState<Noticia | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [copiado, setCopiado] = useState(false)

  useEffect(() => {
    let ativo = true

    async function carregar() {
      setLoading(true)
      setError(false)

      if (!slug) {
        setError(true)
        setLoading(false)
        return
      }

      try {
        const resultado = await buscarNoticiaPorSlug(slug)
        if (ativo) setNoticia(resultado)
      } catch (err) {
        console.error('Erro ao carregar notícia:', err)
        if (ativo) setError(true)
      } finally {
        if (ativo) setLoading(false)
      }
    }

    void carregar()
    return () => {
      ativo = false
    }
  }, [slug])

  useEffect(() => {
    if (!copiado) return
    const timer = window.setTimeout(() => setCopiado(false), 2500)
    return () => window.clearTimeout(timer)
  }, [copiado])

  const linkNoticia = typeof window !== 'undefined' ? window.location.href : ''

  function compartilharWhatsApp() {
    if (!noticia) return
    const mensagem = `${noticia.titulo}\n\nConfira esta notícia da Paróquia Santa Luzia do Bom Futuro:\n${linkNoticia}`
    window.open(`https://wa.me/?text=${encodeURIComponent(mensagem)}`, '_blank', 'noopener,noreferrer')
  }

  async function copiarLink() {
    try {
      await navigator.clipboard.writeText(linkNoticia)
      setCopiado(true)
    } catch (err) {
      console.error('Erro ao copiar o link:', err)
    }
  }

  async function compartilhar() {
    if (!noticia) return
    try {
      if (navigator.share) {
        await navigator.share({
          title: noticia.titulo,
          text: noticia.resumo || 'Confira esta notícia da nossa paróquia.',
          url: linkNoticia,
        })
      } else {
        await copiarLink()
      }
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') return
      await copiarLink()
    }
  }

  if (loading) {
    return (
      <div aria-busy="true" aria-label="Carregando notícia">
        <div className="bg-pine-900 py-24">
          <div className="container-narrow space-y-5">
            <div className="h-3 w-32 rounded bg-white/10" />
            <div className="h-12 w-full rounded bg-white/10" />
            <div className="h-12 w-3/4 rounded bg-white/10" />
          </div>
        </div>
        <div className="container-narrow space-y-4 py-16">
          <div className="skeleton aspect-[16/9] rounded-2xl" />
          <div className="skeleton h-4 w-full" />
          <div className="skeleton h-4 w-11/12" />
          <div className="skeleton h-4 w-4/5" />
        </div>
      </div>
    )
  }

  if (error || !noticia) {
    return (
      <>
        <SEO title="Notícia não encontrada" description="Esta publicação não está disponível." noindex />
        <section className="section bg-ivory">
          <div className="container-narrow">
            <EmptyState
              icon={<Newspaper size={24} aria-hidden="true" />}
              title="Notícia não encontrada"
              description="Essa publicação pode ter sido removida ou não está disponível."
              action={
                <Link to="/noticias" className="btn btn-sm">
                  <ArrowLeft size={15} aria-hidden="true" />
                  Voltar para notícias
                </Link>
              }
            />
          </div>
        </section>
      </>
    )
  }

  const data = dataDaNoticia(noticia)
  const minutos = tempoDeLeitura(noticia.conteudo)

  return (
    <>
      <SEO
        title={noticia.titulo}
        description={
          noticia.resumo || 'Confira esta notícia da Paróquia Santa Luzia do Bom Futuro, em Belém do Pará.'
        }
        image={noticia.imagem_capa || undefined}
        type="article"
        publishedTime={noticia.publicada_em}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'NewsArticle',
          headline: noticia.titulo,
          description: noticia.resumo || undefined,
          image: noticia.imagem_capa ? [noticia.imagem_capa] : undefined,
          datePublished: noticia.publicada_em || noticia.created_at,
          dateModified: noticia.updated_at,
          publisher: { '@type': 'Organization', name: 'Paróquia Santa Luzia do Bom Futuro' },
        }}
      />

      <article>
        <header className="on-dark grain relative overflow-hidden bg-pine-900 text-white">
          <div
            className="absolute inset-0"
            aria-hidden="true"
            style={{ background: 'radial-gradient(80% 90% at 80% 0%, rgb(217 197 138 / 0.12), transparent 60%)' }}
          />
          <div className={`container-narrow relative pt-12 md:pt-16 ${noticia.imagem_capa ? 'pb-40 md:pb-56' : 'pb-16 md:pb-24'}`}>
            <Link
              to="/noticias"
              className="inline-flex items-center gap-2 text-sm text-white/70 transition hover:text-gold-300"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              Todas as notícias
            </Link>

            <p className="mt-10 animate-fade-up">
              <span className="badge bg-gold-400 text-pine-900">{noticia.categoria}</span>
            </p>

            <h1 className="display mt-6 animate-fade-up text-[2.4rem] leading-[1.05] [animation-delay:100ms] md:text-[3.6rem]">
              {noticia.titulo}
            </h1>

            {noticia.resumo && (
              <p className="lead mt-6 animate-fade-up [animation-delay:200ms]">{noticia.resumo}</p>
            )}

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/15 pt-6 text-sm text-white/65 animate-fade-up [animation-delay:300ms]">
              <span className="inline-flex items-center gap-2">
                <CalendarDays size={15} aria-hidden="true" />
                <time dateTime={data}>{formatarData(data)}</time>
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock3 size={15} aria-hidden="true" />
                {minutos} min de leitura
              </span>
            </div>
          </div>
        </header>

        <div className="bg-ivory">
          <div className="container-narrow pb-20">
            {noticia.imagem_capa && (
              <figure className="relative -mt-28 md:-mt-44">
                <img
                  src={noticia.imagem_capa}
                  alt={noticia.titulo}
                  className="mx-auto block h-auto max-h-[85vh] w-auto max-w-full rounded-2xl shadow-deep"
                  fetchPriority="high"
                />
              </figure>
            )}

            <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_auto]">
              <div
                className="prose-noticia max-w-[68ch]"
                dangerouslySetInnerHTML={{ __html: noticia.conteudo }}
              />

              {/* Compartilhamento */}
              <aside aria-label="Compartilhar" className="lg:sticky lg:top-[calc(var(--header-h)+32px)] lg:self-start">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-ink-mute">Compartilhe</p>
                <div className="mt-4 flex gap-2 lg:flex-col">
                  <button
                    type="button"
                    onClick={compartilharWhatsApp}
                    className="icon-btn h-11 w-11 rounded-full hover:border-[#1fa855] hover:bg-[#1fa855] hover:text-white"
                    aria-label="Compartilhar no WhatsApp"
                    title="WhatsApp"
                  >
                    <BrandIcon path={whatsappPath} size={17} />
                  </button>
                  <button
                    type="button"
                    onClick={compartilhar}
                    className="icon-btn h-11 w-11 rounded-full"
                    aria-label="Compartilhar"
                    title="Compartilhar"
                  >
                    <Share2 size={17} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={copiarLink}
                    className="icon-btn h-11 w-11 rounded-full"
                    aria-label={copiado ? 'Link copiado' : 'Copiar link'}
                    title="Copiar link"
                  >
                    {copiado ? <Check size={17} className="text-[#1f6b3a]" aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
                  </button>
                </div>
                <p className="mt-3 h-5 text-xs font-semibold text-[#1f6b3a]" aria-live="polite">
                  {copiado ? 'Link copiado!' : ''}
                </p>
              </aside>
            </div>

            <div className="mt-16 flex flex-col gap-6 border-t border-sand pt-10 sm:flex-row sm:items-center sm:justify-between">
              <Link to="/noticias" className="link-arrow">
                <ArrowLeft size={16} aria-hidden="true" />
                Voltar para todas as notícias
              </Link>
              <p className="font-display text-lg italic text-gold-700">Paróquia Santa Luzia do Bom Futuro</p>
            </div>
          </div>
        </div>
      </article>
    </>
  )
}
