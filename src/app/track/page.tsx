import { Suspense } from 'react'
import TrackingPage from '@/components/TrackingPage'
import { Package } from 'lucide-react'

// Componente de carga para Suspense
function LoadingFallback() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 flex items-center justify-center">
      <div className="flex flex-col items-center">
        <div className="bg-blue-600 p-4 rounded-full mb-4 animate-pulse">
          <Package className="h-8 w-8 text-white" />
        </div>
        <p className="text-lg font-medium text-gray-700">Cargando seguimiento...</p>
      </div>
    </div>
  )
}

export default function TrackPage() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <TrackingPage />
    </Suspense>
  )
}