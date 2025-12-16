export const metadata = {
  title: 'Términos y Condiciones | Web SOS Code',
  description: 'Términos y condiciones de uso de nuestros servicios.',
};

export default function TerminosPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 mb-8">
            Términos y Condiciones
          </h1>
          
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 leading-relaxed mb-6">
              <strong>Última actualización:</strong> {new Date().toLocaleDateString('es-ES')}
            </p>
            
            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">
              Aceptación de los términos
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Al acceder y utilizar este sitio web, usted acepta estar sujeto a estos términos y
              condiciones de uso.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">
              Servicios
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Web SOS Code ofrece servicios de desarrollo, soporte y consultoría en tecnologías
              de ecommerce, principalmente Magento y Adobe Commerce.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">
              Propiedad intelectual
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Todo el contenido de este sitio web, incluyendo textos, gráficos, logotipos y
              software, es propiedad de Web SOS Code y está protegido por las leyes de propiedad
              intelectual.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">
              Limitación de responsabilidad
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Web SOS Code no se hace responsable de los daños derivados del uso de la información
              proporcionada en este sitio web.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">
              Modificaciones
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Nos reservamos el derecho de modificar estos términos en cualquier momento. Las
              modificaciones entrarán en vigor al ser publicadas en este sitio.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">
              Contacto
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Para cualquier consulta sobre estos términos, puede contactarnos en:
              contacto@websoscode.com
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

