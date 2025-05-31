"use client"

import React, { useState } from 'react'
import { Button } from '../ui/button'
import { cn } from '@/lib/utils'
import { useRouter } from 'next/navigation'

interface VehicleType {
  id: string
  name: string
  price: number
  image: string
}

const vehicleTypes: VehicleType[] = [
  {
    id: 'sedan',
    name: 'Sedan',
    price: 14,
    image: '/car/sedan-prime.png'
  },
  {
    id: 'sedan-premium',
    name: 'Sedan Premium',
    price: 15,
    image: '/car/sedan-prime.png'
  },
  {
    id: 'suv',
    name: 'SUV',
    price: 19,
    image: '/car/suv-prime.png'
  },
  {
    id: 'suv-premium',
    name: 'SUV Premium',
    price: 20,
    image: '/car/suv-prime.png'
  },
]

import { X } from 'lucide-react';

interface VehicleTypeProps {
  onVehicleSelect: (type: string) => void;
  onClose: () => void;
}

export const VehicleType: React.FC<VehicleTypeProps> = ({ onVehicleSelect, onClose }) => {
  const [selectedVehicle, setSelectedVehicle] = useState<VehicleType | null>(null)

  const handleSelectVehicle = (vehicle: VehicleType) => {
    setSelectedVehicle(vehicle)
  }

  // Mobile/Tablet View - Split Layout
  const renderMobileView = () => (
    <div className="space-y-4 md:hidden">
      {vehicleTypes.map((vehicle) => (
        <div
          key={vehicle.id}
          onClick={() => handleSelectVehicle(vehicle)}
          className={cn(
            'flex items-center gap-4 p-3 border rounded-xl cursor-pointer transition-all',
            selectedVehicle?.id === vehicle.id
              ? 'border-blue-500 bg-white/90 shadow-md backdrop-blur-sm'
              : 'border-gray-200 hover:border-blue-400 bg-white/80',
            'hover:bg-white/90 transition-all duration-200 hover:shadow-md backdrop-blur-sm'
          )}
        >
          <div className="relative w-24 h-20 flex-shrink-0 overflow-hidden rounded-md">
            <div 
              className="w-full h-full bg-cover bg-center"
              style={{ 
                backgroundImage: `url(${vehicle.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundColor: 'rgba(249, 250, 251, 0.9)'
              }}
            />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-medium text-gray-800 truncate">{vehicle.name}</h3>
            <p className="text-sm text-gray-600">Rs. {vehicle.price}/km</p>
          </div>
        </div>
      ))}
    </div>
  );

  // Desktop View - Grid Layout
  const renderDesktopView = () => (
    <div className="hidden md:grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
      {vehicleTypes.map((vehicle) => (
        <div
          key={vehicle.id}
          onClick={() => handleSelectVehicle(vehicle)}
          className={cn(
            'border rounded-xl p-4 cursor-pointer transition-all',
            selectedVehicle?.id === vehicle.id
              ? 'border-blue-500 bg-white/90 shadow-md backdrop-blur-sm'
              : 'border-gray-200 hover:border-blue-400 bg-white/80',
            'flex flex-col items-center hover:bg-white/90 transition-all duration-200 hover:shadow-md backdrop-blur-sm'
          )}
        >
          <div className="relative w-full h-32 mb-3 overflow-hidden rounded-md">
            <div 
              className="w-full h-full bg-cover bg-center"
              style={{ 
                backgroundImage: `url(${vehicle.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundColor: 'rgba(249, 250, 251, 0.9)'
              }}
            />
          </div>
          <h3 className="font-medium text-center text-gray-800">{vehicle.name}</h3>
          <p className="text-sm text-gray-600">Rs. {vehicle.price}/km</p>
        </div>
      ))}
    </div>
  );

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/20 backdrop-blur-sm"
    >
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-gradient-to-br from-pink-50 to-teal-50 text-gray-800 rounded-2xl shadow-2xl p-4 sm:p-6 border border-white/30">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Choose Your Vehicle</h2>
          <button
            onClick={onClose}
            className="text-gray-600 hover:text-gray-800 transition-colors p-1 rounded-full hover:bg-white/50"
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </button>
        </div>
        {renderMobileView()}
        {renderDesktopView()}
        <Button 
          className="w-full mt-4" 
          disabled={!selectedVehicle}
          onClick={() => {
            if (selectedVehicle) {
              onVehicleSelect(selectedVehicle.id)
            }
          }}
        >
          Confirm Vehicle
        </Button>
      </div>
    </div>
  )
}
