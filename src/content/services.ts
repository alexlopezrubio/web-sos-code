export interface Service {
  slug: string;
  title: string;
  summary: string;
  description: string;
  icon?: string;
  tags: string[];
}

export const services: Service[] = [
  {
    slug: 'adobe-commerce-magento-cloud',
    title: 'Adobe Commerce / Magento Cloud',
    summary: 'Especialistas en Magento Cloud Enterprise. Migraciones, optimización y soporte técnico.',
    description: 'Servicios especializados para Adobe Commerce Cloud (Magento Cloud). Migraciones desde Magento Open Source, optimización de infraestructura, configuración de entornos, y soporte técnico especializado.',
    tags: ['Magento Cloud', 'Adobe Commerce', 'Enterprise'],
  },
  {
    slug: 'magento-open-source',
    title: 'Magento Open Source',
    summary: 'Desarrollo, personalización y optimización de tiendas Magento Open Source.',
    description: 'Desarrollo y personalización de tiendas Magento Open Source. Creación de módulos personalizados, integraciones, temas y optimización de performance.',
    tags: ['Magento', 'Open Source', 'Desarrollo'],
  },
  {
    slug: 'soporte-y-mantenimiento',
    title: 'Soporte y Mantenimiento',
    summary: 'Soporte técnico continuo, monitoreo y mantenimiento proactivo de tu ecommerce.',
    description: 'Planes de soporte y mantenimiento continuo. Monitoreo 24/7, resolución de incidencias, actualizaciones de seguridad y mantenimiento proactivo.',
    tags: ['Soporte', 'Mantenimiento', 'Monitoreo'],
  },
  {
    slug: 'actualizaciones-y-parches-seguridad',
    title: 'Actualizaciones y Parches de Seguridad',
    summary: 'Mantenemos tu plataforma actualizada y segura con los últimos parches y actualizaciones.',
    description: 'Gestión de actualizaciones y parches de seguridad para Magento. Planificación de upgrades, testing en staging, y despliegue seguro a producción.',
    tags: ['Seguridad', 'Actualizaciones', 'Parches'],
  },
  {
    slug: 'performance-y-optimizacion',
    title: 'Performance y Optimización (CWV)',
    summary: 'Mejoramos Core Web Vitals y la velocidad de tu tienda para aumentar conversiones.',
    description: 'Optimización de performance y Core Web Vitals. Análisis de métricas, optimización de imágenes, cache, CDN, y mejoras de código para mejorar LCP, FID y CLS.',
    tags: ['Performance', 'Core Web Vitals', 'Optimización'],
  },
  {
    slug: 'integraciones',
    title: 'Integraciones',
    summary: 'Integraciones con sistemas de pago, envíos, ERP, marketplaces y más.',
    description: 'Desarrollo de integraciones personalizadas. Pasarelas de pago (Stripe, PayPal, Mercado Pago), sistemas de envío (DHL, FedEx), ERPs, marketplaces (Amazon, eBay) y más.',
    tags: ['Integraciones', 'API', 'ERP'],
  },
];

