import Link from 'next/link';
import { services } from '@/content/services';

export const metadata = {
  title: 'Servicios | Web SOS Code',
  description: 'Servicios especializados en Magento Cloud, Adobe Commerce, soporte técnico y desarrollo de ecommerce.',
};

export default function ServiciosPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="bg-gradient-to-br from-blue-50 via-white to-gray-50 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
              Nuestros Servicios
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Soluciones especializadas para tu ecommerce Magento y Adobe Commerce
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Link
              key={service.slug}
              href={`/servicios/${service.slug}`}
              className="group rounded-lg border border-gray-200 bg-white p-8 shadow-sm transition-all hover:shadow-lg hover:border-blue-300"
            >
              <h2 className="text-xl font-semibold text-gray-900 group-hover:text-blue-600 transition-colors mb-3">
                {service.title}
              </h2>
              <p className="text-sm text-gray-600 mb-4">
                {service.summary}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="text-sm font-medium text-blue-600 group-hover:text-blue-700">
                Ver detalles →
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

