import Link from 'next/link';

const plans = [
  {
    name: 'Soporte Mensual',
    description: 'Mantenimiento continuo y soporte proactivo',
    price: 'Desde €500/mes',
    features: ['Monitoreo 24/7', 'Actualizaciones de seguridad', 'Soporte prioritario'],
  },
  {
    name: 'Bolsa de Horas',
    description: 'Flexibilidad para proyectos puntuales',
    price: 'Desde €80/hora',
    features: ['Horas pre-pagadas', 'Sin compromiso mensual', 'Válido 6 meses'],
  },
  {
    name: 'Auditoría/Diagnóstico',
    description: 'Análisis completo de tu plataforma',
    price: 'Desde €1,200',
    features: ['Reporte detallado', 'Recomendaciones priorizadas', 'Roadmap de mejoras'],
  },
];

export default function PricingPreview() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Planes y Retainers
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Soluciones adaptadas a las necesidades de tu negocio
          </p>
        </div>
        
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {plans.map((plan, index) => (
            <div
              key={index}
              className="rounded-lg border border-gray-200 bg-white p-8 shadow-sm"
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {plan.name}
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                {plan.description}
              </p>
              <div className="mb-6">
                <span className="text-3xl font-bold text-gray-900">{plan.price}</span>
              </div>
              <ul className="space-y-3 mb-6">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <svg
                      className="h-5 w-5 text-blue-600 mr-2 flex-shrink-0 mt-0.5"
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
                    <span className="text-sm text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/planes"
                className="block w-full text-center rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition-colors"
              >
                Saber más
              </Link>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <Link
            href="/planes"
            className="inline-flex items-center justify-center rounded-md bg-gray-900 px-6 py-3 text-base font-semibold text-white hover:bg-gray-800 transition-colors"
          >
            Ver planes completos
          </Link>
        </div>
      </div>
    </section>
  );
}

