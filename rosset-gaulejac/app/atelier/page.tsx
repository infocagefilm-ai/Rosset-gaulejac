export const metadata = {
  title: "L'Atelier",
  description: 'Découvrez l\'histoire de Rosset Gaulejac, notre atelier de joaillerie situé au cœur de Saint-Germain-des-Prés à Paris.',
}

export default function AtelierPage() {
  const artisans = [
    {
      name: 'Marie Rosset',
      role: 'Maître joaillier',
      description: 'Spécialisée dans la création de bagues de fiançailles et pièces sur-mesure.',
    },
    {
      name: 'Jean Gaulejac',
      role: 'Artisan joaillier',
      description: 'Expert en sertissage et restauration de bijoux anciens.',
    },
    {
      name: 'Sophie Martin',
      role: 'Designer joaillier',
      description: 'Créatrice de collections contemporaines et pièces uniques.',
    },
  ]

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl md:text-6xl font-serif text-gray-900 mb-8 text-center">
          L'Atelier
        </h1>

        {/* Histoire */}
        <section className="mb-16">
          <h2 className="text-3xl font-serif text-gray-900 mb-6">Notre Histoire</h2>
          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              Rosset Gaulejac est né de la passion de deux familles de joailliers pour l'excellence 
              et l'artisanat d'exception. Depuis plusieurs générations, nous perpétuons la tradition 
              de la joaillerie française en créant des bijoux uniques qui allient savoir-faire ancestral 
              et créativité contemporaine.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              Notre atelier, situé au 23 rue Jacob dans le quartier historique de Saint-Germain-des-Prés, 
              est un lieu où se rencontrent l'art et la technique. Chaque pièce que nous créons est le 
              fruit d'un travail méticuleux, où chaque détail compte et où chaque geste est porté par 
              la passion de notre métier.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Nous croyons que chaque bijou raconte une histoire. C'est pourquoi nous prenons le temps 
              d'écouter nos clients, de comprendre leurs désirs et de créer des pièces qui leur 
              ressemblent, qu'il s'agisse d'une bague de fiançailles, d'une alliance, d'un bijou 
              sur-mesure ou d'une pièce unique.
            </p>
          </div>
        </section>

        {/* Le Quartier */}
        <section className="mb-16">
          <h2 className="text-3xl font-serif text-gray-900 mb-6">Saint-Germain-des-Prés</h2>
          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              Installé au cœur de Saint-Germain-des-Prés, notre atelier bénéficie de l'atmosphère 
              unique de ce quartier emblématique de Paris. Entre les cafés historiques, les galeries 
              d'art et les librairies, la rue Jacob est un lieu où se côtoient tradition et modernité.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Ce quartier, qui a vu naître tant de mouvements artistiques et intellectuels, inspire 
              notre travail quotidien. Nous sommes fiers de faire partie de ce patrimoine vivant 
              et de contribuer à perpétuer l'excellence de l'artisanat parisien.
            </p>
          </div>
        </section>

        {/* Notre Équipe */}
        <section>
          <h2 className="text-3xl font-serif text-gray-900 mb-8">Notre Équipe</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {artisans.map((artisan, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-xl font-serif text-gray-900 mb-2">{artisan.name}</h3>
                <p className="text-gold-600 font-medium mb-3">{artisan.role}</p>
                <p className="text-gray-700 text-sm">{artisan.description}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

