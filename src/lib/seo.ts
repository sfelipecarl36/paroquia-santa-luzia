import { site } from '../config/site'

/** Dados estruturados institucionais da paróquia (schema.org/Church). */
export function dadosEstruturadosParoquia() {
  const siteUrl = (import.meta.env.VITE_SITE_URL || window.location.origin).replace(/\/+$/, '')

  return {
    '@context': 'https://schema.org',
    '@type': 'Church',
    name: site.nome,
    url: siteUrl,
    logo: `${siteUrl}/images/brasao-paroquia.png`,
    image: `${siteUrl}/images/fachada.jpg`,
    telephone: '+55 91 98379-4121',
    foundingDate: String(site.fundacao),
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.endereco.logradouro,
      addressLocality: site.endereco.cidade,
      addressRegion: site.endereco.uf,
      postalCode: site.endereco.cep,
      addressCountry: 'BR',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: site.endereco.latitude,
      longitude: site.endereco.longitude,
    },
    sameAs: [site.redes.instagram.url, site.redes.facebook.url],
  }
}
