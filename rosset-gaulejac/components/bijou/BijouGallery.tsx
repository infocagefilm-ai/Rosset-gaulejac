'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Bijou } from '@/lib/types'

interface BijouGalleryProps {
  bijou: Bijou
}

export default function BijouGallery({ bijou }: BijouGalleryProps) {
  const [selectedImage, setSelectedImage] = useState(
    bijou.mainImageUrl || (bijou.galleryImageUrls.length > 0 ? bijou.galleryImageUrls[0] : '')
  )

  const allImages = bijou.mainImageUrl 
    ? [bijou.mainImageUrl, ...bijou.galleryImageUrls]
    : bijou.galleryImageUrls

  if (allImages.length === 0) {
    return (
      <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center">
        <svg className="w-24 h-24 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      </div>
    )
  }

  return (
    <div>
      {/* Main Image */}
      <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden mb-4">
        <Image
          src={selectedImage}
          alt={bijou.name}
          width={800}
          height={800}
          className="w-full h-full object-cover"
          priority
        />
      </div>

      {/* Thumbnails */}
      {allImages.length > 1 && (
        <div className="grid grid-cols-4 gap-2">
          {allImages.map((image, index) => (
            <button
              key={index}
              onClick={() => setSelectedImage(image)}
              className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                selectedImage === image
                  ? 'border-gold-600 ring-2 ring-gold-200'
                  : 'border-transparent hover:border-gray-300'
              }`}
            >
              <Image
                src={image}
                alt={`${bijou.name} - Vue ${index + 1}`}
                width={200}
                height={200}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

