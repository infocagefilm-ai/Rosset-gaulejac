import Link from 'next/link'
import { fetchHighlightBijoux } from '@/lib/cms'
import BijouCard from '@/components/bijou/BijouCard'

export default async function Home() {
  const highlightBijoux = await fetchHighlightBijoux(6)

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center bg-gradient-to-b from-gray-50 to-white px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-serif text-gray-900 mb-6">
            Rosset Gaulejac
          </h1>
          <p className="text-2xl md:text-3xl font-serif text-gold-600 mb-4">
            Joaillier créateur
          </p>
          <p className="text-lg md:text-xl text-gray-600 mb-8">
            23 Rue Jacob, Paris 6e
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/creations"
              className="px-8 py-3 bg-gold-600 text-white font-medium rounded-md hover:bg-gold-700 transition-colors"
            >
              Découvrir nos créations
            </Link>
            <Link
              href="/contact"
              className="px-8 py-3 border-2 border-gold-600 text-gold-600 font-medium rounded-md hover:bg-gold-50 transition-colors"
            >
              Prendre rendez-vous
            </Link>
          </div>
        </div>
      </section>

      {/* Nos créations Section */}
      {highlightBijoux.length > 0 && (
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-4">
                Nos Créations
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Découvrez quelques-unes de nos pièces exceptionnelles
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {highlightBijoux.map((bijou) => (
                <BijouCard key={bijou.id} bijou={bijou} />
              ))}
            </div>
            <div className="text-center mt-12">
              <Link
                href="/creations"
                className="text-gold-600 hover:text-gold-700 font-medium text-lg"
              >
                Voir toutes nos créations →
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Sur-mesure Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-6">
            Sur-Mesure
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Chaque bijou est une histoire unique. Nous créons des pièces sur-mesure qui reflètent votre personnalité et vos désirs. De la conception à la réalisation, nous vous accompagnons à chaque étape.
          </p>
          <Link
            href="/sur-mesure"
            className="inline-block px-8 py-3 bg-gold-600 text-white font-medium rounded-md hover:bg-gold-700 transition-colors"
          >
            En savoir plus
          </Link>
        </div>
      </section>

      {/* L'atelier Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-6">
            L'Atelier
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Situé au cœur de Saint-Germain-des-Prés, notre atelier perpétue la tradition de l'excellence joaillière française. Venez découvrir l'art et la passion qui animent chaque création.
          </p>
          <Link
            href="/atelier"
            className="inline-block px-8 py-3 border-2 border-gold-600 text-gold-600 font-medium rounded-md hover:bg-gold-50 transition-colors"
          >
            Découvrir l'atelier
          </Link>
        </div>
      </section>
    </div>
  )
}

