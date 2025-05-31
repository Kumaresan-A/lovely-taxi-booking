"use client"

import React from 'react'
import BookingFormNew from '../Home1/BookingSection/booking-form-new'
import { z } from "zod"
import { toast } from "@/components/ui/use-toast"
import { useRouter } from "next/navigation"
import { useState, useEffect } from "react"
import { FORM_SCHEMA, FROM_INTIAL_VALUE } from "@/lib/Validations/bookingForm.validation"
import { VehicleType } from '../Shared/VehicleTypeModal'

export const BookingOperation = () => {
  const router = useRouter()

  const [isVehicleModalOpen, setIsVehicleModalOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFromData] = useState<z.infer<typeof FORM_SCHEMA>>(FROM_INTIAL_VALUE)

  const onSubmit = (values: z.infer<typeof FORM_SCHEMA>) => {
    setIsLoading(true)

    console.log('values', values)

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setFromData(FROM_INTIAL_VALUE);
      toast({
        title: "Booking Successful",
        description: "Your taxi has been booked successfully!",
      })
      console.log('values', values)
      // In a real app, you would redirect to a confirmation page
      // router.push('/booking-confirmation')
    }, 1500)
  }

  const handleFormSubmit = (values: z.infer<typeof FORM_SCHEMA>) => {
    setFromData(values)
    setIsVehicleModalOpen(true);
  }

  const onVehicleSelect = (vehicleType: string) => {
    setIsVehicleModalOpen(false);
    setFromData({ ...formData, vehicleType })

    const payload = {
      ...formData,
      vehicleType
    }

    onSubmit(payload)
  }

  // Disable body scroll when modal is open
  useEffect(() => {
    if (isVehicleModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    // Cleanup function to re-enable scrolling when component unmounts
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isVehicleModalOpen]);

  console.log('isVehicleModalOpen', isVehicleModalOpen);

  return (
    <>
      <BookingFormNew isLoading={isLoading} handleFormSubmit={handleFormSubmit}/>
      {isVehicleModalOpen && (
        <VehicleType 
          onVehicleSelect={onVehicleSelect} 
          onClose={() => setIsVehicleModalOpen(false)}
        />
      )}
    </>
  )
}
