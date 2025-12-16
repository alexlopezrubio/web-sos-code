export const metadata = {
  title: 'Aviso de Privacidad | Web SOS Code',
  description: 'Aviso de privacidad y protección de datos personales.',
};

export default function AvisoDePrivacidadPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 mb-8">
            Aviso de Privacidad
          </h1>
          
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 leading-relaxed mb-6">
              <strong>Última actualización:</strong> {new Date().toLocaleDateString('es-ES')}
            </p>
            
            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">
              Responsable del tratamiento
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Web SOS Code es responsable del tratamiento de sus datos personales.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">
              Datos que recopilamos
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Recopilamos información que usted nos proporciona directamente, como nombre, email,
              empresa y mensajes a través de nuestros formularios de contacto.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">
              Finalidad del tratamiento
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Utilizamos sus datos personales para responder a sus consultas, proporcionar nuestros
              servicios y mejorar nuestra comunicación con usted.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">
              Sus derechos
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Usted tiene derecho a acceder, rectificar, suprimir, oponerse al tratamiento y
              solicitar la portabilidad de sus datos personales.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">
              Contacto
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Para ejercer sus derechos o realizar consultas sobre el tratamiento de sus datos,
              puede contactarnos en: contacto@websoscode.com
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

