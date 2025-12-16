import { notFound } from 'next/navigation';
import Link from 'next/link';
import { services } from '@/content/services';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    return {
      title: 'Servicio no encontrado',
    };
  }

  return {
    title: `${service.title} | Web SOS Code`,
    description: service.summary,
  };
}

export default async function ServicioPage({ params }: PageProps) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-gradient-to-br from-blue-50 via-white to-gray-50 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/servicios"
            className="text-sm text-blue-600 hover:text-blue-700 mb-4 inline-block"
          >
            ← Volver a servicios
          </Link>
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            {service.title}
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-600 max-w-3xl">
            {service.summary}
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="mx-auto max-w-3xl">
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 leading-relaxed mb-8">
              {service.description}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {service.tags.map((tag) => (
              <span
                key={tag}
                className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-12 flex flex-col sm:flex-row gap-4">
            <Link
              href="/contacto"
              className="inline-flex items-center justify-center rounded-md bg-blue-600 px-6 py-3 text-base font-semibold text-white hover:bg-blue-700 transition-colors"
            >
              Agendar llamada
            </Link>
            <Link
              href="/contacto"
              className="inline-flex items-center justify-center rounded-md bg-white px-6 py-3 text-base font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 transition-colors"
            >
              Solicitar diagnóstico
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

