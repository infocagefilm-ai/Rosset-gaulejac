import Link from 'next/link'

export const metadata = {
  title: 'Sur-Mesure',
  description: 'Créez votre bijou unique sur-mesure avec nos artisans joailliers. De la conception à la réalisation, nous vous accompagnons à chaque étape.',
}

export default function SurMesurePage() {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl md:text-6xl font-serif text-gray-900 mb-8 text-center">
          Sur-Mesure
        </h1>

        <div className="prose prose-lg max-w-none mb-12">
          <p className="text-xl text-gray-700 leading-relaxed mb-6">
            Chaque bijou est une histoire unique. Chez Rosset Gaulejac, nous créons des pièces sur-mesure 
            qui reflètent votre personnalité, vos désirs et vos émotions. De la première esquisse à la 
            réalisation finale, nous vous accompagnons à chaque étape de votre projet.
          </p>
        </div>

        <div className="space-y-12 mb-16">
          {/* Étape 1 */}
          <section>
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-gold-100 rounded-full flex items-center justify-center">
                <span className="text-gold-700 font-serif text-xl font-bold">1</span>
              </div>
              <div>
                <h2 className="text-2xl font-serif text-gray-900 mb-3">Choix des pierres</h2>
                <p className="text-gray-700 leading-relaxed">
                  Ensemble, nous sélectionnons les pierres précieuses ou fines qui correspondent à votre projet. 
                  Nous vous guidons dans le choix des diamants, saphirs, rubis, émeraudes ou autres pierres 
                  selon vos préférences et votre budget.
                </p>
              </div>
            </div>
          </section>

          {/* Étape 2 */}
          <section>
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-gold-100 rounded-full flex items-center justify-center">
                <span className="text-gold-700 font-serif text-xl font-bold">2</span>
              </div>
              <div>
                <h2 className="text-2xl font-serif text-gray-900 mb-3">Dessins et croquis</h2>
                <p className="text-gray-700 leading-relaxed">
                  Nos artisans créent des dessins et croquis détaillés de votre bijou. Vous pouvez voir 
                  votre création prendre forme avant même le début de la réalisation. Nous ajustons le 
                  design jusqu'à ce qu'il corresponde parfaitement à vos attentes.
                </p>
              </div>
            </div>
          </section>

          {/* Étape 3 */}
          <section>
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-gold-100 rounded-full flex items-center justify-center">
                <span className="text-gold-700 font-serif text-xl font-bold">3</span>
              </div>
              <div>
                <h2 className="text-2xl font-serif text-gray-900 mb-3">Maquette en cire</h2>
                <p className="text-gray-700 leading-relaxed">
                  Pour les projets les plus complexes, nous réalisons une maquette en cire qui vous permet 
                  de visualiser et de toucher votre bijou avant sa réalisation finale. Cette étape garantit 
                  que chaque détail correspond à vos attentes.
                </p>
              </div>
            </div>
          </section>

          {/* Étape 4 */}
          <section>
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-gold-100 rounded-full flex items-center justify-center">
                <span className="text-gold-700 font-serif text-xl font-bold">4</span>
              </div>
              <div>
                <h2 className="text-2xl font-serif text-gray-900 mb-3">Réalisation à l'atelier</h2>
                <p className="text-gray-700 leading-relaxed">
                  Dans notre atelier parisien, nos artisans joailliers mettent tout leur savoir-faire au 
                  service de votre création. Chaque geste est pensé, chaque détail est soigné pour créer 
                  une pièce unique et exceptionnelle.
                </p>
              </div>
            </div>
          </section>

          {/* Étape 5 */}
          <section>
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-gold-100 rounded-full flex items-center justify-center">
                <span className="text-gold-700 font-serif text-xl font-bold">5</span>
              </div>
              <div>
                <h2 className="text-2xl font-serif text-gray-900 mb-3">Suivi client</h2>
                <p className="text-gray-700 leading-relaxed">
                  Tout au long du processus, nous vous tenons informé de l'avancement de votre projet. 
                  Vous êtes invité à venir voir votre bijou prendre forme dans notre atelier. Une fois 
                  terminé, nous vous proposons également un service d'entretien et de réparation.
                </p>
              </div>
            </div>
          </section>
        </div>

        <div className="bg-gold-50 rounded-xl p-8 text-center">
          <h2 className="text-3xl font-serif text-gray-900 mb-4">
            Prêt à créer votre bijou unique ?
          </h2>
          <p className="text-lg text-gray-700 mb-6">
            Discutons de votre projet ensemble
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-3 bg-gold-600 text-white font-medium rounded-md hover:bg-gold-700 transition-colors"
          >
            Discuter d'un projet sur mesure
          </Link>
        </div>
      </div>
    </div>
  )
}

