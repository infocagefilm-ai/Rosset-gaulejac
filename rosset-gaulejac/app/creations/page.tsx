import { fetchBijoux, fetchArtisans } from '@/lib/cms'
import CreationsClient from '@/components/creations/CreationsClient'

export const metadata = {
  title: 'Nos Créations',
  description: 'Découvrez notre collection de bijoux uniques : bagues, alliances, solitaires et créations sur-mesure réalisées dans notre atelier parisien.',
}

export default async function CreationsPage() {
  const allBijoux = await fetchBijoux()
  const artisans = await fetchArtisans()

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-serif text-gray-900 mb-4">
            Nos Créations
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Découvrez l'histoire et l'artisanat derrière chacune de nos créations uniques
          </p>
        </div>

        <CreationsClient bijoux={allBijoux} artisans={artisans} />
      </div>
    </div>
  )
}

