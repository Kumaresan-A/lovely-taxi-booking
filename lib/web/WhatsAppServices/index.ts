import { config } from "../../../config";
import type { IBookingRequest } from "../../../src/types/web/bookingPage.types";
import { VEHICLE_TYPES } from "../constants/vehicleTypes.constants";

/**
 * Formats booking data into a WhatsApp message
 */
const formatBookingMessage = (data: IBookingRequest): string => {
  return [
    "New Taxi Booking Request",
    "",
    `  Pickup: ${data.pickupAddress || ""}`,
    `  Dropoff: ${data.dropoffAddress || ""}`,
    `  Date & Time: ${data.pickupDateTime}`,
    `  Vehicle Type: ${data.vehicleType || VEHICLE_TYPES.SEDAN}`,
    `  Estimated Price: ${data.price ? "₹" + Number(data.price).toFixed(2) : "To be calculated"}`,
    "",
    "Please confirm the booking at your earliest convenience",
  ].join("\n");
};

/**
 * Generates a WhatsApp deep link with the pre-filled message
 */
const generateWhatsAppLink = (message: string): string => {
  // Format phone number (remove any non-digit characters and add country code if needed)
  const formattedNumber = config.WHATSAPP_BUSINESS_NUMBER.replace(/\D/g, "");
  // URL encode the message
  const encodedMessage = encodeURIComponent(message);

  return `https://wa.me/${formattedNumber}?text=${encodedMessage}`;
};

export const whatsappService = {
  /**
   * Sends a booking request via WhatsApp
   * @param bookingData The booking information
   * @param whatsappNumber The business WhatsApp number (with country code, e.g., '911234567890' for India)
   * @returns void - Opens WhatsApp with the pre-filled message
   */
  sendBookingRequest: (bookingData: IBookingRequest): void => {
    try {
      // Format the booking data into a message
      const message = formatBookingMessage(bookingData);

      // Generate the WhatsApp deep link
      const whatsappLink = generateWhatsAppLink(message);

      // Open WhatsApp in a new tab
      window.open(whatsappLink, "_blank");
    } catch (error) {
      throw error;
    }
  },
};
