'use client'

import { motion } from 'framer-motion'
import { SearchX } from 'lucide-react'

interface NotFoundProps {
  trackingNumber: string
}

export default function NotFound({ trackingNumber }: NotFoundProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-lg mx-auto text-center py-12"
    >
      <motion.div
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.1, duration: 0.3 }}
        className="mb-6"
      >
        <SearchX className="h-16 w-16 text-gray-400 mx-auto mb-4" />
      </motion.div>
      
      <h2 className="text-xl font-semibold text-gray-900 mb-3">
        Paquete no encontrado
      </h2>
      
      <p className="text-gray-600 mb-4">
        No se encontró información para:
      </p>
      
      <div className="bg-gray-50 px-4 py-3 rounded-lg inline-block mb-6">
        <code className="text-sm font-mono text-gray-800">{trackingNumber}</code>
      </div>
      
      <div className="text-base text-gray-500 space-y-2">
        <p>Verifica que el número sea correcto</p>
        <p>o intenta nuevamente más tarde</p>
        
        <div className="mt-4 pt-4 border-t border-gray-200">
          <p className="text-gray-600 font-medium mb-2 text-lg">¡Tranquilo! 😊</p>
          <div className="space-y-1 text-sm">
            <p>Es posible que el paquete no haya sido enviado todavía</p>
            <p>Te sugerimos esperar hasta el día siguiente</p>
            <p>Si persiste el problema, contacta con atención al cliente</p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}