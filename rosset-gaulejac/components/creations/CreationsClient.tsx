'use client'

import { useState, useMemo } from 'react'
import { Bijou } from '@/lib/types'
import BijouFilters from '@/components/bijou/BijouFilters'
import BijouCard from '@/components/bijou/BijouCard'

interface CreationsClientProps {
  bijoux: Bijou[]
  artisans: string[]
}

export default function CreationsClient({ bijoux, artisans }: CreationsClientProps) {
  const [filters, setFilters] = useState<{
    type: string[]
    metal: string[]
    stones: string[]
    occasion: string[]
    artisan: string
    search: string
  }>({
    type: [],
    metal: [],
    stones: [],
    occasion: [],
    artisan: '',
    search: '',
  })

  const filteredBijoux = useMemo(() => {
    return bijoux.filter(bijou => {
      if (filters.type.length > 0 && !filters.type.includes(bijou.type)) {
        return false
      }
      if (filters.metal.length > 0 && !filters.metal.includes(bijou.metal)) {
        return false
      }
      if (filters.stones.length > 0) {
        const hasMatchingStone = filters.stones.some(stone => bijou.stones.includes(stone as any))
        if (!hasMatchingStone) return false
      }
      if (filters.occasion.length > 0) {
        const hasMatchingOccasion = filters.occasion.some(occ => bijou.occasion.includes(occ as any))
        if (!hasMatchingOccasion) return false
      }
      if (filters.artisan && bijou.artisan !== filters.artisan) {
        return false
      }
      if (filters.search) {
        const searchLower = filters.search.toLowerCase()
        const matchesName = bijou.name.toLowerCase().includes(searchLower)
        const matchesDescription = bijou.description.toLowerCase().includes(searchLower)
        if (!matchesName && !matchesDescription) return false
      }
      return true
    })
  }, [bijoux, filters])

  const activeFiltersCount = [
    ...filters.type,
    ...filters.metal,
    ...filters.stones,
    ...filters.occasion,
    filters.artisan,
    filters.search
  ].filter(Boolean).length

  const resetFilters = () => {
    setFilters({
      type: [],
      metal: [],
      stones: [],
      occasion: [],
      artisan: '',
      search: '',
    })
  }

  return (
    <>
      <BijouFilters 
        artisans={artisans} 
        filters={filters}
        onFiltersChange={setFilters}
        onReset={resetFilters}
      />

      {filteredBijoux.length === 0 ? (
        <div className="text-center py-24">
          <p className="text-gray-500 text-lg mb-4">
            {activeFiltersCount > 0 
              ? 'Aucune création ne correspond à vos critères'
              : 'Aucune création pour le moment'
            }
          </p>
          {activeFiltersCount > 0 && (
            <button
              onClick={resetFilters}
              className="text-gold-600 hover:text-gold-700 font-medium"
            >
              Réinitialiser les filtres
            </button>
          )}
        </div>
      ) : (
        <>
          {activeFiltersCount > 0 && (
            <div className="mb-8 flex items-center justify-between">
              <p className="text-gray-600">
                {filteredBijoux.length} création{filteredBijoux.length > 1 ? 's' : ''} trouvée{filteredBijoux.length > 1 ? 's' : ''}
                {activeFiltersCount > 0 && ` • ${activeFiltersCount} filtre${activeFiltersCount > 1 ? 's' : ''} actif${activeFiltersCount > 1 ? 's' : ''}`}
              </p>
              <button
                onClick={resetFilters}
                className="text-gold-600 hover:text-gold-700 font-medium text-sm"
              >
                Réinitialiser
              </button>
            </div>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredBijoux.map((bijou) => (
              <BijouCard key={bijou.id} bijou={bijou} />
            ))}
          </div>
        </>
      )}
    </>
  )
}

