import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-white text-lg font-bold mb-4">Web SOS Code</h3>
            <p className="text-sm text-gray-400 mb-4">
              Especialistas en Magento Cloud, Adobe Commerce y desarrollo de ecommerce.
              Soporte técnico, optimización y desarrollo a la medida.
            </p>
          </div>
          
          <div>
            <h4 className="text-white text-sm font-semibold mb-4">Enlaces</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/servicios" className="hover:text-white transition-colors">
                  Servicios
                </Link>
              </li>
              <li>
                <Link href="/planes" className="hover:text-white transition-colors">
                  Planes
                </Link>
              </li>
              <li>
                <Link href="/casos-de-exito" className="hover:text-white transition-colors">
                  Casos de éxito
                </Link>
              </li>
              <li>
                <Link href="/recursos" className="hover:text-white transition-colors">
                  Recursos
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white text-sm font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/legal/aviso-de-privacidad" className="hover:text-white transition-colors">
                  Aviso de privacidad
                </Link>
              </li>
              <li>
                <Link href="/legal/terminos" className="hover:text-white transition-colors">
                  Términos y condiciones
                </Link>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-gray-800 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Web SOS Code. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}

