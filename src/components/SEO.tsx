import { Helmet } from 'react-helmet-async'
import { useLocation } from 'react-router-dom'
import { site } from '../config/site'

type SEOProps = {
  title: string
  description: string
  image?: string
  type?: 'website' | 'article'
  publishedTime?: string | null
  noindex?: boolean
  /** Dados estruturados (schema.org) adicionais em JSON-LD. */
  jsonLd?: Record<string, unknown>
}

export default function SEO({
  title,
  description,
  image = '/images/brasao-og.jpg',
  type = 'website',
  publishedTime,
  noindex = false,
  jsonLd,
}: SEOProps) {
  const location = useLocation()

  const siteUrl = (import.meta.env.VITE_SITE_URL || window.location.origin).replace(/\/+$/, '')

  const canonicalUrl = `${siteUrl}${location.pathname === '/' ? '/' : location.pathname}`

  const imageUrl = image.startsWith('http')
    ? image
    : `${siteUrl}${image.startsWith('/') ? '' : '/'}${image}`

  const tituloCompleto = title === site.nome ? site.nome : `${title} | ${site.nome}`

  return (
    <Helmet>
      <title>{tituloCompleto}</title>

      <meta name="description" content={description} />
      <meta name="robots" content={noindex ? 'noindex, nofollow' : 'index, follow'} />
      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={site.nome} />
      <meta property="og:title" content={tituloCompleto} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:image:alt" content={title} />
      <meta property="og:locale" content="pt_BR" />

      {type === 'article' && publishedTime && (
        <meta property="article:published_time" content={publishedTime} />
      )}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={tituloCompleto} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />

      {jsonLd && <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>}
    </Helmet>
  )
}
