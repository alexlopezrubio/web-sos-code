const steps = [
  {
    number: '01',
    title: 'Diagnóstico',
    description: 'Analizamos tu plataforma, identificamos problemas y oportunidades de mejora.',
  },
  {
    number: '02',
    title: 'Plan de acción',
    description: 'Definimos un plan claro con prioridades, tiempos y entregables.',
  },
  {
    number: '03',
    title: 'Ejecución',
    description: 'Implementamos las soluciones con metodología ágil y comunicación constante.',
  },
  {
    number: '04',
    title: 'Monitoreo',
    description: 'Aseguramos el funcionamiento óptimo y el seguimiento continuo.',
  },
];

export default function ProcessSteps() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Nuestro Proceso
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Metodología probada para resolver tus desafíos técnicos
          </p>
        </div>
        
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="flex flex-col items-center text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 text-2xl font-bold text-white">
                  {step.number}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-gray-600">
                  {step.description}
                </p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-gray-300 transform translate-x-1/2">
                  <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-0 h-0 border-l-8 border-l-gray-300 border-t-4 border-t-transparent border-b-4 border-b-transparent"></div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

