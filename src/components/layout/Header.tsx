import Link from 'next/link';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-xl font-bold text-gray-900">Web SOS Code</span>
          </Link>
          
          <nav className="hidden md:flex items-center space-x-6">
            <Link href="/servicios" className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors">
              Servicios
            </Link>
            <Link href="/planes" className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors">
              Planes
            </Link>
            <Link href="/casos-de-exito" className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors">
              Casos
            </Link>
            <Link href="/recursos" className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors">
              Recursos
            </Link>
            <Link href="/contacto" className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors">
              Contacto
            </Link>
          </nav>

          <div className="flex items-center space-x-3">
            <Link
              href="/contacto"
              className="hidden sm:inline-flex items-center justify-center rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 transition-colors"
            >
              Soporte urgente
            </Link>
            <Link
              href="/contacto"
              className="inline-flex items-center justify-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
            >
              Agendar llamada
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

