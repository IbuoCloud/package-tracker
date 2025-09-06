import { Suspense } from 'react'
import TrackingPage from '@/components/TrackingPage'
import { Package } from 'lucide-react'

// Componente de carga minimalista
function LoadingFallback() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="flex flex-col items-center space-y-4">
        <div className="bg-blue-600 p-3 rounded-lg animate-pulse">
          <Package className="h-6 w-6 text-white" />
        </div>
        <p className="text-sm font-medium text-gray-600">Cargando...</p>
      </div>
    </div>
  )
}

export default function Home() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <TrackingPage />
    </Suspense>
  )
}
