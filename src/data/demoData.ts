// Datos demo para simular el seguimiento de paquetes

export interface TrackingInfo {
  trackingNumber: string
  status: 'pending' | 'in_transit' | 'out_for_delivery' | 'delivered' | 'customs' | 'international_transit'
  currentLocation: string
  estimatedDelivery: string
  progress: number
  carrier: string
  destination: string
  origin?: string
  shipmentType: 'domestic' | 'international'
  weight?: string
  dimensions?: string
  service?: string
  lastUpdate?: string
}

export interface TimelineEvent {
  id: string
  title: string
  description: string
  location: string
  timestamp: string
  date: string
  status: 'completed' | 'current' | 'pending' | 'delayed'
  icon?: 'package' | 'truck' | 'building' | 'mappin' | 'check' | 'clock'
  details?: string
}

export interface DeliveryAgent {
  name: string
  photo?: string
  phone?: string
  rating?: number
}

export interface PackageData {
  trackingInfo: TrackingInfo
  timeline: TimelineEvent[]
  deliveryAgent?: DeliveryAgent
  estimatedTime?: string
  currentStatus?: string
}

// Base de datos simulada de paquetes
export const demoPackages: Record<string, PackageData> = {
  'TRK123456789': {
    trackingInfo: {
      trackingNumber: 'TRK123456789',
      status: 'in_transit',
      currentLocation: 'Centro de distribución Madrid',
      estimatedDelivery: 'Mañana, 15 de Enero',
      progress: 75,
      carrier: 'Express Delivery',
      destination: 'Barcelona, España',
      origin: 'Madrid, España',
      shipmentType: 'domestic',
      weight: '2.5 kg',
      service: 'Express 24h'
    },
    deliveryAgent: {
      name: 'Barry Allen',
      phone: '+34 612 345 678',
      rating: 4.8
    },
    estimatedTime: '2h 24m',
    currentStatus: 'Out for delivery',
    timeline: [
      {
        id: '1',
        title: 'Pedido Confirmado',
        description: 'Tu pedido ha sido confirmado y está siendo preparado en nuestro almacén central',
        location: 'Almacén Central Madrid',
        timestamp: '09:30',
        date: '12 Enero 2024',
        status: 'completed',
        icon: 'package',
        details: 'Número de orden: ORD-2024-001234'
      },
      {
        id: '2',
        title: 'En Tránsito',
        description: 'El paquete ha salido del almacén y está en camino al centro de distribución',
        location: 'Ruta Madrid - Barcelona',
        timestamp: '14:20',
        date: '13 Enero 2024',
        status: 'completed',
        icon: 'truck',
        details: 'Vehículo: ESP-7834-MN • Conductor: Carlos Martínez'
      },
      {
        id: '3',
        title: 'Centro de Distribución',
        description: 'El paquete ha llegado al centro de distribución y está siendo procesado',
        location: 'Centro de Distribución Madrid',
        timestamp: '08:15',
        date: '14 Enero 2024',
        status: 'current',
        icon: 'building',
        details: 'Procesando para envío a destino final'
      },
      {
        id: '4',
        title: 'Preparando Entrega',
        description: 'El paquete está siendo preparado para la entrega final',
        location: 'Barcelona, España',
        timestamp: 'Estimado 10:00',
        date: '15 Enero 2024',
        status: 'pending',
        icon: 'truck'
      },
      {
        id: '5',
        title: 'Entregado',
        description: 'El paquete será entregado en la dirección especificada',
        location: 'Barcelona, España',
        timestamp: 'Estimado 16:00',
        date: '15 Enero 2024',
        status: 'pending',
        icon: 'check'
      }
    ]
  },
  'PKG987654321': {
    trackingInfo: {
      trackingNumber: 'PKG987654321',
      status: 'delivered',
      currentLocation: 'Entregado',
      estimatedDelivery: 'Entregado el 10 de Enero',
      progress: 100,
      carrier: 'FastShip Logistics',
      destination: 'Valencia, España',
      origin: 'Madrid, España',
      shipmentType: 'domestic',
      weight: '1.2 kg',
      service: 'Estándar'
    },
    timeline: [
      {
        id: '1',
        title: 'Pedido Confirmado',
        status: 'completed',
        description: 'Tu pedido ha sido confirmado y está siendo preparado',
        location: 'Almacén central',
        timestamp: '11:00',
        date: '08 Enero 2024'
      },
      {
        id: '2',
        title: 'En Tránsito',
        status: 'completed',
        description: 'El paquete ha salido del almacén y está en camino',
        location: 'Madrid, España',
        timestamp: '16:45',
        date: '09 Enero 2024'
      },
      {
        id: '3',
        title: 'Centro de Distribución',
        status: 'current',
        description: 'El paquete ha llegado al centro de distribución local',
        location: 'Centro de distribución Valencia',
        timestamp: '09:15',
        date: '09 Enero 2024'
      },
      {
        id: '4',
        title: 'En Reparto',
        status: 'current',
        description: 'El paquete está siendo entregado por nuestro repartidor',
        location: 'Valencia, España',
        timestamp: '10:30',
        date: '10 Enero 2024'
      },
      {
        id: '5',
        title: 'Entregado',
        status: 'completed',
        description: 'El paquete ha sido entregado exitosamente a Juan Pérez',
        location: 'Valencia, España',
        timestamp: '14:30',
        date: '08 Enero 2024'
      }
    ]
  },
  'SHP555444333': {
    trackingInfo: {
      trackingNumber: 'SHP555444333',
      status: 'out_for_delivery',
      currentLocation: 'Vehículo de reparto - Sevilla',
      estimatedDelivery: 'Hoy, antes de las 18:00',
      progress: 90,
      carrier: 'QuickDelivery',
      destination: 'Sevilla, España',
      origin: 'Madrid, España',
      shipmentType: 'domestic',
      weight: '0.8 kg',
      service: 'Express'
    },
    timeline: [
      {
        id: '1',
        title: 'Pedido Confirmado',
        status: 'completed',
        description: 'Tu pedido ha sido confirmado y está siendo preparado',
        location: 'Almacén central',
        timestamp: '16:20',
        date: '13 Enero 2024'
      },
      {
        id: '2',
        title: 'En Tránsito',
        status: 'completed',
        description: 'El paquete ha salido del almacén y está en camino',
        location: 'Madrid, España',
        timestamp: '05:15',
        date: '14 Enero 2024'
      },
      {
        id: '3',
        title: 'Centro de Distribución',
        status: 'completed',
        description: 'El paquete ha llegado al centro de distribución local',
        location: 'Centro de distribución Sevilla',
        timestamp: '22:30',
        date: '14 Enero 2024'
      },
      {
        id: '4',
        title: 'En Reparto',
        status: 'current',
        description: 'El paquete está siendo entregado por nuestro repartidor',
        location: 'Sevilla, España',
        timestamp: '08:00',
        date: '15 Enero 2024'
      },
      {
        id: '5',
        title: 'Entregado',
        status: 'pending',
        description: 'El paquete será entregado hoy',
        location: 'Sevilla, España',
        timestamp: 'Estimado 18:00',
        date: '15 Enero 2024'
      }
    ]
  },
  'DEL111222333': {
    trackingInfo: {
      trackingNumber: 'DEL111222333',
      status: 'pending',
      currentLocation: 'Almacén central',
      estimatedDelivery: '18 de Enero',
      progress: 25,
      carrier: 'StandardPost',
      destination: 'Bilbao, España',
      origin: 'Madrid, España',
      shipmentType: 'domestic',
      weight: '3.1 kg',
      service: 'Estándar'
    },
    timeline: [
      {
        id: '1',
        title: 'Pedido Confirmado',
        status: 'completed',
        description: 'Tu pedido ha sido confirmado y está siendo preparado',
        location: 'Almacén central',
        timestamp: '12:45',
        date: '15 Enero 2024'
      },
      {
        id: '2',
        title: 'En Tránsito',
        status: 'pending',
        description: 'El paquete saldrá del almacén pronto',
        location: 'Madrid, España',
        timestamp: 'Estimado 16:00',
        date: '16 Enero 2024'
      },
      {
        id: '3',
        title: 'Centro de Distribución',
        status: 'pending',
        description: 'El paquete llegará al centro de distribución',
        location: 'Centro de distribución Bilbao',
        timestamp: 'Estimado 10:00',
        date: '17 Enero 2024'
      },
      {
        id: '4',
        title: 'En Reparto',
        status: 'pending',
        description: 'El paquete será preparado para entrega',
        location: 'Bilbao, España',
        timestamp: 'Estimado 14:00',
        date: '18 Enero 2024'
      },
      {
        id: '5',
        title: 'Entregado',
        status: 'pending',
        description: 'El paquete será entregado',
        location: 'Bilbao, España',
        timestamp: 'Estimado 18:00',
        date: '18 Enero 2024'
      }
    ]
  },
  'INT789012345': {
    trackingInfo: {
      trackingNumber: 'INT789012345',
      status: 'customs',
      currentLocation: 'Aduana - París, Francia',
      estimatedDelivery: '22 de Enero',
      progress: 60,
      carrier: 'Global Express International',
      destination: 'Madrid, España',
      origin: 'Nueva York, Estados Unidos',
      shipmentType: 'international',
      weight: '4.2 kg',
      service: 'Express Internacional',
      lastUpdate: '18 Ene, 14:30'
    },
    deliveryAgent: {
      name: 'María González',
      phone: '+34 687 123 456',
      rating: 4.9
    },
    estimatedTime: '3 días',
    currentStatus: 'En proceso aduanero',
    timeline: [
      {
        id: '1',
        title: 'Pedido Confirmado',
        description: 'Tu pedido internacional ha sido confirmado y está siendo preparado',
        location: 'Almacén Nueva York, EE.UU.',
        timestamp: '08:00',
        date: '15 Enero 2024',
        status: 'completed',
        icon: 'package',
        details: 'Número de orden: INT-2024-007890'
      },
      {
        id: '2',
        title: 'Aduana Origen',
        description: 'El paquete ha pasado por la aduana de salida en Estados Unidos',
        location: 'Aduana JFK, Nueva York',
        timestamp: '16:45',
        date: '15 Enero 2024',
        status: 'completed',
        icon: 'building',
        details: 'Documentación aprobada • Declaración: DOC-US-15012024'
      },
      {
        id: '3',
        title: 'Tránsito Internacional',
        description: 'El paquete está en vuelo internacional hacia Europa',
        location: 'Vuelo AA-4521 • En tránsito',
        timestamp: '22:30',
        date: '16 Enero 2024',
        status: 'completed',
        icon: 'truck',
        details: 'Vuelo: AA-4521 • Destino: París Charles de Gaulle'
      },
      {
        id: '4',
        title: 'Llegada a Europa',
        description: 'El paquete ha llegado al hub europeo y está siendo procesado',
        location: 'Hub París, Francia',
        timestamp: '11:15',
        date: '17 Enero 2024',
        status: 'completed',
        icon: 'building',
        details: 'Recibido en hub europeo • Preparando para aduana'
      },
      {
        id: '5',
        title: 'Aduana Destino',
        description: 'El paquete está siendo procesado por la aduana europea',
        location: 'Aduana París, Francia',
        timestamp: '14:30',
        date: '18 Enero 2024',
        status: 'current',
        icon: 'building',
        details: 'En proceso de inspección aduanera'
      },
      {
        id: '6',
        title: 'Tránsito a España',
        description: 'El paquete será enviado a España tras completar la aduana',
        location: 'Ruta París - Madrid',
        timestamp: 'Estimado 09:00',
        date: '20 Enero 2024',
        status: 'pending',
        icon: 'truck'
      },
      {
        id: '7',
        title: 'Centro de Distribución',
        description: 'El paquete llegará al centro de distribución en Madrid',
        location: 'Centro de Distribución Madrid',
        timestamp: 'Estimado 18:00',
        date: '20 Enero 2024',
        status: 'pending',
        icon: 'building'
      },
      {
        id: '8',
        title: 'Preparando Entrega',
        description: 'El paquete será preparado para la entrega final',
        location: 'Madrid, España',
        timestamp: 'Estimado 10:00',
        date: '22 Enero 2024',
        status: 'pending',
        icon: 'truck'
      },
      {
        id: '9',
        title: 'Entregado',
        description: 'El paquete será entregado en la dirección especificada',
        location: 'Madrid, España',
        timestamp: 'Estimado 16:00',
        date: '22 Enero 2024',
        status: 'pending',
        icon: 'check'
      }
    ]
  }
}

// Función para buscar un paquete por número de seguimiento
export function findPackage(trackingNumber: string): PackageData | null {
  const normalizedTrackingNumber = trackingNumber.toUpperCase().trim()
  return demoPackages[normalizedTrackingNumber] || null
}

// Función para obtener números de seguimiento de ejemplo
export function getExampleTrackingNumbers(): string[] {
  return Object.keys(demoPackages)
}