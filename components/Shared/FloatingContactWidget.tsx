"use client";

import { config } from "@/config";
import { MessageCircle, Phone } from "lucide-react";

export function FloatingContactWidget() {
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

  return (
    <div className="fixed bottom-4 left-4 right-4 z-50 flex justify-between pointer-events-none">
      {/* WhatsApp Widget - Bottom Left */}
      <button
        onClick={handleWhatsAppClick}
        className="pointer-events-auto bg-green-500 hover:bg-green-600 text-white rounded-full p-3 sm:p-4 shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl group flex items-center justify-center"
        title="Chat on WhatsApp"
        aria-label="Open WhatsApp chat"
      >
        <MessageCircle className="h-5 w-5 sm:h-6 sm:w-6" />
        <span className="sr-only">WhatsApp</span>
      </button>

      {/* Phone Widget - Bottom Right */}
      <div className="flex items-center gap-1 sm:gap-2">
        <button
          onClick={handlePhoneClick}
          className="pointer-events-auto bg-blue-500 hover:bg-blue-600 text-white rounded-full p-3 sm:p-4 shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl group flex items-center justify-center"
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
