'use client'

import { useState } from 'react'
import { Filter, X } from 'lucide-react'
import { BijouType, MetalType, StoneType, OccasionType } from '@/lib/types'
import { formatBijouType, formatMetal, formatStone, formatOccasion } from '@/lib/utils'

interface BijouFiltersProps {
  artisans: string[]
  filters: {
    type: string[]
    metal: string[]
    stones: string[]
    occasion: string[]
    artisan: string
    search: string
  }
  onFiltersChange: (filters: BijouFiltersProps['filters']) => void
  onReset: () => void
}

const BIJOU_TYPES: BijouType[] = [
  'bague', 'alliance', 'solitaire', 'chevalière',
  'boucles-d-oreilles', 'pendentif', 'bracelet', 'objet-d-art'
]

const METALS: MetalType[] = ['or-jaune', 'or-blanc', 'or-rose', 'platine', 'mixte']

const STONES: StoneType[] = [
  'diamant', 'saphir', 'rubis', 'émeraude',
  'autres-pierres-fines', 'sans-pierre', 'perle'
]

const OCCASIONS: OccasionType[] = [
  'fiançailles', 'mariage', 'anniversaire', 'naissance',
  'commande-sur-mesure', 'pièce-unique'
]

export default function BijouFilters({ artisans, filters, onFiltersChange, onReset }: BijouFiltersProps) {
  const [isOpen, setIsOpen] = useState(false)

  const toggleFilter = (category: keyof typeof filters, value: string) => {
    if (category === 'artisan' || category === 'search') {
      onFiltersChange({
        ...filters,
        [category]: filters[category] === value ? '' : value
      })
    } else {
      onFiltersChange({
        ...filters,
        [category]: filters[category].includes(value)
          ? filters[category].filter(v => v !== value)
          : [...filters[category], value]
      })
    }
  }

  const activeCount = [
    ...filters.type,
    ...filters.metal,
    ...filters.stones,
    ...filters.occasion,
    filters.artisan,
    filters.search
  ].filter(Boolean).length

  return (
    <>
      {/* Mobile: Button to open filters */}
      <div className="md:hidden mb-6">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center justify-between px-4 py-3 bg-gray-50 rounded-lg border border-gray-200"
        >
          <span className="flex items-center space-x-2">
            <Filter className="h-5 w-5" />
            <span>Filtrer</span>
            {activeCount > 0 && (
              <span className="bg-gold-600 text-white text-xs px-2 py-1 rounded-full">
                {activeCount}
              </span>
            )}
          </span>
          <span className="text-sm text-gray-600">
            {isOpen ? 'Fermer' : 'Ouvrir'}
          </span>
        </button>
      </div>

      {/* Filters Panel */}
      <div className={`
        ${isOpen ? 'block' : 'hidden md:block'}
        mb-8 p-6 bg-gray-50 rounded-xl border border-gray-200
      `}>
        {/* Search */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Rechercher
          </label>
          <input
            type="text"
            value={filters.search}
            onChange={(e) => onFiltersChange({ ...filters, search: e.target.value })}
            placeholder="Rechercher par nom ou description"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-gold-500 focus:border-gold-500"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {/* Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Type de bijou
            </label>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {BIJOU_TYPES.map(type => (
                <label key={type} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.type.includes(type)}
                    onChange={() => toggleFilter('type', type)}
                    className="rounded border-gray-300 text-gold-600 focus:ring-gold-500"
                  />
                  <span className="text-sm text-gray-700">{formatBijouType(type)}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Metal */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Métal
            </label>
            <div className="space-y-2">
              {METALS.map(metal => (
                <label key={metal} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.metal.includes(metal)}
                    onChange={() => toggleFilter('metal', metal)}
                    className="rounded border-gray-300 text-gold-600 focus:ring-gold-500"
                  />
                  <span className="text-sm text-gray-700">{formatMetal(metal)}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Stones */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Pierre
            </label>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {STONES.map(stone => (
                <label key={stone} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.stones.includes(stone)}
                    onChange={() => toggleFilter('stones', stone)}
                    className="rounded border-gray-300 text-gold-600 focus:ring-gold-500"
                  />
                  <span className="text-sm text-gray-700">{formatStone(stone)}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Occasion */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Occasion
            </label>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {OCCASIONS.map(occasion => (
                <label key={occasion} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.occasion.includes(occasion)}
                    onChange={() => toggleFilter('occasion', occasion)}
                    className="rounded border-gray-300 text-gold-600 focus:ring-gold-500"
                  />
                  <span className="text-sm text-gray-700">{formatOccasion(occasion)}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Artisan */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Artisan
            </label>
            <select
              value={filters.artisan}
              onChange={(e) => onFiltersChange({ ...filters, artisan: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-gold-500 focus:border-gold-500"
            >
              <option value="">Tous</option>
              {artisans.map(artisan => (
                <option key={artisan} value={artisan}>{artisan}</option>
              ))}
            </select>
          </div>
        </div>

        {activeCount > 0 && (
          <div className="mt-6 pt-6 border-t border-gray-200">
            <button
              onClick={onReset}
              className="flex items-center space-x-2 text-gold-600 hover:text-gold-700 font-medium"
            >
              <X className="h-4 w-4" />
              <span>Réinitialiser tous les filtres</span>
            </button>
          </div>
        )}
      </div>
    </>
  )
}

