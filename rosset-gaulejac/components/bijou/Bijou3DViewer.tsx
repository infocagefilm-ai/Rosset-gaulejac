'use client'

import { useEffect, useRef } from 'react'

interface Bijou3DViewerProps {
  modelUrl: string
}

export default function Bijou3DViewer({ modelUrl }: Bijou3DViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Dynamically load model-viewer web component
    const script = document.createElement('script')
    script.type = 'module'
    script.src = 'https://ajax.googleapis.com/ajax/libs/model-viewer/3.4.0/model-viewer.min.js'
    document.head.appendChild(script)

    return () => {
      // Cleanup
      if (document.head.contains(script)) {
        document.head.removeChild(script)
      }
    }
  }, [])

  return (
    <div ref={containerRef} className="w-full aspect-square bg-gray-100 rounded-lg overflow-hidden">
      <model-viewer
        src={modelUrl}
        alt="Modèle 3D de la création"
        auto-rotate
        camera-controls
        interaction-policy="allow-when-focused"
        style={{
          width: '100%',
          height: '100%',
        }}
      >
        <div slot="poster" className="w-full h-full flex items-center justify-center bg-gray-100">
          <p className="text-gray-500">Chargement du modèle 3D...</p>
        </div>
      </model-viewer>
    </div>
  )
}

