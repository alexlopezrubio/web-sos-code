export const metadata = {
  title: 'Contacto | Web SOS Code',
  description: 'Contacta con nosotros para agendar una llamada o solicitar soporte urgente.',
};

export default function ContactoPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="bg-gradient-to-br from-blue-50 via-white to-gray-50 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
              Contacto
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              ¿Tienes un proyecto en mente? Agenda una llamada o solicita soporte urgente.
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="mx-auto max-w-2xl">
          <form className="space-y-6">
            <div>
              <label htmlFor="nombre" className="block text-sm font-medium text-gray-700 mb-2">
                Nombre *
              </label>
              <input
                type="text"
                id="nombre"
                name="nombre"
                required
                className="w-full rounded-md border border-gray-300 px-4 py-2 text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:ring-blue-500"
                placeholder="Tu nombre"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                className="w-full rounded-md border border-gray-300 px-4 py-2 text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:ring-blue-500"
                placeholder="tu@email.com"
              />
            </div>

            <div>
              <label htmlFor="empresa" className="block text-sm font-medium text-gray-700 mb-2">
                Empresa
              </label>
              <input
                type="text"
                id="empresa"
                name="empresa"
                className="w-full rounded-md border border-gray-300 px-4 py-2 text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:ring-blue-500"
                placeholder="Nombre de tu empresa"
              />
            </div>

            <div>
              <label htmlFor="plataforma" className="block text-sm font-medium text-gray-700 mb-2">
                Plataforma
              </label>
              <select
                id="plataforma"
                name="plataforma"
                className="w-full rounded-md border border-gray-300 px-4 py-2 text-gray-900 focus:border-blue-500 focus:ring-blue-500"
              >
                <option value="">Selecciona una plataforma</option>
                <option value="magento-cloud">Adobe Commerce / Magento Cloud</option>
                <option value="magento-open-source">Magento Open Source</option>
                <option value="woocommerce">WooCommerce</option>
                <option value="shopify">Shopify</option>
                <option value="otra">Otra</option>
              </select>
            </div>

            <div>
              <label htmlFor="mensaje" className="block text-sm font-medium text-gray-700 mb-2">
                Mensaje *
              </label>
              <textarea
                id="mensaje"
                name="mensaje"
                rows={6}
                required
                className="w-full rounded-md border border-gray-300 px-4 py-2 text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:ring-blue-500"
                placeholder="Cuéntanos sobre tu proyecto o necesidad..."
              />
            </div>

            <div>
              <button
                type="submit"
                className="w-full rounded-md bg-blue-600 px-6 py-3 text-base font-semibold text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
              >
                Enviar mensaje
              </button>
            </div>
          </form>

          <div className="mt-12 border-t border-gray-200 pt-12">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Otras formas de contacto</h2>
            <div className="space-y-3 text-sm text-gray-600">
              <p>
                <strong>Email:</strong> contacto@websoscode.com
              </p>
              <p>
                <strong>Soporte urgente:</strong> Disponible 24/7 para clientes con plan activo
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

