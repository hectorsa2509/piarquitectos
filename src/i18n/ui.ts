export const LANGS = { es: 'Español', en: 'English' } as const;
export type Lang = keyof typeof LANGS;
export const DEFAULT_LANG: Lang = 'es';

export const LOCALE: Record<Lang, { htmlLang: string; og: string }> = {
  es: { htmlLang: 'es-MX', og: 'es_MX' },
  en: { htmlLang: 'en', og: 'en_US' },
};

// Ruta base del sitio ('' en dominio propio, '/piarquitectos' en GitHub Pages)
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
/** Antepone la ruta base a una ruta absoluta del sitio: withBase('/logo.svg') */
export const withBase = (path: string) => `${BASE}${path}`;

// Rutas por idioma (la sección de proyectos cambia de nombre en inglés). Siempre con "/" final.
export const ROUTES = {
  home: { es: withBase('/'), en: withBase('/en/') },
  project: { es: withBase('/proyectos/'), en: withBase('/en/projects/') },
} as const;

export const projectUrl = (lang: Lang, slug: string) => `${ROUTES.project[lang]}${slug}/`;
export const homeUrl = (lang: Lang, hash = '') => `${ROUTES.home[lang]}${hash}`;

export const CATEGORIES: Record<string, Record<Lang, string>> = {
  Remodelación: { es: 'Remodelación', en: 'Remodeling' },
  Interiorismo: { es: 'Interiorismo', en: 'Interior design' },
  Mobiliario: { es: 'Mobiliario', en: 'Furniture' },
  Residencial: { es: 'Residencial', en: 'Residential' },
  Comercial: { es: 'Comercial', en: 'Commercial' },
};

export const ui = {
  es: {
    'site.title': 'PI Arquitectos — Diseño arquitectónico y construcción en CDMX',
    'site.description':
      'PI Arquitectos: servicios profesionales de diseño arquitectónico, construcción, remodelación e interiorismo en la Ciudad de México.',
    skip: 'Saltar al contenido',
    'nav.projects': 'Proyectos',
    'nav.studio': 'Estudio',
    'nav.services': 'Servicios',
    'nav.contact': 'Contacto',
    'nav.main': 'Principal',
    'nav.home': 'inicio',
    'lang.switch': 'Cambiar idioma',
    'hero.eyebrow': 'Arquitectura · Construcción · Interiorismo',
    'hero.title1': 'Arquitectura esencial,',
    'hero.title2': 'espacios que permanecen.',
    'hero.cta': 'Ver proyectos',
    'hero.cta2': 'Hablemos',
    'carousel.label': 'Proyectos destacados',
    'carousel.of': 'de',
    'carousel.prev': 'Proyecto anterior',
    'carousel.next': 'Proyecto siguiente',
    'carousel.pause': 'Pausar carrusel',
    'carousel.play': 'Reproducir carrusel',
    'portfolio.eyebrow': 'Portafolio',
    'portfolio.title': 'Proyectos seleccionados',
    'portfolio.all': 'Todos',
    'portfolio.filter': 'Filtrar proyectos por categoría',
    'studio.eyebrow': 'El estudio',
    'studio.title': 'Menos forma, más sentido.',
    'studio.p1':
      'Somos un estudio que entiende la arquitectura como un ejercicio de precisión. Trabajamos con pocos materiales, luz natural y proporciones cuidadas para crear espacios serenos y duraderos.',
    'studio.p2':
      'Dirigido por {founder}, ofrecemos servicios profesionales de diseño arquitectónico y construcción en la Ciudad de México: de la idea al modelo 3D, y del modelo a la obra terminada.',
    'services.eyebrow': 'Servicios',
    'services.title': 'Qué hacemos',
    's1.t': 'Diseño arquitectónico',
    's1.d': 'Proyecto arquitectónico residencial desde el concepto, con modelos 3D para decidir antes de construir.',
    's2.t': 'Remodelación',
    's2.d': 'Cocinas, baños y departamentos completos: redistribución, instalaciones y acabados.',
    's3.t': 'Interiorismo',
    's3.d': 'Materiales, iluminación y ambientación para espacios serenos y funcionales.',
    's4.t': 'Mobiliario a medida',
    's4.d': 'Libreros, muebles de baño, cocinas y piezas únicas diseñadas para cada espacio.',
    'contact.eyebrow': 'Contacto',
    'contact.title': '¿Tienes un proyecto en mente?',
    'contact.text': 'Escríbenos a {email} o usa el formulario.',
    'form.name': 'Nombre',
    'form.email': 'Email',
    'form.type': 'Tipo de proyecto',
    'form.message': 'Cuéntanos tu proyecto',
    'form.send': 'Enviar mensaje',
    'form.sending': 'Enviando…',
    'form.sent': '¡Gracias! Recibimos tu mensaje y te responderemos pronto.',
    'form.error': 'No pudimos enviar el mensaje. Inténtalo de nuevo o escríbenos a {email}.',
    'form.subject': 'Nuevo proyecto',
    'project.category': 'Categoría',
    'project.location': 'Ubicación',
    'project.year': 'Año',
    'project.area': 'Superficie',
    'project.back': '← Todos los proyectos',
    'project.crumbs': 'Migas de pan',
    'project.home': 'Inicio',
    'footer.nav': 'Pie de página',
    'footer.rights': 'Todos los derechos reservados.',
  },
  en: {
    'site.title': 'PI Arquitectos — Architectural design & construction in Mexico City',
    'site.description':
      'PI Arquitectos: professional architectural design, construction, remodeling and interior design services in Mexico City.',
    skip: 'Skip to content',
    'nav.projects': 'Projects',
    'nav.studio': 'Studio',
    'nav.services': 'Services',
    'nav.contact': 'Contact',
    'nav.main': 'Main',
    'nav.home': 'home',
    'lang.switch': 'Change language',
    'hero.eyebrow': 'Architecture · Construction · Interiors',
    'hero.title1': 'Essential architecture,',
    'hero.title2': 'spaces that endure.',
    'hero.cta': 'View projects',
    'hero.cta2': "Let's talk",
    'carousel.label': 'Featured projects',
    'carousel.of': 'of',
    'carousel.prev': 'Previous project',
    'carousel.next': 'Next project',
    'carousel.pause': 'Pause carousel',
    'carousel.play': 'Play carousel',
    'portfolio.eyebrow': 'Portfolio',
    'portfolio.title': 'Selected projects',
    'portfolio.all': 'All',
    'portfolio.filter': 'Filter projects by category',
    'studio.eyebrow': 'The studio',
    'studio.title': 'Less form, more meaning.',
    'studio.p1':
      'We see architecture as an exercise in precision. We work with few materials, natural light and careful proportions to create calm, lasting spaces.',
    'studio.p2':
      'Led by {founder}, we provide professional architectural design and construction services in Mexico City: from idea to 3D model, and from model to finished build.',
    'services.eyebrow': 'Services',
    'services.title': 'What we do',
    's1.t': 'Architectural design',
    's1.d': 'Residential architecture from concept onward, with 3D models so you can decide before building.',
    's2.t': 'Remodeling',
    's2.d': 'Kitchens, bathrooms and full apartments: new layouts, installations and finishes.',
    's3.t': 'Interior design',
    's3.d': 'Materials, lighting and styling for calm, functional spaces.',
    's4.t': 'Custom furniture',
    's4.d': 'Bookshelves, vanities, kitchens and one-off pieces designed for each space.',
    'contact.eyebrow': 'Contact',
    'contact.title': 'Have a project in mind?',
    'contact.text': 'Email us at {email} or use the form.',
    'form.name': 'Name',
    'form.email': 'Email',
    'form.type': 'Project type',
    'form.message': 'Tell us about your project',
    'form.send': 'Send message',
    'form.sending': 'Sending…',
    'form.sent': 'Thank you! We received your message and will reply soon.',
    'form.error': 'We couldn’t send your message. Please try again or email us at {email}.',
    'form.subject': 'New project',
    'project.category': 'Category',
    'project.location': 'Location',
    'project.year': 'Year',
    'project.area': 'Area',
    'project.back': '← All projects',
    'project.crumbs': 'Breadcrumb',
    'project.home': 'Home',
    'footer.nav': 'Footer',
    'footer.rights': 'All rights reserved.',
  },
} as const;

export type UIKey = keyof (typeof ui)['es'];

export function useTranslations(lang: Lang) {
  return (key: UIKey, vars: Record<string, string> = {}) =>
    Object.entries(vars).reduce<string>((s, [k, v]) => s.replace(`{${k}}`, v), ui[lang][key] ?? ui.es[key]);
}

export const categoryLabel = (cat: string, lang: Lang) => CATEGORIES[cat]?.[lang] ?? cat;

/** id de la colección "es/slug" -> { lang, slug } */
export const splitId = (id: string) => {
  const [lang, ...rest] = id.split('/');
  return { lang: lang as Lang, slug: rest.join('/') };
};
