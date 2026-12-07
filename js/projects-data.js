/* Datos de casos de estudio */
window.PortfolioApp = window.PortfolioApp || {};

window.PortfolioApp.projectsData = {
  shift: {
    id: 'shift',
    category: 'PLATAFORMA SAAS · PROCESOS',
    title: 'Shift — Plataforma SaaS de Gestión de Turnos',
    shortTitle: 'Shift',
    image: 'images/shift.png',
    imageAlt: 'Captura de pantalla de Shift',
    liveUrl: 'https://shifturnos.com',
    liveLabel: 'Visitar sitio',
    stack: ['React', 'TypeScript', 'NestJS', 'PostgreSQL', 'Prisma', 'Mercado Pago', 'Resend'],
    summary:
      'Plataforma SaaS multi-tenant para profesionales independientes que centraliza reservas online, agenda, servicios y señas. Cada negocio opera con enlace público propio y panel privado, eliminando la coordinación manual por mensajes.',
    problemTitle: 'Necesidad identificada',
    problem:
      'Profesionales de rubros como barbería o estética suelen coordinar turnos manualmente por WhatsApp, lo que genera cruces de horarios, tiempos muertos respondiendo consultas de disponibilidad e inasistencias por falta de control sobre las señas.',
    objectiveTitle: 'Enfoque de solución',
    objective:
      'Diseñar una arquitectura multi-tenant que exponga disponibilidad en tiempo real por enlace único, ordene el ciclo de vida del turno mediante estados auditables y automatice recordatorios, confirmaciones y cobro de suscripciones SaaS.',
    solutionTitle: 'Solución implementada',
    solution:
      'Cada profesional gestiona servicios, horarios, bloqueos puntuales o recurrentes y su alias de seña en un panel con FullCalendar. El cliente reserva online por URL propia, envía el comprobante por WhatsApp y recibe emails, recordatorios 24 h y cancelación por token, integrado con suscripciones en Mercado Pago.',
    architectureSteps: [
      { title: 'SPA React + Vite', subtitle: 'Panel y reserva pública', variant: 'primary' },
      { title: 'API REST NestJS', subtitle: 'Motor de turnos y crons', variant: 'default' },
      { title: 'PostgreSQL + Prisma', subtitle: 'Datos multi-tenant y log', variant: 'default' },
      { title: 'Pagos y Emails', subtitle: 'Mercado Pago y Resend', variant: 'highlight' }
    ],
    decisions: [
      {
        title: 'Disponibilidad y zona horaria',
        description:
          'El motor calcula slots cruzando horarios laborales, duración, turnos activos y bloqueos puntuales o recurrentes, normalizando la hora de Argentina (UTC-3) para evitar desfases con servidores UTC.'
      },
      {
        title: 'Trazabilidad y automatización',
        description:
          'Cada cambio de estado del turno se registra en HistorialEstadoTurno y tareas cron completan turnos vencidos, envían recordatorios 24 h sin duplicarlos y respaldan cambios diarios en PostgreSQL.'
      },
      {
        title: 'Monetización y operación SaaS',
        description:
          'Las suscripciones integran Mercado Pago PreApproval con webhooks asíncronos para activar cuentas, más un panel admin que recalcula planes desde el valor mensual y sincroniza débitos activos.'
      }
    ]
  },
  'papes-confort': {
    id: 'papes-confort',
    category: 'E-COMMERCE · INTEGRACIÓN DE SISTEMAS',
    title: 'Papes Confort — Tienda Online e Integración ERP',
    shortTitle: 'Papes Confort',
    image: 'images/papes-confort.png',
    imageAlt: 'Captura de pantalla de Papes Confort',
    liveUrl: 'https://www.papesconfort.com.ar',
    liveLabel: 'Visitar sitio',
    stack: [
      'Next.js',
      'TypeScript',
      'Node.js / Express',
      'PostgreSQL / Prisma',
      'MySQL (GesCom)',
      'Mobbex API',
      'Cloudinary'
    ],
    summary:
      'Plataforma de comercio electrónico e integración de catálogo para Papes Confort. Conecta el sistema de gestión local GesCom con la tienda web, el checkout online y el panel administrativo para centralizar stock, precios y pedidos.',
    problemTitle: 'Necesidad identificada',
    problem:
      'El local operaba con su inventario, listas de precios, ofertas y fotos centralizados en un sistema de escritorio (GesCom). Publicar y mantener actualizado un catálogo amplio de forma manual generaba desfasajes de stock, doble carga y fricción operativa.',
    objectiveTitle: 'Enfoque de solución',
    objective:
      'Construir una tienda web autogestionable conectada automáticamente al sistema de gestión existente, sin alterar la operatoria diaria del local. El alcance incluyó sincronización incremental, checkout con reserva de stock, pagos y panel de administración.',
    solutionTitle: 'Solución implementada',
    solution:
      'Se desarrolló un monorepo con tienda pública, API REST, base PostgreSQL y un middleware local en Windows. Este sincroniza productos, precios, ofertas y fotos desde GesCom hacia la web; los clientes compran con tarjeta o transferencia bancaria, con control atómico de stock, vencimiento automático de reservas y panel administrativo completo.',
    architectureSteps: [
      { title: 'GesCom + Middleware', subtitle: 'MySQL, hash MD5 y fotos', variant: 'primary' },
      { title: 'API Express + Zod', subtitle: 'Auth, sync, órdenes y cron', variant: 'default' },
      { title: 'PostgreSQL / Prisma', subtitle: '19 modelos y stock atómico', variant: 'default' },
      { title: 'Tienda Next.js', subtitle: 'Catálogo, pagos y admin', variant: 'highlight' }
    ],
    decisions: [
      {
        title: 'Sincronización incremental desacoplada',
        description:
          'El middleware lee GesCom en modo solo lectura cada 5 minutos, calcula un hash MD5 por SKU y envía solo cambios en lotes de 100. Además vigila imágenes locales con Chokidar y sube novedades a Cloudinary.'
      },
      {
        title: 'Reserva atómica y control de stock',
        description:
          'Al confirmar una orden se descuenta stock dentro de una transacción Prisma con condición gte. Un cron job cada 5 minutos libera reservas vencidas (15 min para tarjeta y 72 hs hábiles para transferencia).'
      },
      {
        title: 'Integración de pagos y operación flexible',
        description:
          'Se integró Mobbex con webhooks asíncronos idempotentes, retención del carrito ante pagos declinados y ABM de cuentas bancarias con selección de cuenta activa y regla exclusiva de transferencia para Outlet.'
      }
    ]
  },
  pandemonium: {
    id: 'pandemonium',
    category: 'RADIO ONLINE · AUTOMATIZACIÓN',
    title: 'Pandemonium Radio — Emisora web y portal de noticias',
    shortTitle: 'Pandemonium Radio',
    image: 'images/pandemonium-radio.jpg',
    imageAlt: 'Captura de pantalla de Pandemonium Radio',
    liveUrl: 'https://pandemoniumradio.netlify.app/',
    liveLabel: 'Escuchar en vivo',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap 5', 'Node.js', 'GitHub Actions', 'PWA'],
    summary:
      'Aplicación web progresiva (PWA) para una radio online independiente que combina transmisión de audio en vivo con un portal de noticias automatizado, desplegada sin backend permanente.',
    problemTitle: 'Necesidad identificada',
    problem:
      'Centralizar el streaming de una emisora independiente y noticias actualizadas de Argentina sin sostener un servidor backend activo, evitando cortes abruptos de audio, contenido duplicado o noticias locales de otros países.',
    objectiveTitle: 'Enfoque de solución',
    objective:
      'Diseñar una arquitectura estática de bajo mantenimiento que separe la reproducción de audio en vivo del procesamiento programado de noticias, priorizando estabilidad de red, instalación como PWA y actualización automática.',
    solutionTitle: 'Solución implementada',
    solution:
      'Se desarrolló un reproductor conectado a Zeno.fm con máquina de estados, reconexión exponencial, volumen persistente y MediaSession API. En paralelo, GitHub Actions ejecuta un script Node.js con Axios y Cheerio dos veces al día que filtra feeds RSS de Infobae y actualiza news.json para el portal con filtros por categoría.',
    architectureSteps: [
      { title: 'Cliente PWA', subtitle: 'UI Bootstrap y caché SW', variant: 'primary' },
      { title: 'Motor de audio', subtitle: 'Zeno.fm y MediaSession', variant: 'default' },
      { title: 'Pipeline RSS', subtitle: 'Actions, Axios y Cheerio', variant: 'default' },
      { title: 'Entrega estática', subtitle: 'news.json y Netlify', variant: 'highlight' }
    ],
    decisions: [
      {
        title: 'Resiliencia del streaming y UX',
        description:
          'El controlador de audio usa máquina de estados, precarga al presionar y reconexión con espera exponencial (hasta 8 intentos), liberando el socket al detenerse para evitar consumo innecesario.'
      },
      {
        title: 'Ingesta estática sin backend activo',
        description:
          'Se reemplazó un servidor permanente por un cron en GitHub Actions que genera news.json dos veces al día; el frontend consulta primero la versión actualizada y mantiene fallback local y por RSS.'
      },
      {
        title: 'Filtro compartido y caché selectiva',
        description:
          'El módulo UMD de filtrado y deduplicación se reutiliza en Node.js y el navegador. Además, el Service Worker excluye el stream y news.json del caché para garantizar audio y noticias frescas.'
      }
    ]
  },
  'estudio-juridico-ponce': {
    id: 'estudio-juridico-ponce',
    category: 'LANDING JAMSTACK · DERIVACIÓN DIGITAL',
    title: 'Estudio Jurídico Ponce — Landing de Derivación por WhatsApp',
    shortTitle: 'Estudio Jurídico Ponce',
    image: 'images/estudio-ponce.jpg',
    imageAlt: 'Captura de pantalla de Estudio Jurídico Ponce',
    liveUrl: 'https://estudiouriel.vercel.app/',
    liveLabel: 'Visitar sitio',
    stack: [
      'HTML5',
      'Tailwind CSS',
      'JavaScript ES6+',
      'SVG / Canvas',
      'Google Maps Embed',
      'JSON-LD / Open Graph',
      'Cloudflare Pages / Vercel'
    ],
    summary:
      'Landing page estática orientada a conversión directa por WhatsApp para el Estudio Jurídico Ponce & Asoc. en Entre Ríos. Organiza la consulta inicial según el tipo de caso laboral o general y centraliza ubicación, mapa y código QR.',
    problemTitle: 'Necesidad identificada',
    problem:
      'Quienes atraviesan un accidente de trabajo, una enfermedad laboral o un despido suelen consultar desde el celular y abandonar formularios largos. Se necesitaba un punto de entrada claro, rápido y directo que derive cada caso al profesional correcto.',
    objectiveTitle: 'Enfoque de solución',
    objective:
      'Diseñar e implementar una web 100% estática sin backend ni CMS, priorizando lectura móvil, carga liviana y mantenimiento simple. El alcance cubrió triaje inicial por tarjetas, derivación por área a WhatsApp, mapa interactivo y QR descargable.',
    solutionTitle: 'Solución implementada',
    solution:
      'La página guía al visitante hacia cuatro tarjetas de triaje que abren WhatsApp con mensajes prearmados según el caso. En consultas generales, un selector accesible deriva temas laborales al Dr. Uriel Ponce y otras áreas a la Dra. Agustina. Se completa con mapa embebido de Google Maps, QR descargable y datos estructurados SEO.',
    architectureSteps: [
      { title: 'Interfaz Mobile', subtitle: 'HTML5 + Tailwind CDN', variant: 'primary' },
      { title: 'Configuración JS', subtitle: 'Objeto CONFIG y filtros', variant: 'default' },
      { title: 'Motor QR y Ruteo', subtitle: 'SVG ISO 18004 y wa.me', variant: 'default' },
      { title: 'Edge CDN Seguro', subtitle: 'CSP, HSTS y Maps Embed', variant: 'highlight' }
    ],
    decisions: [
      {
        title: 'Configuración desacoplada sin backend',
        description:
          'Teléfonos, dirección, horarios y mensajes prearmados se centralizan en un único objeto CONFIG en JavaScript. Así se actualizan contactos o textos sin tocar el HTML ni depender de un backend o CMS.'
      },
      {
        title: 'Código QR generado 100% en cliente',
        description:
          'Un codificador QR ISO/IEC 18004 en JavaScript Vanilla renderiza el SVG con createElementNS y exporta la tarjeta PNG vía Canvas. Evita APIs de terceros y regenera el código automáticamente si cambia CONFIG.'
      },
      {
        title: 'Rendimiento, accesibilidad y seguridad',
        description:
          'Se optimizaron imágenes a WebP con respaldo JPEG, íconos SVG inline y mapa con carga diferida. Se sumaron roles ARIA, bloqueo de doble clic y cabeceras CSP/HSTS listas para Cloudflare Pages y Vercel.'
      }
    ]
  }
};
