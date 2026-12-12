import { ServiceDetail } from '../config/servicesData';

const BASE_URL = 'https://www.aeitch.com';

/** Schema.org Service entity, linked to the sitewide Organization node in index.html. */
export function buildServiceSchema(service: ServiceDetail, description = service.shortDescription) {
  const url = `${BASE_URL}${service.path}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name: service.schemaName,
    serviceType: service.title,
    url,
    provider: {
      '@type': 'Organization',
      '@id': `${BASE_URL}/#organization`,
      name: 'AEITCH',
      url: `${BASE_URL}/`,
    },
    areaServed: 'US',
    description,
  };
}
