'use client'

import { useState, useEffect } from 'react'
import { MapPin, Clock, Truck, Package, CheckCircle2, Building, Plane, Star } from 'lucide-react'
import { IoAirplaneOutline } from 'react-icons/io5'
import { type TrackingInfo } from '@/data/demoData'

// Función para obtener la bandera del país basándose en la ubicación
const getCountryFlag = (location?: string): string => {
  if (!location) return '🏳️'
  
  const locationLower = location.toLowerCase()
  
  // Mapeo de países a sus banderas
  if (locationLower.includes('españa') || locationLower.includes('madrid') || locationLower.includes('barcelona') || locationLower.includes('valencia') || locationLower.includes('sevilla') || locationLower.includes('bilbao')) {
    return '🇪🇸'
  }
  if (locationLower.includes('estados unidos') || locationLower.includes('nueva york') || locationLower.includes('usa') || locationLower.includes('eeuu')) {
    return '🇺🇸'
  }
  if (locationLower.includes('francia') || locationLower.includes('parís') || locationLower.includes('paris')) {
    return '🇫🇷'
  }
  if (locationLower.includes('alemania') || locationLower.includes('berlín') || locationLower.includes('berlin')) {
    return '🇩🇪'
  }
  if (locationLower.includes('reino unido') || locationLower.includes('londres') || locationLower.includes('uk')) {
    return '🇬🇧'
  }
  if (locationLower.includes('italia') || locationLower.includes('roma') || locationLower.includes('milán')) {
    return '🇮🇹'
  }
  if (locationLower.includes('china') || locationLower.includes('beijing') || locationLower.includes('shanghai')) {
    return '🇨🇳'
  }
  if (locationLower.includes('japón') || locationLower.includes('japon') || locationLower.includes('tokio') || locationLower.includes('tokyo')) {
    return '🇯🇵'
  }
  if (locationLower.includes('méxico') || locationLower.includes('mexico') || locationLower.includes('ciudad de méxico')) {
    return '🇲🇽'
  }
  if (locationLower.includes('brasil') || locationLower.includes('brazil') || locationLower.includes('río de janeiro') || locationLower.includes('são paulo')) {
    return '🇧🇷'
  }
  if (locationLower.includes('canadá') || locationLower.includes('canada') || locationLower.includes('toronto') || locationLower.includes('vancouver')) {
    return '🇨🇦'
  }
  if (locationLower.includes('australia') || locationLower.includes('sydney') || locationLower.includes('melbourne')) {
    return '🇦🇺'
  }
  
  // Bandera por defecto para países no reconocidos
  return '🌍'
}

interface TrackingCardProps {
  trackingInfo: TrackingInfo
}

const getStatusInfo = (status: string) => {
  switch (status) {
    case 'delivered':
      return {
        label: 'Entregado',
        color: 'text-green-600',
        bgColor: 'bg-green-50',
        borderColor: 'border-green-200',
        icon: <CheckCircle2 className="h-5 w-5" />
      }
    case 'out_for_delivery':
      return {
        label: 'En reparto',
        color: 'text-blue-600',
        bgColor: 'bg-blue-50',
        borderColor: 'border-blue-200',
        icon: <Truck className="h-5 w-5" />
      }
    case 'in_transit':
      return {
        label: 'En tránsito',
        color: 'text-yellow-600',
        bgColor: 'bg-yellow-50',
        borderColor: 'border-yellow-200',
        icon: <Package className="h-5 w-5" />
      }
    case 'international_transit':
      return {
        label: 'Tránsito internacional',
        color: 'text-purple-600',
        bgColor: 'bg-purple-50',
        borderColor: 'border-purple-200',
        icon: <Plane className="h-5 w-5" />
      }
    case 'customs':
      return {
        label: 'En aduana',
        color: 'text-orange-600',
        bgColor: 'bg-orange-50',
        borderColor: 'border-orange-200',
        icon: <Building className="h-5 w-5" />
      }
    default:
      return {
        label: 'Pendiente',
        color: 'text-gray-600',
        bgColor: 'bg-gray-50',
        borderColor: 'border-gray-200',
        icon: <Clock className="h-5 w-5" />
      }
  }
}

// Componente de calificación para entregas completadas
const DeliveryRating = ({ onRate }: { onRate: (rating: number) => void }) => {
  const [rating, setRating] = useState(0)
  const [hoveredRating, setHoveredRating] = useState(0)
  const [hasRated, setHasRated] = useState(false)

  const handleRate = (value: number) => {
    setRating(value)
    setHasRated(true)
    onRate(value)
  }

  return (
    <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-lg p-6 text-center">
      <div className="text-2xl mb-3">⭐ 📝 😊</div>
      <h4 className="text-lg font-semibold text-green-800 mb-4">¡Paquete entregado! ¿Cómo fue tu experiencia?</h4>
      <div className="flex items-center justify-center space-x-2 mb-4">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            onClick={() => handleRate(star)}
            onMouseEnter={() => setHoveredRating(star)}
            onMouseLeave={() => setHoveredRating(0)}
            className="transition-all duration-200 hover:scale-125 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:ring-opacity-50 rounded"
            disabled={hasRated}
          >
            <Star
              className={`h-8 w-8 transition-colors duration-200 ${
                star <= (hoveredRating || rating)
                  ? 'text-yellow-400 fill-yellow-400 drop-shadow-sm'
                  : 'text-gray-300 hover:text-gray-400'
              }`}
            />
          </button>
        ))}
      </div>
      {hasRated && (
        <div className="animate-fade-in">
          <div className="text-xl mb-2">🎉</div>
          <p className="text-sm text-green-700 font-medium">
            ¡Gracias por tu calificación de {rating} estrella{rating !== 1 ? 's' : ''}! 💚
          </p>
        </div>
      )}
    </div>
  )
}

export default function TrackingCard({ trackingInfo }: TrackingCardProps) {
  const statusInfo = getStatusInfo(trackingInfo.status)
  const [animatedProgress, setAnimatedProgress] = useState(0)
  const [showRating, setShowRating] = useState(false)
  const [userRating, setUserRating] = useState<number | null>(null)

  // Animación del progreso
  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedProgress(trackingInfo.progress)
    }, 300)
    return () => clearTimeout(timer)
  }, [trackingInfo.progress])

  // Mostrar calificación cuando se entrega
  useEffect(() => {
    if (trackingInfo.progress === 100 && !userRating) {
      const timer = setTimeout(() => {
        setShowRating(true)
      }, 1500)
      return () => clearTimeout(timer)
    }
  }, [trackingInfo.progress, userRating])

  const handleRating = (rating: number) => {
    setUserRating(rating)
    setShowRating(false)
  }

  // Función para obtener los estados a mostrar en móviles
  const getMobileStates = () => {
    const isInternational = trackingInfo.shipmentType === 'international'
    
    if (isInternational) {
      // Estados internacionales: Procesando (16.67%), Aduana Origen (33.33%), Tránsito (50%), Aduana Destino (66.67%), Reparto (83.33%), Entregado (100%)
      const states = [
        { progress: 16.67, name: 'Procesando', icon: Package },
        { progress: 33.33, name: 'Aduana Origen', icon: Building },
        { progress: 50, name: 'Tránsito Int.', icon: Plane },
        { progress: 66.67, name: 'Aduana Destino', icon: Building },
        { progress: 83.33, name: 'Reparto', icon: Truck },
        { progress: 100, name: 'Entregado', icon: CheckCircle2 }
      ]
      
      if (trackingInfo.progress === 100) {
        // Si está entregado, mostrar: estado anterior + entregado
        return states.slice(-2)
      }
      
      // Encontrar el estado actual
      const currentStateIndex = states.findIndex(state => trackingInfo.progress < state.progress)
      const actualCurrentIndex = currentStateIndex === -1 ? states.length - 1 : Math.max(0, currentStateIndex - 1)
      
      // Mostrar: estado actual + siguiente + el que le sigue
      return states.slice(actualCurrentIndex, Math.min(actualCurrentIndex + 3, states.length))
    } else {
      // Estados domésticos: Procesando (25%), En tránsito (50%), Reparto (75%), Entregado (100%)
      const states = [
        { progress: 25, name: 'Procesando', icon: Package },
        { progress: 50, name: 'En tránsito', icon: Truck },
        { progress: 75, name: 'Reparto', icon: Truck },
        { progress: 100, name: 'Entregado', icon: CheckCircle2 }
      ]
      
      if (trackingInfo.progress === 100) {
        // Si está entregado, mostrar: estado anterior + entregado
        return states.slice(-2)
      }
      
      // Encontrar el estado actual
      const currentStateIndex = states.findIndex(state => trackingInfo.progress < state.progress)
      const actualCurrentIndex = currentStateIndex === -1 ? states.length - 1 : Math.max(0, currentStateIndex - 1)
      
      // Mostrar: estado actual + siguiente + el que le sigue
      return states.slice(actualCurrentIndex, Math.min(actualCurrentIndex + 3, states.length))
    }
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      {/* Header con estado */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4 md:gap-0">
        {/* Título y número de seguimiento */}
        <div className="flex items-center space-x-3">
          <div className={`p-2 rounded-lg ${statusInfo.bgColor} ${statusInfo.color}`}>
            {statusInfo.icon}
          </div>
          <div>
            <h1 className="text-xl font-semibold text-gray-900">
              {statusInfo.label}
            </h1>
            <p className="text-lg font-bold text-gray-900">
              #{trackingInfo.trackingNumber}
            </p>
          </div>
        </div>
        
        {/* Indicadores de tipo y estado */}
        <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-2">
          {/* Indicador de tipo de envío */}
          <div className={`px-3 py-2 md:px-2 md:py-1 rounded-full text-sm md:text-xs font-medium ${
            trackingInfo.shipmentType === 'international' 
              ? 'bg-purple-100 text-purple-700 border border-purple-200' 
              : 'bg-blue-100 text-blue-700 border border-blue-200'
          }`}>
            {trackingInfo.shipmentType === 'international' 
              ? (
                <span className="flex items-center justify-center gap-2 md:gap-1">
                  <span className="text-lg md:text-base">🌍</span>
                  <span className="text-lg md:text-base">{getCountryFlag(trackingInfo.origin)}</span>
                  <IoAirplaneOutline className="w-5 h-5 md:w-4 md:h-4" /> 
                  <span className="text-lg md:text-base">{getCountryFlag(trackingInfo.destination)}</span>
                  <span className="ml-1">Internacional</span>
                </span>
              )
              : (
                <span className="flex items-center justify-center gap-1">
                  <span className="text-lg md:text-base">🏠</span>
                  <span>Nacional</span>
                </span>
              )
            }
          </div>
          {/* Estado actual */}
          <div className={`px-4 py-2 md:px-3 md:py-1 rounded-full text-sm font-medium ${statusInfo.bgColor} ${statusInfo.color} ${statusInfo.borderColor} border text-center`}>
            {statusInfo.label}
          </div>
        </div>
      </div>

      {/* Barra de progreso con círculos integrados */}
      <div className="mb-6">
        <div className="relative px-4">
          {/* Barra de progreso de fondo */}
          <div className="w-full bg-gray-300 rounded-full h-2 relative overflow-visible">
            <div 
              className="h-2 rounded-full transition-all duration-1000 ease-out bg-gradient-to-r from-green-400 to-green-600 relative"
              style={{ width: `${animatedProgress}%` }}
            >
              {/* Efecto de brillo animado */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30 animate-pulse" />
            </div>
          </div>
          
          {/* Círculos de estado posicionados por encima de la barra - Versión Desktop */}
          <div className="hidden md:flex absolute top-0 left-4 right-4 justify-between items-center -mt-2 z-10">
              {trackingInfo.shipmentType === 'domestic' ? (
                // Envío doméstico - 4 etapas
                <>
                  {/* Procesando */}
                  <div className="relative flex flex-col items-center">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-all duration-500 border-2 border-white relative ${
                      trackingInfo.progress >= 25 
                        ? 'bg-green-500 text-white' 
                        : 'bg-gray-300 text-gray-500'
                    }`}>
                      <Package size={12} />
                      {/* Sombra pulsante para estado actual */}
                      {trackingInfo.progress >= 25 && trackingInfo.progress < 50 && (
                        <div className="absolute inset-0 rounded-full shadow-xl shadow-green-400/80 animate-pulse -z-10" />
                      )}
                    </div>
                    <span className="text-xs text-gray-500 mt-2 absolute top-8 whitespace-nowrap">Procesando</span>
                  </div>
                  
                  {/* En tránsito */}
                  <div className="relative flex flex-col items-center">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-all duration-500 border-2 border-white relative ${
                      trackingInfo.progress >= 50 
                        ? 'bg-green-500 text-white' 
                        : 'bg-gray-300 text-gray-500'
                    }`}>
                      <Truck size={12} />
                      {/* Sombra pulsante para estado actual */}
                      {trackingInfo.progress >= 50 && trackingInfo.progress < 75 && (
                        <div className="absolute inset-0 rounded-full shadow-xl shadow-green-400/80 animate-pulse -z-10" />
                      )}
                    </div>
                    <span className="text-xs text-gray-500 mt-2 absolute top-8 whitespace-nowrap">En tránsito</span>
                  </div>
                  
                  {/* Reparto */}
                  <div className="relative flex flex-col items-center">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-all duration-500 border-2 border-white relative ${
                      trackingInfo.progress >= 75 
                        ? 'bg-green-500 text-white' 
                        : 'bg-gray-300 text-gray-500'
                    }`}>
                      <MapPin size={12} />
                      {/* Sombra pulsante para estado actual */}
                      {trackingInfo.progress >= 75 && trackingInfo.progress < 100 && (
                        <div className="absolute inset-0 rounded-full shadow-xl shadow-green-400/80 animate-pulse -z-10" />
                      )}
                    </div>
                    <span className="text-xs text-gray-500 mt-2 absolute top-8 whitespace-nowrap">Reparto</span>
                  </div>
                  
                  {/* Entregado */}
                  <div className="relative flex flex-col items-center">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-all duration-500 border-2 border-white relative ${
                      trackingInfo.progress >= 100 
                        ? 'bg-green-500 text-white shadow-lg shadow-green-400/50' 
                        : 'bg-gray-300 text-gray-500'
                    } ${
                      trackingInfo.progress === 100
                        ? 'animate-pulse'
                        : ''
                    }`}>
                      <CheckCircle2 size={12} />
                      {trackingInfo.progress === 100 && (
                        <div className="absolute inset-0 rounded-full bg-green-400/30 animate-pulse" />
                      )}
                    </div>
                    <span className="text-xs text-gray-500 mt-2 absolute top-8 whitespace-nowrap">Entregado</span>
                  </div>
                </>
              ) : (
                // Envío internacional - 6 etapas
                <>
                  {/* Procesando */}
                  <div className="relative flex flex-col items-center">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-all duration-500 border-2 border-white relative ${
                      trackingInfo.progress >= 16.67 
                        ? 'bg-green-500 text-white' 
                        : 'bg-gray-300 text-gray-500'
                    }`}>
                      <Package size={12} />
                      {/* Sombra pulsante para estado actual */}
                      {trackingInfo.progress >= 16.67 && trackingInfo.progress < 33.33 && (
                        <div className="absolute inset-0 rounded-full shadow-xl shadow-green-400/80 animate-pulse -z-10" />
                      )}
                    </div>
                    <span className="text-xs text-gray-500 mt-2 absolute top-8 whitespace-nowrap">Procesando</span>
                  </div>
                  
                  {/* Aduana Origen */}
                  <div className="relative flex flex-col items-center">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-all duration-500 border-2 border-white relative ${
                      trackingInfo.progress >= 33.33 
                        ? 'bg-green-500 text-white' 
                        : 'bg-gray-300 text-gray-500'
                    }`}>
                      <Building size={12} />
                      {/* Sombra pulsante para estado actual */}
                      {trackingInfo.progress >= 33.33 && trackingInfo.progress < 50 && (
                        <div className="absolute inset-0 rounded-full shadow-xl shadow-green-400/80 animate-pulse -z-10" />
                      )}
                    </div>
                    <span className="text-xs text-gray-500 mt-2 absolute top-8 whitespace-nowrap">Aduana Origen</span>
                  </div>
                  
                  {/* Tránsito Internacional */}
                  <div className="relative flex flex-col items-center">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-all duration-500 border-2 border-white relative ${
                      trackingInfo.progress >= 50 
                        ? 'bg-green-500 text-white' 
                        : 'bg-gray-300 text-gray-500'
                    }`}>
                      <Plane size={12} />
                      {/* Sombra pulsante para estado actual */}
                      {trackingInfo.progress >= 50 && trackingInfo.progress < 66.67 && (
                        <div className="absolute inset-0 rounded-full shadow-xl shadow-green-400/80 animate-pulse -z-10" />
                      )}
                    </div>
                    <span className="text-xs text-gray-500 mt-2 absolute top-8 whitespace-nowrap">Tránsito Int.</span>
                  </div>
                  
                  {/* Aduana Destino */}
                  <div className="relative flex flex-col items-center">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-all duration-500 border-2 border-white relative ${
                      trackingInfo.progress >= 66.67 
                        ? 'bg-green-500 text-white' 
                        : 'bg-gray-300 text-gray-500'
                    }`}>
                      <Building size={12} />
                      {/* Sombra pulsante para estado actual */}
                      {trackingInfo.progress >= 66.67 && trackingInfo.progress < 83.33 && (
                        <div className="absolute inset-0 rounded-full shadow-xl shadow-green-400/80 animate-pulse -z-10" />
                      )}
                    </div>
                    <span className="text-xs text-gray-500 mt-2 absolute top-8 whitespace-nowrap">Aduana Destino</span>
                  </div>
                  
                  {/* Reparto */}
                  <div className="relative flex flex-col items-center">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-all duration-500 border-2 border-white relative ${
                      trackingInfo.progress >= 83.33 
                        ? 'bg-green-500 text-white' 
                        : 'bg-gray-300 text-gray-500'
                    }`}>
                      <Truck size={12} />
                      {/* Sombra pulsante para estado actual */}
                      {trackingInfo.progress >= 83.33 && trackingInfo.progress < 100 && (
                        <div className="absolute inset-0 rounded-full shadow-xl shadow-green-400/80 animate-pulse -z-10" />
                      )}
                    </div>
                    <span className="text-xs text-gray-500 mt-2 absolute top-8 whitespace-nowrap">Reparto</span>
                  </div>
                  
                  {/* Entregado */}
                  <div className="relative flex flex-col items-center">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-all duration-500 border-2 border-white relative ${
                      trackingInfo.progress >= 100 
                        ? 'bg-green-500 text-white shadow-lg shadow-green-400/50' 
                        : 'bg-gray-300 text-gray-500'
                    } ${
                      trackingInfo.progress === 100
                        ? 'animate-pulse'
                        : ''
                    }`}>
                      <CheckCircle2 size={12} />
                      {trackingInfo.progress === 100 && (
                        <div className="absolute inset-0 rounded-full bg-green-400/30 animate-pulse" />
                      )}
                    </div>
                    <span className="text-xs text-gray-500 mt-2 absolute top-8 whitespace-nowrap">Entregado</span>
                  </div>
                </>
              )}
          </div>
          
          {/* Círculos de estado - Versión Móvil (solo visible en móviles) */}
           <div className="flex md:hidden absolute top-0 left-4 right-4 justify-between items-center -mt-2 z-10">
             {getMobileStates().map((state, index) => {
               const IconComponent = state.icon
               const isActive = trackingInfo.progress >= state.progress
               const isCurrent = trackingInfo.progress >= state.progress && 
                                (index === getMobileStates().length - 1 || trackingInfo.progress < getMobileStates()[index + 1]?.progress)
               
               return (
                 <div key={state.name} className="relative flex flex-col items-center">
                   <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-500 border-2 border-white relative ${
                     isActive 
                       ? 'bg-green-500 text-white' 
                       : 'bg-gray-300 text-gray-500'
                   } ${
                     state.progress === 100 && trackingInfo.progress === 100
                       ? 'animate-pulse'
                       : ''
                   }`}>
                     <IconComponent size={14} />
                     {/* Sombra pulsante para estado actual */}
                     {isCurrent && trackingInfo.progress < 100 && (
                       <div className="absolute inset-0 rounded-full shadow-xl shadow-green-400/80 animate-pulse -z-10" />
                     )}
                     {/* Efecto especial para entregado */}
                     {state.progress === 100 && trackingInfo.progress === 100 && (
                       <div className="absolute inset-0 rounded-full bg-green-400/30 animate-pulse" />
                     )}
                   </div>
                   <span className="text-xs text-gray-500 mt-2 absolute top-10 whitespace-nowrap text-center">
                     {state.name}
                   </span>
                 </div>
               )
             })}
           </div>
        </div>
        {/* Espaciado adicional para las etiquetas - más espacio en móviles */}
          <div className="h-8 md:h-6"></div>
      </div>

      {/* Información principal */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-6">
        {/* Ubicación actual */}
        <div className="space-y-3 p-3 md:p-0 bg-gray-50 md:bg-transparent rounded-lg md:rounded-none">
          <div className="flex items-center space-x-2 text-sm font-medium text-gray-700">
            <MapPin className="h-4 w-4" />
            <span>Ubicación actual</span>
          </div>
          <p className="text-base font-semibold text-gray-900">
            {trackingInfo.currentLocation}
          </p>
          {trackingInfo.lastUpdate && (
            <p className="text-xs text-gray-500">
              Actualizado: {trackingInfo.lastUpdate}
            </p>
          )}
        </div>

        {/* Entrega estimada */}
        <div className="space-y-3 p-3 md:p-0 bg-gray-50 md:bg-transparent rounded-lg md:rounded-none">
          <div className="flex items-center space-x-2 text-sm font-medium text-gray-700">
            <Clock className="h-4 w-4" />
            <span>Entrega estimada</span>
          </div>
          <p className="text-base font-semibold text-gray-900">
            {trackingInfo.estimatedDelivery}
          </p>
        </div>

        {/* Transportista */}
        <div className="space-y-3 p-3 md:p-0 bg-gray-50 md:bg-transparent rounded-lg md:rounded-none">
          <div className="flex items-center space-x-2 text-sm font-medium text-gray-700">
            <Truck className="h-4 w-4" />
            <span>Transportista</span>
          </div>
          <p className="text-base font-semibold text-gray-900">
            {trackingInfo.carrier}
          </p>
        </div>
      </div>

      {/* Detalles del envío */}
      <div className="bg-gray-50 rounded-lg p-4">
        <h3 className="text-sm font-medium text-gray-700 mb-3">Detalles del envío</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div>
            <span className="text-gray-500">Origen:</span>
            <p className="font-medium text-gray-900">{trackingInfo.origin || 'Centro de distribución'}</p>
          </div>
          <div>
            <span className="text-gray-500">Destino:</span>
            <p className="font-medium text-gray-900">{trackingInfo.destination}</p>
          </div>
          <div>
            <span className="text-gray-500">Peso:</span>
            <p className="font-medium text-gray-900">{trackingInfo.weight || '2.5 kg'}</p>
          </div>
          <div>
            <span className="text-gray-500">Servicio:</span>
            <p className="font-medium text-gray-900">{trackingInfo.service || 'Estándar'}</p>
          </div>
        </div>
      </div>

      {/* Mensaje de entrega exitosa - centrado con emojis */}
      {trackingInfo.status === 'delivered' && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center mb-6">
          <div className="text-4xl mb-3">🎉📦✅</div>
          <h3 className="text-xl font-bold text-green-800 mb-2">
            ¡Paquete entregado exitosamente!
          </h3>
          <p className="text-green-700 text-base">
            Tu pedido ha llegado a su destino 🏠
          </p>
          <p className="text-green-600 text-sm mt-2">
            Gracias por confiar en nosotros 😊
          </p>
        </div>
      )}

      {/* Sistema de calificación para entregas completadas */}
      {showRating && trackingInfo.status === 'delivered' && (
        <DeliveryRating onRate={handleRating} />
      )}
    </div>
  )
}