'use client'

import { CheckCircle2, Clock, Package, Truck, MapPin, AlertTriangle } from 'lucide-react'

// Interfaz para los eventos del timeline
interface TimelineEvent {
  id: string
  title: string
  description: string
  location: string
  timestamp: string
  date: string
  status: 'completed' | 'current' | 'pending' | 'delayed'
  details?: string
}

interface TimelineProps {
  trackingNumber: string
  events: TimelineEvent[]
  estimatedTime?: string
  currentStatus?: string
}

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'completed':
      return <CheckCircle2 className="h-5 w-5 text-white" />
    case 'current':
      return <Clock className="h-5 w-5 text-white" />
    case 'delayed':
      return <AlertTriangle className="h-5 w-5 text-white" />
    default:
      return <div className="h-3 w-3 rounded-full bg-gray-500" />
  }
}

const getStatusColor = (status: string) => {
  switch (status) {
    case 'completed':
      return 'bg-green-500'
    case 'current':
      return 'bg-blue-600 animate-pulse'
    case 'delayed':
      return 'bg-red-500'
    default:
      return 'bg-gray-300'
  }
}

export default function Timeline({ trackingNumber, events, estimatedTime, currentStatus = 'pending' }: TimelineProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xl font-semibold text-gray-900">Historial de seguimiento</h2>
          <div className="text-sm text-gray-500">
            #{trackingNumber}
          </div>
        </div>
        {estimatedTime && (
          <p className="text-sm text-gray-600">
            Tiempo estimado de entrega: <span className="font-medium">{estimatedTime}</span>
          </p>
        )}
      </div>

      {/* Timeline */}
      <div className="space-y-4">
        {events.map((event, index) => (
          <div key={event.id} className="flex items-start space-x-4">
            {/* Icono y línea conectora mejorada */}
            <div className="flex flex-col items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 ${getStatusColor(event.status)}`}>
                {getStatusIcon(event.status)}
              </div>
              {index < events.length - 1 && (
                 <div className="w-0.5 h-12 mt-2 transition-all duration-700">
                   <div className={`h-full w-full transition-all duration-1000 ${
                     event.status === 'completed' && events[index + 1]?.status === 'completed'
                       ? 'bg-green-500'
                       : event.status === 'completed'
                       ? 'bg-gradient-to-b from-green-500 to-gray-300'
                       : event.status === 'current'
                       ? 'bg-gradient-to-b from-blue-600 to-gray-300'
                       : 'bg-gray-300'
                   }`} />
                 </div>
               )}
            </div>

            {/* Contenido */}
            <div className="flex-1 min-w-0 pb-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-base font-medium text-gray-900">
                    {event.title}
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">
                    {event.description}
                  </p>
                  {event.details && (
                    <p className="text-xs text-gray-500 mt-1">
                      {event.details}
                    </p>
                  )}
                </div>
                <div className="text-right ml-4 flex-shrink-0">
                  <p className="text-sm font-medium text-gray-900">
                    {event.timestamp}
                  </p>
                  <p className="text-xs text-gray-500">
                    {event.date}
                  </p>
                </div>
              </div>
              
              {/* Ubicación */}
              <div className="flex items-center mt-2 text-sm text-gray-500">
                <MapPin className="h-4 w-4 mr-1" />
                <span>{event.location}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Estado actual */}
      <div className="mt-6 pt-4 border-t border-gray-100">
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse" />
          <span className="text-sm font-medium text-gray-900">Estado actual:</span>
          <span className="text-sm text-blue-600">{currentStatus}</span>
        </div>
      </div>
    </div>
  )
}