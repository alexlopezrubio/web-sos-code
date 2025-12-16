export interface CaseStudy {
  slug: string;
  title: string;
  summary: string;
  description: string;
  platform: string;
  sector: string;
  problem: string;
  solution: string;
  results: string[];
  stack?: string[];
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'migracion-magento-cloud',
    title: 'Migración a Magento Cloud',
    summary: 'Migración exitosa de Magento Open Source a Adobe Commerce Cloud con cero downtime.',
    description: 'Migración completa de una tienda Magento Open Source a Adobe Commerce Cloud. Incluyó migración de datos, configuración de entornos, optimización de infraestructura y despliegue sin interrupciones.',
    platform: 'Magento Cloud',
    sector: 'Retail',
    problem: 'La tienda necesitaba escalabilidad y mejor infraestructura para manejar picos de tráfico durante campañas.',
    solution: 'Migración a Magento Cloud con configuración optimizada de entornos, CDN y monitoreo avanzado.',
    results: [
      'Tiempo de carga reducido en 40%',
      'Capacidad para manejar 3x más tráfico',
      'Uptime del 99.9%',
    ],
    stack: ['Magento Cloud', 'Fastly CDN', 'New Relic'],
  },
  {
    slug: 'optimizacion-performance',
    title: 'Optimización de Core Web Vitals',
    summary: 'Mejora significativa de métricas de performance y Core Web Vitals.',
    description: 'Proyecto de optimización completa de performance para mejorar Core Web Vitals y aumentar conversiones. Incluyó optimización de imágenes, implementación de lazy loading, mejoras de cache y optimización de código.',
    platform: 'Magento Open Source',
    sector: 'Ecommerce',
    problem: 'Métricas de Core Web Vitals por debajo de los estándares, afectando SEO y conversiones.',
    solution: 'Auditoría completa y optimización de todos los aspectos que afectaban las métricas: LCP, FID y CLS.',
    results: [
      'LCP mejorado de 4.2s a 1.8s',
      'CLS reducido de 0.25 a 0.05',
      'Aumento de conversiones del 15%',
    ],
    stack: ['Magento 2', 'Varnish', 'Cloudflare'],
  },
  {
    slug: 'integracion-erp-pagos',
    title: 'Integración ERP y Pasarelas de Pago',
    summary: 'Integración completa de ERP y múltiples pasarelas de pago para automatizar procesos.',
    description: 'Desarrollo de integraciones personalizadas entre Magento y un ERP empresarial, además de integración con múltiples pasarelas de pago (Stripe, PayPal, Mercado Pago) para un mercado internacional.',
    platform: 'Magento Cloud',
    sector: 'Manufactura',
    problem: 'Necesidad de sincronizar inventario, pedidos y pagos entre múltiples sistemas.',
    solution: 'Desarrollo de módulos personalizados y APIs REST para sincronización en tiempo real.',
    results: [
      'Sincronización automática de inventario',
      'Reducción de errores manuales del 90%',
      'Procesamiento de pagos multi-moneda',
    ],
    stack: ['Magento Cloud', 'REST API', 'Stripe', 'PayPal'],
  },
];

