"use client";

import { Car, Loader2, MessageCircle, Phone } from "lucide-react";
import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { config } from "@/config";
import type { IVehicleType } from "@/src/types/web/vehicleType.types";

import { FEATURE_FLAGS } from "../../config/featureFlag.constant";

export function FloatingContactWidget() {
  // const { vehicleTypes, isLoading, error } = useVehicleTypesForWidget();
  const [isVehicleTypesOpen, setIsVehicleTypesOpen] = useState(false);

  const { vehicleTypes, isLoading, error } = {
    vehicleTypes: [],
    isLoading: false,
    error: null,
  };

  // Format phone number for WhatsApp (remove spaces and special characters)
  const formatPhoneForWhatsApp = (phone: string) => {
    return phone.replace(/\s+/g, "").replace(/[^\d+]/g, "");
  };

  // Format phone number for tel: link (remove spaces but keep +)
  const formatPhoneForCall = (phone: string) => {
    return phone.replace(/\s+/g, "");
  };

  const handleWhatsAppClick = () => {
    const formattedNumber = formatPhoneForWhatsApp(
      config.WHATSAPP_BUSINESS_NUMBER
    );
    const whatsappUrl = `https://wa.me/${formattedNumber}`;
    window.open(whatsappUrl, "_blank");
  };

  const handlePhoneClick = () => {
    const formattedNumber = formatPhoneForCall(config.WHATSAPP_BUSINESS_NUMBER);
    window.location.href = `tel:${formattedNumber}`;
  };

  const handleVehicleTypeWhatsApp = (vehicleType: IVehicleType) => {
    const formattedNumber = formatPhoneForWhatsApp(
      config.WHATSAPP_BUSINESS_NUMBER
    );
    const message = `Hi! I'm interested in booking a ${vehicleType.name}. Can you provide more details about availability and pricing?`;
    const whatsappUrl = `https://wa.me/${formattedNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
    setIsVehicleTypesOpen(false);
  };

  return (
    <div className="fixed bottom-4 left-4 right-4 z-50 flex justify-between pointer-events-none">
      {/* WhatsApp Widget - Bottom Left */}
      <button
        onClick={handleWhatsAppClick}
        className="pointer-events-auto flex items-center justify-center rounded-full bg-gradient-to-br from-[#2DD881] to-[#14B067] p-3 text-white shadow-lg shadow-green-500/30 transition-all duration-300 hover:scale-110 hover:shadow-xl sm:p-4"
        title="Chat on WhatsApp"
        aria-label="Open WhatsApp chat"
      >
        <MessageCircle className="h-5 w-5 sm:h-6 sm:w-6" />
        <span className="sr-only">WhatsApp</span>
      </button>

      {/* Vehicle Types & Phone Widget - Bottom Right */}
      <div className="flex items-center gap-1 sm:gap-2">
        {/* Vehicle Types Modal */}
        <Dialog open={isVehicleTypesOpen} onOpenChange={setIsVehicleTypesOpen}>
          <DialogTrigger asChild>
            {FEATURE_FLAGS.IS_SHOW_VEHICLE_TYPES_WIDGET && (
              <button
                className="pointer-events-auto flex items-center justify-center rounded-full bg-gradient-to-br from-[#FF7A45] to-[#FF5C8A] p-3 text-white shadow-lg shadow-orange-500/30 transition-all duration-300 hover:scale-110 hover:shadow-xl sm:p-4"
                title="View Vehicle Types"
                aria-label="View available vehicle types"
              >
                <Car className="h-5 w-5 sm:h-6 sm:w-6" />
                <span className="sr-only">Vehicle Types</span>
              </button>
            )}
          </DialogTrigger>
          <DialogContent className="max-w-md max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Car className="h-5 w-5" />
                Available Vehicle Types
              </DialogTitle>
              <DialogDescription>
                Choose a vehicle type to get more information via WhatsApp
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-3">
              {isLoading ? (
                <div className="flex items-center justify-center py-8">
                  <Loader2 className="h-6 w-6 animate-spin" />
                  <span className="ml-2">Loading vehicle types...</span>
                </div>
              ) : error ? (
                <div className="text-center py-8 text-red-500">
                  <p>Failed to load vehicle types</p>
                  <p className="text-sm text-muted-foreground">{error}</p>
                </div>
              ) : vehicleTypes.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <Car className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p>No vehicle types available</p>
                </div>
              ) : (
                vehicleTypes.map((vehicleType: IVehicleType) => (
                  <div
                    key={vehicleType.id}
                    className="border rounded-lg p-4 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold text-lg">
                        {vehicleType.name}
                      </h3>
                      <Badge variant="secondary" className="text-xs">
                        Active
                      </Badge>
                    </div>

                    {vehicleType.description && (
                      <p className="text-sm text-muted-foreground mb-3">
                        {vehicleType.description}
                      </p>
                    )}

                    <div className="grid grid-cols-3 gap-2 text-xs mb-3">
                      <div className="text-center">
                        <div className="font-semibold">Base Fare</div>
                        <div className="text-muted-foreground">
                          ₹{vehicleType.base_fare}
                        </div>
                      </div>
                      <div className="text-center">
                        <div className="font-semibold">Per KM</div>
                        <div className="text-muted-foreground">
                          ₹{vehicleType.per_km_rate}
                        </div>
                      </div>
                      <div className="text-center">
                        <div className="font-semibold">Per Hour</div>
                        <div className="text-muted-foreground">
                          ₹{vehicleType.per_hour_rate}
                        </div>
                      </div>
                    </div>

                    <Button
                      onClick={() => handleVehicleTypeWhatsApp(vehicleType)}
                      className="w-full bg-green-500 hover:bg-green-600"
                      size="sm"
                    >
                      <MessageCircle className="h-4 w-4 mr-2" />
                      Get Info via WhatsApp
                    </Button>
                  </div>
                ))
              )}
            </div>
          </DialogContent>
        </Dialog>

        {/* Phone Widget */}
        <button
          onClick={handlePhoneClick}
          className="pointer-events-auto flex items-center justify-center rounded-full bg-gradient-to-br from-[#6C3BFF] to-[#8F5BFF] p-3 text-white shadow-lg shadow-purple-500/30 transition-all duration-300 hover:scale-110 hover:shadow-xl sm:p-4"
          title="Call Now"
          aria-label="Make a phone call"
        >
          <Phone className="h-5 w-5 sm:h-6 sm:w-6" />
          <span className="sr-only">Call Now</span>
        </button>

        <span className="pointer-events-auto bg-gray-600 text-white px-2 py-1 sm:px-3 sm:py-2 rounded-lg text-xs sm:text-sm font-medium shadow-lg hidden sm:block">
          Call Now
        </span>
      </div>
    </div>
  );
}
