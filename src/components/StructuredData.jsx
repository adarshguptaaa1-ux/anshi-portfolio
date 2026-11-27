import { contactDetails, regionalServiceAreas, siteUrl } from '../data/siteConfig'
import { services } from '../data/services'

function getVerifiedInstagramUrl() {
  try {
    const url = new URL(contactDetails.instagramUrl)
    if (url.protocol === 'https:' && ['instagram.com', 'www.instagram.com'].includes(url.hostname)) {
      return url.toString()
    }
  } catch {
    return ''
  }

  return ''
}

export default function StructuredData() {
  const personId = `${siteUrl}#person`
  const areaServed = [regionalServiceAreas.primary, ...regionalServiceAreas.nearby].map(
    ({ city, alternateName, region, country }) => ({
      '@type': 'Place',
      name: city,
      ...(alternateName ? { alternateName } : {}),
      address: {
        '@type': 'PostalAddress',
        addressLocality: city,
        addressRegion: region,
        addressCountry: country,
      },
    }),
  )

  const person = {
    '@type': 'Person',
    '@id': personId,
    name: 'Anshi Gupta',
    jobTitle: 'Choreographer and Dance Artist',
    description:
      'Anshi Gupta is a choreographer and dance artist based in Bhopal, Madhya Pradesh, India.',
    url: siteUrl,
    ...(getVerifiedInstagramUrl() ? { sameAs: [getVerifiedInstagramUrl()] } : {}),
  }

  const serviceNodes = services.map((service) => ({
    '@type': 'Service',
    '@id': `${siteUrl}#${service.id}`,
    name: service.title,
    serviceType: service.title,
    description: service.description,
    provider: { '@id': personId },
    areaServed,
  }))

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [person, ...serviceNodes],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
      }}
    />
  )
}
