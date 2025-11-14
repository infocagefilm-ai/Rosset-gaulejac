import Link from 'next/link'
import Image from 'next/image'
import { Bijou } from '@/lib/types'
import { formatBijouType, formatMetal } from '@/lib/utils'

interface BijouCardProps {
  bijou: Bijou
}

export default function BijouCard({ bijou }: BijouCardProps) {
  return (
    <Link href={`/creations/${bijou.slug}`} className="group">
      <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow">
        <div className="aspect-square bg-gray-100 relative overflow-hidden">
          {bijou.mainImageUrl ? (
            <Image
              src={bijou.mainImageUrl}
              alt={bijou.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              <svg className="w-24 h-24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          )}
        </div>
        <div className="p-6">
          <h3 className="text-2xl font-serif text-gray-900 mb-2 group-hover:text-gold-600 transition-colors">
            {bijou.name}
          </h3>
          <p className="text-sm text-gray-500 mb-3">
            {formatBijouType(bijou.type)} • {formatMetal(bijou.metal)}
          </p>
          {bijou.stones && bijou.stones.length > 0 && bijou.stones[0] !== 'sans-pierre' && (
            <p className="text-sm text-gray-600">
              {bijou.stones.slice(0, 2).join(', ')}
              {bijou.stones.length > 2 && ` +${bijou.stones.length - 2}`}
            </p>
          )}
        </div>
      </div>
    </Link>
  )
}

