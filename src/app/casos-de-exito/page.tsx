import Link from 'next/link';
import { caseStudies } from '@/content/caseStudies';

export const metadata = {
  title: 'Casos de Éxito | Web SOS Code',
  description: 'Proyectos reales que han transformado el ecommerce de nuestros clientes.',
};

export default function CasosDeExitoPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="bg-gradient-to-br from-blue-50 via-white to-gray-50 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
              Casos de Éxito
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Proyectos reales que han transformado el ecommerce de nuestros clientes
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {caseStudies.map((caseStudy) => (
            <Link
              key={caseStudy.slug}
              href={`/casos-de-exito/${caseStudy.slug}`}
              className="group rounded-lg border border-gray-200 bg-white overflow-hidden shadow-sm transition-all hover:shadow-lg"
            >
              <div className="h-48 bg-gradient-to-br from-blue-100 to-gray-100 flex items-center justify-center">
                <span className="text-4xl text-gray-400">📊</span>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded">
                    {caseStudy.platform}
                  </span>
                  <span className="text-xs text-gray-500">{caseStudy.sector}</span>
                </div>
                <h2 className="text-xl font-semibold text-gray-900 group-hover:text-blue-600 transition-colors mb-2">
                  {caseStudy.title}
                </h2>
                <p className="text-sm text-gray-600 line-clamp-3 mb-4">
                  {caseStudy.summary}
                </p>
                <div className="text-sm font-medium text-blue-600 group-hover:text-blue-700">
                  Ver caso completo →
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

