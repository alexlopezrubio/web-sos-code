import Link from 'next/link';
import { caseStudies } from '@/content/caseStudies';

export default function CaseStudies() {
  const featuredCases = caseStudies.slice(0, 3);
  
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Casos de Éxito
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Proyectos reales que han transformado el ecommerce de nuestros clientes
          </p>
        </div>
        
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featuredCases.map((caseStudy) => (
            <Link
              key={caseStudy.slug}
              href={`/casos-de-exito/${caseStudy.slug}`}
              className="group rounded-lg border border-gray-200 bg-white overflow-hidden shadow-sm transition-all hover:shadow-md"
            >
              <div className="h-48 bg-gradient-to-br from-blue-100 to-gray-100 flex items-center justify-center">
                <span className="text-4xl text-gray-400">📊</span>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded">
                    {caseStudy.platform}
                  </span>
                  <span className="text-xs text-gray-500">{caseStudy.sector}</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors mb-2">
                  {caseStudy.title}
                </h3>
                <p className="text-sm text-gray-600 line-clamp-3">
                  {caseStudy.summary}
                </p>
                <div className="mt-4 flex items-center text-sm font-medium text-blue-600">
                  Ver caso completo →
                </div>
              </div>
            </Link>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <Link
            href="/casos-de-exito"
            className="inline-flex items-center justify-center rounded-md bg-gray-900 px-6 py-3 text-base font-semibold text-white hover:bg-gray-800 transition-colors"
          >
            Ver todos los casos
          </Link>
        </div>
      </div>
    </section>
  );
}

