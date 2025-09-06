'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { CheckCircle, Circle, Package, Truck, MapPin, Home } from 'lucide-react'

interface TimelineEvent {
  id: string
  status: string
  description: string
  location: string
  timestamp: string
  completed: boolean
}

interface StatusTimelineProps {
  events: TimelineEvent[]
}

const getStatusIcon = (status: string, completed: boolean) => {
  // Si está completado, siempre mostrar el chulito verde
  if (completed) {
    return <CheckCircle className="h-5 w-5 text-white" />
  }
  
  // Si no está completado, mostrar el icono específico del estado en gris
  const iconClass = 'text-gray-400'
  
  switch (status.toLowerCase()) {
    case 'pedido confirmado':
    case 'order confirmed':
      return <Package className={`h-5 w-5 ${iconClass}`} />
    case 'en tránsito':
    case 'in transit':
      return <Truck className={`h-5 w-5 ${iconClass}`} />
    case 'en centro de distribución':
    case 'at distribution center':
      return <MapPin className={`h-5 w-5 ${iconClass}`} />
    case 'en reparto':
    case 'out for delivery':
      return <Truck className={`h-5 w-5 ${iconClass}`} />
    case 'entregado':
    case 'delivered':
      return <Home className={`h-5 w-5 ${iconClass}`} />
    default:
      return <Circle className={`h-5 w-5 ${iconClass}`} />
  }
}

export default function StatusTimeline({ events }: StatusTimelineProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="w-full max-w-2xl mx-auto mt-6"
    >
      <Card className="shadow-lg border-0 bg-white rounded-2xl overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-gray-50 to-slate-50 pb-4">
          <CardTitle className="text-xl font-semibold text-gray-900 flex items-center">
            <div className="bg-gray-100 p-2 rounded-lg mr-3">
              <Package className="h-5 w-5 text-gray-600" />
            </div>
            Historial de seguimiento
          </CardTitle>
        </CardHeader>
        
        <CardContent className="p-6">
          <div className="space-y-6">
            {events.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="relative flex items-start space-x-4"
              >
                {/* Línea conectora vertical dinámica */}
                {index < events.length - 1 && (
                  <div className="absolute left-6 top-12 w-0.5 h-16 transition-all duration-700">
                    <div className={`h-full w-full transition-all duration-1000 ${
                      event.completed && events[index + 1]?.completed 
                        ? 'bg-green-500' 
                        : event.completed 
                        ? 'bg-gradient-to-b from-green-500 to-gray-300'
                        : 'bg-gray-300'
                    }`} />
                  </div>
                )}
                
                {/* Icono de estado con círculo verde para completados */}
                <motion.div 
                  className={`flex-shrink-0 w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all duration-700 ${
                    event.completed 
                      ? 'bg-green-500 border-green-500' 
                      : 'bg-gray-50 border-gray-300'
                  }`}
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  {getStatusIcon(event.status, event.completed)}
                </motion.div>
                
                {/* Contenido del evento */}
                <div className="flex-1 min-w-0">
                  <motion.div 
                    className={`bg-gray-50 rounded-xl p-4 ${
                      event.completed ? 'border-l-4 border-green-400' : 'border-l-4 border-gray-300'
                    }`}
                    whileHover={{ scale: 1.01 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex-1">
                        <h3 className={`text-sm font-semibold ${
                          event.completed ? 'text-gray-900' : 'text-gray-600'
                        }`}>
                          {event.status}
                        </h3>
                        <p className="text-sm text-gray-600 mt-1">
                          {event.description}
                        </p>
                        {event.location && (
                          <div className="flex items-center mt-2">
                            <MapPin className="h-3 w-3 text-gray-400 mr-1" />
                            <span className="text-xs text-gray-500">{event.location}</span>
                          </div>
                        )}
                      </div>
                      <div className="mt-2 sm:mt-0 sm:ml-4">
                        <span className="text-xs text-gray-500 bg-white px-2 py-1 rounded-md border">
                          {event.timestamp}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}