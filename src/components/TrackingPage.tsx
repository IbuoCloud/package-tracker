'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import Header from '@/components/Header'
import TrackingCard from '@/components/TrackingCard'
import Timeline from '@/components/Timeline'
import NotFound from '@/components/NotFound'
import { findPackage, getExampleTrackingNumbers, type PackageData } from '@/data/demoData'
import { Package } from 'lucide-react'

export default function TrackingPage() {
  const searchParams = useSearchParams()
  const [trackingNumber, setTrackingNumber] = useState('')
  const [packageData, setPackageData] = useState<PackageData | null>(null)
  const [searchAttempted, setSearchAttempted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSearch = async (searchTrackingNumber: string) => {
    setIsLoading(true)
    setSearchAttempted(true)
    
    // Simular delay de búsqueda
    await new Promise(resolve => setTimeout(resolve, 800))
    
    const foundPackage = findPackage(searchTrackingNumber)
    setPackageData(foundPackage)
    setIsLoading(false)
  }

  const handleReset = () => {
    setTrackingNumber('')
    setPackageData(null)
    setSearchAttempted(false)
    setIsLoading(false)
  }

  // Detectar parámetro 'track' en la URL con múltiples formatos
  useEffect(() => {
    // Método 1: Buscar parámetro 'track' normal
    let trackParam = searchParams.get('track')
    
    // Método 2: Si no encuentra 'track', buscar parámetros sin nombre o mal formados
    if (!trackParam) {
      // Obtener la URL completa para analizar parámetros mal formados
      const urlString = window.location.search
      
      // Buscar patrones como ?=CODIGO o ?CODIGO
      const malformedMatch = urlString.match(/[?&]=([A-Z0-9]+)/i) || 
                            urlString.match(/[?&]([A-Z0-9]{8,})/i)
      
      if (malformedMatch) {
        trackParam = malformedMatch[1]
      }
      
      // Método 3: Buscar cualquier parámetro que parezca un código de seguimiento
      if (!trackParam) {
        for (const [key, value] of searchParams.entries()) {
          // Si el valor parece un código de seguimiento (8+ caracteres alfanuméricos)
          if (value && /^[A-Z0-9]{8,}$/i.test(value)) {
            trackParam = value
            break
          }
          // Si la clave parece un código de seguimiento
          if (key && /^[A-Z0-9]{8,}$/i.test(key)) {
            trackParam = key
            break
          }
        }
      }
    }
    
    if (trackParam && trackParam.trim()) {
      setTrackingNumber(trackParam.trim())
      handleSearch(trackParam.trim())
    }
  }, [searchParams])

  const exampleNumbers = getExampleTrackingNumbers()

  return (
    <div className="min-h-screen bg-white">
      {/* Página de inicio estilo Google */}
      {!searchAttempted && !isLoading && (
        <div className="min-h-screen flex flex-col items-center justify-center px-6">
          {/* Logo centrado */}
          <div className="flex items-center space-x-3 mb-8">
            <div className="bg-blue-600 p-3 rounded-xl">
              <Package className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900">Mi pedido 12 😺</h1>
          </div>
          
          {/* Buscador centrado */}
          <div className="w-full max-w-2xl">
            <form onSubmit={async (e) => {
              e.preventDefault()
              if (!trackingNumber.trim()) return
              await handleSearch(trackingNumber.trim())
            }} className="relative">
              <div className="relative">
                <input
                  type="text"
                  value={trackingNumber}
                  onChange={(e) => setTrackingNumber(e.target.value)}
                  placeholder="Ingresa tu número de seguimiento..."
                  className="w-full px-6 py-4 text-lg border-2 border-gray-200 rounded-full focus:outline-none focus:border-blue-500 transition-colors duration-200 shadow-sm hover:shadow-md"
                />
                <button
                  type="submit"
                  disabled={!trackingNumber.trim()}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-blue-600 text-white px-8 py-2 rounded-full font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
                >
                  Buscar
                </button>
              </div>
            </form>
            
            {/* Números de ejemplo */}
            <div className="mt-8 text-center">
              <p className="text-sm text-gray-600 mb-4">O prueba con estos números de ejemplo:</p>
              <div className="flex flex-wrap justify-center gap-2">
                {exampleNumbers.slice(0, 4).map((number) => (
                  <button
                    key={number}
                    onClick={() => {
                      setTrackingNumber(number)
                      handleSearch(number)
                    }}
                    className="bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded-full text-sm font-mono transition-colors duration-200"
                  >
                    {number}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Header para resultados */}
        {(searchAttempted || isLoading) && (
          <div className="bg-white border-b border-gray-200">
            <div className="max-w-4xl mx-auto px-6 py-4">
              <div className="text-center">
                <h1 className="text-lg font-semibold text-gray-900">
                  {packageData ? 'Detalles del Envío' : 'Mi pedido 12 😺'}
                </h1>
                {packageData && (
                  <p className="text-sm text-gray-500">#{trackingNumber}</p>
                )}
              </div>
            </div>
          </div>
        )}
      
      <main className="px-6 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Estado de carga */}
          {isLoading && (
            <div className="flex flex-col items-center justify-center py-16">
              <div className="bg-blue-600 p-4 rounded-full mb-4 animate-pulse">
                <Package className="h-8 w-8 text-white" />
              </div>
              <p className="text-lg font-medium text-gray-700">Buscando tu paquete...</p>
              <p className="text-sm text-gray-500 mt-1">Esto puede tomar unos segundos</p>
            </div>
          )}
          
          {/* Resultados de búsqueda */}
          {!isLoading && searchAttempted && packageData && (
            <div className="space-y-6">
              <TrackingCard trackingInfo={packageData.trackingInfo} />
              <Timeline 
                trackingNumber={packageData.trackingInfo.trackingNumber}
                events={packageData.timeline}
                estimatedTime={packageData.estimatedTime}
                currentStatus={packageData.currentStatus}
              />
            </div>
          )}
          
          {/* No encontrado */}
          {!isLoading && searchAttempted && !packageData && (
            <NotFound 
              trackingNumber={trackingNumber}
            />
          )}
        </div>
      </main>
      
      {/* Footer simple */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-4xl mx-auto px-6 py-8">
          <div className="text-center">
            <p className="text-sm text-gray-500">
              © 2024 Mi pedido 12 😺. Seguimiento de paquetes en tiempo real.
            </p>
            <p className="text-xs text-gray-400 mt-2">
              Esta es una aplicación de demostración con datos simulados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}