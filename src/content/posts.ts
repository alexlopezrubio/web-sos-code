export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  category: string;
  tags: string[];
  publishedAt: string;
}

export const posts: Post[] = [
  {
    slug: 'checklist-upgrade-magento-2',
    title: 'Checklist para Upgrade de Magento 2',
    excerpt: 'Guía completa con todos los pasos necesarios para realizar un upgrade seguro de Magento 2.',
    content: 'Contenido completo del post sobre upgrades de Magento 2...',
    author: 'Web SOS Code',
    category: 'Guías',
    tags: ['Magento', 'Upgrade', 'Guía'],
    publishedAt: '2024-01-15',
  },
  {
    slug: 'errores-comunes-magento-cloud',
    title: 'Errores Comunes en Magento Cloud y Cómo Solucionarlos',
    excerpt: 'Los errores más frecuentes que encontramos en proyectos Magento Cloud y sus soluciones.',
    content: 'Contenido completo del post sobre errores comunes...',
    author: 'Web SOS Code',
    category: 'Troubleshooting',
    tags: ['Magento Cloud', 'Errores', 'Solución'],
    publishedAt: '2024-01-20',
  },
  {
    slug: 'optimizacion-core-web-vitals',
    title: 'Optimización de Core Web Vitals en Magento',
    excerpt: 'Estrategias prácticas para mejorar LCP, FID y CLS en tu tienda Magento.',
    content: 'Contenido completo del post sobre Core Web Vitals...',
    author: 'Web SOS Code',
    category: 'Performance',
    tags: ['Performance', 'Core Web Vitals', 'Optimización'],
    publishedAt: '2024-02-01',
  },
];

