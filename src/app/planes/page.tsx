import Link from 'next/link';

export const metadata = {
  title: 'Planes y Retainers | Web SOS Code',
  description: 'Planes de soporte mensual, bolsas de horas y auditorías adaptados a las necesidades de tu negocio.',
};

const plans = [
  {
    name: 'Soporte Mensual',
    description: 'Mantenimiento continuo y soporte proactivo para tu ecommerce',
    price: 'Desde €500/mes',
    features: [
      'Monitoreo 24/7 de tu plataforma',
      'Actualizaciones de seguridad regulares',
      'Soporte prioritario por email y chat',
      'Resolución de incidencias',
      'Reportes mensuales de estado',
      'Backups automáticos',
    ],
    cta: 'Contratar plan',
    popular: false,
  },
  {
    name: 'Bolsa de Horas',
    description: 'Flexibilidad para proyectos puntuales y necesidades específicas',
    price: 'Desde €80/hora',
    features: [
      'Horas pre-pagadas con descuento',
      'Sin compromiso mensual',
      'Válido por 6 meses',
      'Uso flexible para cualquier servicio',
      'Ideal para proyectos puntuales',
      'Facturación transparente',
    ],
    cta: 'Comprar horas',
    popular: true,
  },
  {
    name: 'Auditoría/Diagnóstico',
    description: 'Análisis completo de tu plataforma con recomendaciones priorizadas',
    price: 'Desde €1,200',
    features: [
      'Auditoría técnica completa',
      'Análisis de performance',
      'Revisión de seguridad',
      'Reporte detallado con métricas',
      'Recomendaciones priorizadas',
      'Roadmap de mejoras',
    ],
    cta: 'Solicitar auditoría',
    popular: false,
  },
];

export default function PlanesPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="bg-gradient-to-br from-blue-50 via-white to-gray-50 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
              Planes y Retainers
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Soluciones adaptadas a las necesidades de tu negocio
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-lg border-2 p-8 shadow-sm ${
                plan.popular
                  ? 'border-blue-600 bg-blue-50'
                  : 'border-gray-200 bg-white'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    Más Popular
                  </span>
                </div>
              )}
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                {plan.name}
              </h2>
              <p className="text-sm text-gray-600 mb-6">
                {plan.description}
              </p>
              <div className="mb-6">
                <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
              </div>
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <svg
                      className="h-5 w-5 text-blue-600 mr-3 flex-shrink-0 mt-0.5"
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
                    <span className="text-sm text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/contacto"
                className={`block w-full text-center rounded-md px-4 py-3 text-base font-semibold transition-colors ${
                  plan.popular
                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                    : 'bg-gray-900 text-white hover:bg-gray-800'
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-600 mb-4">
            ¿Necesitas un plan personalizado?
          </p>
          <Link
            href="/contacto"
            className="inline-flex items-center justify-center rounded-md bg-blue-600 px-6 py-3 text-base font-semibold text-white hover:bg-blue-700 transition-colors"
          >
            Contactar para plan personalizado
          </Link>
        </div>
      </div>
    </div>
  );
}

