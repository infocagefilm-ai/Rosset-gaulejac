import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { fetchBijouBySlug, fetchBijouxRelated } from '@/lib/cms'
import { formatBijouType, formatMetal, formatStone, formatOccasion } from '@/lib/utils'
import BijouGallery from '@/components/bijou/BijouGallery'
import Bijou3DViewer from '@/components/bijou/Bijou3DViewer'
import BijouCard from '@/components/bijou/BijouCard'

interface PageProps {
  params: {
    slug: string
  }
}

export async function generateMetadata({ params }: PageProps) {
  const bijou = await fetchBijouBySlug(params.slug)
  
  if (!bijou) {
    return {
      title: 'Création non trouvée',
    }
  }

  return {
    title: bijou.name,
    description: bijou.description.substring(0, 160),
    openGraph: {
      images: bijou.mainImageUrl ? [bijou.mainImageUrl] : [],
    },
  }
}

export default async function BijouPage({ params }: PageProps) {
  const bijou = await fetchBijouBySlug(params.slug)

  if (!bijou) {
    notFound()
  }

  const relatedBijoux = await fetchBijouxRelated(bijou, 4)

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm text-gray-600">
          <Link href="/" className="hover:text-gold-600">Accueil</Link>
          <span className="mx-2">/</span>
          <Link href="/creations" className="hover:text-gold-600">Nos Créations</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">{bijou.name}</span>
        </nav>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Images */}
          <div>
            <BijouGallery bijou={bijou} />
          </div>

          {/* Details */}
          <div>
            <h1 className="text-4xl md:text-5xl font-serif text-gray-900 mb-4">
              {bijou.name}
            </h1>
            
            <div className="space-y-4 mb-8">
              <div>
                <span className="text-sm text-gray-500">Type</span>
                <p className="text-lg font-medium">{formatBijouType(bijou.type)}</p>
              </div>
              
              <div>
                <span className="text-sm text-gray-500">Artisan</span>
                <p className="text-lg font-medium">{bijou.artisan}</p>
              </div>
              
              <div>
                <span className="text-sm text-gray-500">Année de création</span>
                <p className="text-lg font-medium">{bijou.year}</p>
              </div>
            </div>

            {/* Metal & Stones */}
            <div className="bg-gray-50 rounded-lg p-6 mb-8">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-sm text-gray-500 block mb-1">Métal</span>
                  <p className="font-medium">{formatMetal(bijou.metal)}</p>
                </div>
                {bijou.stones && bijou.stones.length > 0 && bijou.stones[0] !== 'sans-pierre' && (
                  <div>
                    <span className="text-sm text-gray-500 block mb-1">Pierres</span>
                    <p className="font-medium">
                      {bijou.stones.map(formatStone).join(', ')}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="space-y-3">
              <Link
                href="/contact"
                className="block w-full text-center px-8 py-3 bg-gold-600 text-white font-medium rounded-md hover:bg-gold-700 transition-colors"
              >
                Prendre rendez-vous pour la voir
              </Link>
              <Link
                href="/contact"
                className="block w-full text-center px-8 py-3 border-2 border-gold-600 text-gold-600 font-medium rounded-md hover:bg-gold-50 transition-colors"
              >
                Contacter l'atelier
              </Link>
            </div>
          </div>
        </div>

        {/* Video Section */}
        {bijou.videoUrl && (
          <section className="mb-16">
            <h2 className="text-3xl font-serif text-gray-900 mb-6">Vidéo de la création</h2>
            <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden">
              <video
                src={bijou.videoUrl}
                controls
                className="w-full h-full object-contain"
              >
                Votre navigateur ne supporte pas la lecture de vidéos.
              </video>
            </div>
          </section>
        )}

        {/* 3D Viewer Section */}
        {bijou.model3DUrl && (
          <section className="mb-16">
            <h2 className="text-3xl font-serif text-gray-900 mb-6">Visualisation 3D</h2>
            <Bijou3DViewer modelUrl={bijou.model3DUrl} />
          </section>
        )}

        {/* Histoire Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-serif text-gray-900 mb-6">Histoire de la création</h2>
          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-gray-700 leading-relaxed whitespace-pre-line">
              {bijou.description}
            </p>
          </div>
        </section>

        {/* Details Table */}
        <section className="mb-16">
          <h2 className="text-3xl font-serif text-gray-900 mb-6">Détails</h2>
          <div className="bg-gray-50 rounded-lg p-6">
            <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <dt className="text-sm text-gray-500 mb-1">Type de bijou</dt>
                <dd className="font-medium">{formatBijouType(bijou.type)}</dd>
              </div>
              <div>
                <dt className="text-sm text-gray-500 mb-1">Métal</dt>
                <dd className="font-medium">{formatMetal(bijou.metal)}</dd>
              </div>
              {bijou.stones && bijou.stones.length > 0 && (
                <div>
                  <dt className="text-sm text-gray-500 mb-1">Pierres</dt>
                  <dd className="font-medium">
                    {bijou.stones.map(formatStone).join(', ')}
                  </dd>
                </div>
              )}
              {bijou.occasion && bijou.occasion.length > 0 && (
                <div>
                  <dt className="text-sm text-gray-500 mb-1">Occasion</dt>
                  <dd className="font-medium">
                    {bijou.occasion.map(formatOccasion).join(', ')}
                  </dd>
                </div>
              )}
              <div>
                <dt className="text-sm text-gray-500 mb-1">Artisan</dt>
                <dd className="font-medium">{bijou.artisan}</dd>
              </div>
              <div>
                <dt className="text-sm text-gray-500 mb-1">Année de création</dt>
                <dd className="font-medium">{bijou.year}</dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Related Bijoux */}
        {relatedBijoux.length > 0 && (
          <section>
            <h2 className="text-3xl font-serif text-gray-900 mb-8">
              Autres créations qui pourraient vous plaire
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedBijoux.map((related) => (
                <BijouCard key={related.id} bijou={related} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}

