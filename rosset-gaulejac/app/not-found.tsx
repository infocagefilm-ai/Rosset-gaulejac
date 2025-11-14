import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="pt-32 pb-24 min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-6xl font-serif text-gray-900 mb-4">404</h1>
        <h2 className="text-3xl font-serif text-gray-700 mb-6">Page non trouvée</h2>
        <p className="text-gray-600 mb-8">
          La page que vous recherchez n'existe pas ou a été déplacée.
        </p>
        <Link
          href="/"
          className="inline-block px-8 py-3 bg-gold-600 text-white font-medium rounded-md hover:bg-gold-700 transition-colors"
        >
          Retour à l'accueil
        </Link>
      </div>
    </div>
  )
}

