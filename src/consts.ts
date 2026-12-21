// Datos centrales del estudio: se usan en SEO, JSON-LD, header y footer.
export const SITE = {
  name: 'PI Arquitectos',
  shortName: 'PI',
  title: 'PI Arquitectos — Estudio de arquitectura y diseño',
  description:
    'PI Arquitectos: servicios profesionales de diseño arquitectónico, construcción, remodelación e interiorismo en la Ciudad de México.',
  founder: 'Iramh Alvarez',
  locale: 'es_MX',
  lang: 'es-MX',
  email: 'hola@piarquitectos.com.mx',
  formspreeId: 'xqpbynae', // https://formspree.io/f/xqpbynae
  phone: '+00 000 000 000',
  address: {
    street: 'Calle Ejemplo 123',
    city: 'Ciudad de México',
    region: 'CDMX',
    postalCode: '00000',
    country: 'MX',
  },
  social: {
    instagram: 'https://instagram.com/piarquitectos',
    threads: 'https://www.threads.com/@piarquitectos',
  },
  ogImage: 'og-default.png', // relativo a la ruta base
} as const;
