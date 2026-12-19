// src/i18n/ui.js
// Textos del sitio en español (es) e inglés (en), y utilidades de rutas.
//
// Cómo funciona el sitio bilingüe:
//  - Español es el idioma principal y vive en la raíz:  /  y  /proyectos/...
//  - Inglés vive bajo el prefijo /en:                   /en/ y /en/proyectos/...
//  - El botón ES/EN del header lleva a la misma página en el otro idioma.
//
// Para cambiar un texto, edítalo aquí en ambos idiomas.
// Los casos de estudio (Markdown) están en src/content/proyectos/es/ y /en/.

export const idiomas = { es: 'Español', en: 'English' };
export const idiomaPorDefecto = 'es';

export const textos = {
  es: {
    'meta.title': 'José Barra · Analista de Datos y BI',
    'meta.description': 'Portafolio de análisis de datos y business intelligence de José Barra: SQL, Power BI y Python.',
    'skip': 'Saltar al contenido',
    'nav.aria': 'Principal',
    'nav.home': 'José Barra, ir al inicio',
    'nav.projects': 'Proyectos',
    'nav.stack': 'Stack',
    'nav.contact': 'Contacto',
    'lang.aria': 'Cambiar idioma',

    'hero.eyebrow': 'Analista de datos · Business intelligence',
    'hero.title': 'Convierto bases de datos en decisiones.',
    'hero.text': 'Ingeniero Civil Industrial mención Informática (Universidad de La Frontera). Trabajo con SQL, Power BI y Python para pasar de datos crudos a modelos limpios, KPIs claros e insights que se pueden usar.',
    'hero.cta': 'Ver proyectos',
    'hero.contact': 'Contacto',
    'hero.photoAlt': 'José Barra presentando un proyecto frente a una audiencia',

    'projects.eyebrow': 'Proyectos',
    'projects.title': 'Datos reales, problemas reales.',
    'projects.all': 'Ver todos los proyectos →',
    'projects.card.more': 'Ver caso de estudio →',
    'projects.prev': 'Proyecto anterior',
    'projects.next': 'Proyecto siguiente',

    'stack.eyebrow': 'Stack',
    'stack.title': 'Herramientas con las que trabajo.',
    'stack.sql': 'PostgreSQL, MariaDB y DBeaver. JOINs, CTEs, funciones de ventana, vistas y procedimientos almacenados.',
    'stack.powerbi': 'Modelado en estrella y dashboards para seguimiento de indicadores.',
    'stack.python': 'EDA, tests estadísticos, NLP, modelos predictivos con SHAP y automatización de reportes.',
    'stack.excel': 'Análisis rápido, tablas dinámicas y reportes para el día a día.',
    'stack.automate': 'Automatización de flujos repetitivos para liberar tiempo de análisis.',
    'stack.sqlAlt': 'Base de datos SQL',
    'stack.note': '→ En preparación: certificación Microsoft PL-300 (Power BI Data Analyst)',

    'contact.eyebrow': 'Contacto',
    'contact.title': '¿Tienes datos que necesitan contar algo?',
    'contact.text': 'Busco mi primer rol como Analista de Datos, Analista BI o Business Analyst. Región de La Araucanía, Chile · abierto a remoto e híbrido.',
    'contact.email': 'Enviar correo',
    'contact.soon': 'Próximamente',

    'list.metaTitle': 'Proyectos · José Barra',
    'list.metaDescription': 'Casos de estudio de análisis de datos y BI: SQL, Power BI y Python aplicados a problemas reales.',
    'list.eyebrow': 'Proyectos',
    'list.title': 'Casos de estudio',
    'list.text': 'Cada proyecto parte de un problema real: qué se quería saber, con qué datos, cómo se analizó y qué se encontró.',

    'detail.back': '← Todos los proyectos',
    'detail.repo': 'Ver código en GitHub ↗',
    'detail.next': 'Siguiente proyecto',

    'footer.query': 'SELECT * FROM ideas WHERE útiles = TRUE;',
  },
  en: {
    'meta.title': 'José Barra · Data & BI Analyst',
    'meta.description': 'Data analysis and business intelligence portfolio of José Barra: SQL, Power BI and Python.',
    'skip': 'Skip to content',
    'nav.aria': 'Main',
    'nav.home': 'José Barra, go to home page',
    'nav.projects': 'Projects',
    'nav.stack': 'Stack',
    'nav.contact': 'Contact',
    'lang.aria': 'Change language',

    'hero.eyebrow': 'Data analyst · Business intelligence',
    'hero.title': 'I turn databases into decisions.',
    'hero.text': 'Industrial Engineer with a specialization in Computer Science (Universidad de La Frontera, Chile). I work with SQL, Power BI and Python to go from raw data to clean models, clear KPIs and insights people can actually use.',
    'hero.cta': 'View projects',
    'hero.contact': 'Contact',
    'hero.photoAlt': 'José Barra presenting a project to an audience',

    'projects.eyebrow': 'Projects',
    'projects.title': 'Real data, real problems.',
    'projects.all': 'See all projects →',
    'projects.card.more': 'View case study →',
    'projects.prev': 'Previous project',
    'projects.next': 'Next project',

    'stack.eyebrow': 'Stack',
    'stack.title': 'Tools I work with.',
    'stack.sql': 'PostgreSQL, MariaDB and DBeaver. JOINs, CTEs, window functions, views and stored procedures.',
    'stack.powerbi': 'Star-schema modeling and dashboards to track KPIs.',
    'stack.python': 'EDA, statistical testing, NLP, predictive models with SHAP and report automation.',
    'stack.excel': 'Quick analysis, pivot tables and day-to-day reporting.',
    'stack.automate': 'Automating repetitive workflows to free up time for analysis.',
    'stack.sqlAlt': 'SQL database',
    'stack.note': '→ In progress: Microsoft PL-300 certification (Power BI Data Analyst)',

    'contact.eyebrow': 'Contact',
    'contact.title': 'Got data that needs to tell a story?',
    'contact.text': "I'm looking for my first role as a Data Analyst, BI Analyst or Business Analyst. La Araucanía Region, Chile · open to remote and hybrid work.",
    'contact.email': 'Send email',
    'contact.soon': 'Coming soon',

    'list.metaTitle': 'Projects · José Barra',
    'list.metaDescription': 'Data analysis and BI case studies: SQL, Power BI and Python applied to real problems.',
    'list.eyebrow': 'Projects',
    'list.title': 'Case studies',
    'list.text': 'Every project starts from a real problem: what we wanted to know, with which data, how it was analyzed and what was found.',

    'detail.back': '← All projects',
    'detail.repo': 'View code on GitHub ↗',
    'detail.next': 'Next project',

    'footer.query': 'SELECT * FROM ideas WHERE useful = TRUE;',
  },
};

/** Devuelve una función t('clave') con los textos del idioma pedido. */
export function useTextos(lang) {
  return (clave) => textos[lang]?.[clave] ?? textos[idiomaPorDefecto][clave] ?? clave;
}

/** Detecta el idioma a partir de la URL: '/en/...' → 'en'; el resto → 'es'. */
export function idiomaDeUrl(url) {
  return url.pathname === '/en' || url.pathname.startsWith('/en/') ? 'en' : 'es';
}

/** Antepone el prefijo del idioma a una ruta: ('/proyectos/', 'en') → '/en/proyectos/'. */
export function rutaEn(ruta, lang) {
  return lang === 'en' ? `/en${ruta}` : ruta;
}

/** Ruta equivalente de la página actual en el otro idioma (para el botón ES/EN). */
export function rutaEquivalente(pathname, destino) {
  const sinPrefijo = pathname.replace(/^\/en(?=\/|$)/, '') || '/';
  return destino === 'en' ? `/en${sinPrefijo}` : sinPrefijo;
}
