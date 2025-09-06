'use client'

import { useState } from 'react'
import { Search, Package } from 'lucide-react'

interface HeaderProps {
  onSearch: (trackingNumber: string) => void
  trackingNumber: string
  setTrackingNumber: (value: string) => void
}

export default function Header({ onSearch, trackingNumber, setTrackingNumber }: HeaderProps) {
  const [isSearching, setIsSearching] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!trackingNumber.trim()) return
    
    setIsSearching(true)
    await onSearch(trackingNumber.trim())
    setIsSearching(false)
  }

  return (
    <header className="bg-white border-b border-gray-100">
      <div className="max-w-4xl mx-auto px-6 py-6">
        {/* Logo y título */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Package className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-semibold text-gray-900">Mi pedido 12 😺</h1>
              <p className="text-sm text-gray-500">Seguimiento de paquetes</p>
            </div>
          </div>
        </div>

        {/* Barra de búsqueda */}
        <form onSubmit={handleSubmit} className="relative">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              value={trackingNumber}
              onChange={(e) => setTrackingNumber(e.target.value)}
              placeholder="Ingresa tu número de seguimiento..."
              className="w-full pl-12 pr-4 py-4 text-lg border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              disabled={isSearching}
            />
          </div>
          <button
            type="submit"
            disabled={!trackingNumber.trim() || isSearching}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
          >
            {isSearching ? 'Buscando...' : 'Buscar'}
          </button>
        </form>
      </div>
    </header>
  )
}