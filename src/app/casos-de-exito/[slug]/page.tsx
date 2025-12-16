import { notFound } from 'next/navigation';
import Link from 'next/link';
import { caseStudies } from '@/content/caseStudies';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return caseStudies.map((caseStudy) => ({
    slug: caseStudy.slug,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const caseStudy = caseStudies.find((c) => c.slug === slug);

  if (!caseStudy) {
    return {
      title: 'Caso de éxito no encontrado',
    };
  }

  return {
    title: `${caseStudy.title} | Web SOS Code`,
    description: caseStudy.summary,
  };
}

export default async function CasoDeExitoPage({ params }: PageProps) {
  const { slug } = await params;
  const caseStudy = caseStudies.find((c) => c.slug === slug);

  if (!caseStudy) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-gradient-to-br from-blue-50 via-white to-gray-50 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/casos-de-exito"
            className="text-sm text-blue-600 hover:text-blue-700 mb-4 inline-block"
          >
            ← Volver a casos de éxito
          </Link>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
              {caseStudy.platform}
            </span>
            <span className="text-sm text-gray-500">{caseStudy.sector}</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            {caseStudy.title}
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-600 max-w-3xl">
            {caseStudy.summary}
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="mx-auto max-w-3xl">
          <div className="prose prose-lg max-w-none">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">El Problema</h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              {caseStudy.problem}
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mb-4">La Solución</h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              {caseStudy.solution}
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Resultados</h2>
            <ul className="space-y-3 mb-8">
              {caseStudy.results.map((result, index) => (
                <li key={index} className="flex items-start">
                  <svg
                    className="h-6 w-6 text-blue-600 mr-3 flex-shrink-0 mt-0.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span className="text-gray-700">{result}</span>
                </li>
              ))}
            </ul>

            {caseStudy.stack && caseStudy.stack.length > 0 && (
              <>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Stack Tecnológico</h2>
                <div className="flex flex-wrap gap-2 mb-8">
                  {caseStudy.stack.map((tech) => (
                    <span
                      key={tech}
                      className="text-sm font-medium text-gray-700 bg-gray-100 px-3 py-1 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </>
            )}
          </div>

          <div className="mt-12 flex flex-col sm:flex-row gap-4">
            <Link
              href="/contacto"
              className="inline-flex items-center justify-center rounded-md bg-blue-600 px-6 py-3 text-base font-semibold text-white hover:bg-blue-700 transition-colors"
            >
              Agendar llamada
            </Link>
            <Link
              href="/casos-de-exito"
              className="inline-flex items-center justify-center rounded-md bg-white px-6 py-3 text-base font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 transition-colors"
            >
              Ver más casos
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

